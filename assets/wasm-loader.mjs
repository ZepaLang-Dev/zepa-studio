// wasm-loader.mjs — loads the real Zepa evaluator compiled to WebAssembly,
// when it is present, and reports honestly when it is not.
//
// Expected WASM bundle (built by CI from the zepa repository and copied
// into the deployed site; it is NOT committed to this repository):
//   assets/wasm/zepa_wasm.js       wasm-bindgen --target web glue
//   assets/wasm/zepa_wasm_bg.wasm  the compiled evaluator
// Glue contract:
//   export default async function init(...)   (wasm-bindgen web target)
//   export function run_zepa(source) -> JSON string
//        { "output": string, "error": string | null }
//
// Honesty rule: this module returns { mode: "wasm" } ONLY after the bundle
// imported, initialised, AND ran a smoke program with the expected output.
// Every other outcome returns { mode: "subset", reason, detail } so the UI
// keeps the subset-preview labelling and can say why. This module never
// throws to the UI: loadWasmEngine always resolves, and the returned run()
// always returns the same shape as the subset evaluator's runZepa():
//   { output: string[], error: null | { line: number, message: string } }

export const SMOKE_SOURCE = "say 1 + 1";
export const SMOKE_EXPECTED_OUTPUT = ["2"];
export const DEFAULT_TIMEOUT_MS = 8000;

// Where the glue lives, relative to this module (assets/wasm-loader.mjs ->
// assets/wasm/zepa_wasm.js). Resolved against import.meta.url so it works
// under any base path (GitHub Pages project sites included).
export function defaultWasmGlueUrl() {
  return new URL("./wasm/zepa_wasm.js", import.meta.url).href;
}

// Normalise whatever run_zepa returns into the subset evaluator's result
// shape. Defensive on purpose: the contract is a JSON string, but a glue
// build that returns an already-parsed object, omits a field, or reports
// output without a trailing newline must not break the UI.
// Output string -> lines: one trailing newline is a terminator, not an
// extra empty line; interior empty lines are kept.
export function parseRunResult(raw) {
  let value = raw;
  if (typeof raw === "string") {
    try {
      value = JSON.parse(raw);
    } catch {
      return {
        output: [],
        error: { line: 1, message: "WASM evaluator returned invalid JSON" },
      };
    }
  }
  if (!value || typeof value !== "object") {
    return {
      output: [],
      error: { line: 1, message: "WASM evaluator returned an unexpected result" },
    };
  }
  const outputText = typeof value.output === "string" ? value.output : "";
  const output =
    outputText === ""
      ? []
      : outputText.replace(/\r\n/g, "\n").replace(/\n$/, "").split("\n");
  let error = null;
  if (value.error !== null && value.error !== undefined && value.error !== "") {
    const message = String(value.error);
    // Surface a line number when the message carries one ("line 3: ...",
    // "at line 3", "3: ..." at the start); otherwise line 1.
    const match =
      message.match(/\bline\s+(\d+)\b/i) || message.match(/^\s*(\d+)\s*[:.]/);
    error = { line: match ? Number(match[1]) : 1, message };
  }
  return { output, error };
}

function withTimeout(promise, timeoutMs) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`timed out after ${timeoutMs}ms`)),
      timeoutMs,
    );
    // Deliberately NOT unref'd: if the wrapped promise never settles,
    // this timer is the only thing that can settle the race, and an
    // unref'd timer lets a Node event loop empty before it fires
    // (node:test then cancels the test instead of seeing the timeout).
    // It is cleared in the finally below, so it cannot leak.
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function subset(reason, detail) {
  return { mode: "subset", reason, detail: detail ? String(detail) : "" };
}

// Try to load and smoke-test the WASM evaluator.
// Options (all optional; importModule is injected by unit tests):
//   importModule(url) -> Promise<glue module>   default: dynamic import
//   url               glue URL                  default: defaultWasmGlueUrl()
//   timeoutMs         whole load+init+smoke budget
//   initInput         passed to glue init() when defined (Node tests pass
//                     the .wasm bytes; browsers pass nothing and the glue
//                     fetches zepa_wasm_bg.wasm next to itself)
// Resolves to { mode: "wasm", run } or { mode: "subset", reason, detail }.
// Reasons: "load-failed" (import/init threw, e.g. bundle absent),
// "timeout", "bad-exports" (contract mismatch), "smoke-failed".
export async function loadWasmEngine(options = {}) {
  const {
    importModule = (url) => import(url),
    url = defaultWasmGlueUrl(),
    timeoutMs = DEFAULT_TIMEOUT_MS,
    initInput,
  } = options;

  let glue;
  try {
    glue = await withTimeout(
      (async () => {
        const mod = await importModule(url);
        if (!mod || typeof mod.default !== "function") {
          throw Object.assign(new Error("glue has no default init() export"), {
            reason: "bad-exports",
          });
        }
        if (typeof mod.run_zepa !== "function") {
          throw Object.assign(new Error("glue has no run_zepa() export"), {
            reason: "bad-exports",
          });
        }
        if (initInput === undefined) {
          await mod.default();
        } else {
          await mod.default(initInput);
        }
        return mod;
      })(),
      timeoutMs,
    );
  } catch (e) {
    if (e && e.reason === "bad-exports") return subset("bad-exports", e.message);
    if (e && /timed out after/.test(e.message || "")) {
      return subset("timeout", e.message);
    }
    return subset("load-failed", e && e.message ? e.message : e);
  }

  const run = (source) => {
    try {
      return parseRunResult(glue.run_zepa(String(source)));
    } catch (e) {
      return {
        output: [],
        error: {
          line: 1,
          message: `WASM evaluator error: ${e && e.message ? e.message : e}`,
        },
      };
    }
  };

  // Smoke test: "WASM compiler" may only be claimed after the real
  // evaluator actually ran a program and produced the expected output.
  const smoke = run(SMOKE_SOURCE);
  const smokeOk =
    smoke.error === null &&
    smoke.output.length === SMOKE_EXPECTED_OUTPUT.length &&
    smoke.output.every((line, i) => line === SMOKE_EXPECTED_OUTPUT[i]);
  if (!smokeOk) {
    return subset(
      "smoke-failed",
      `smoke program ${JSON.stringify(SMOKE_SOURCE)} gave ` +
        JSON.stringify(smoke),
    );
  }

  return { mode: "wasm", run };
}
