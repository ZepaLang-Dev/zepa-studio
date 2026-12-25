// wasm-worker.mjs — Web Worker hosting the real Zepa evaluator (WASM).
//
// Why a worker: the evaluator has loop/memory/output caps but no
// wall-clock budget, so a hostile or accidental infinite program would
// spin the page's main thread forever. In a worker the page can
// terminate() it after a timeout and respawn a fresh one; the UI stays
// responsive throughout. See wasm-runner.mjs for the page-side manager.
//
// Protocol (page -> worker):
//   { type: "init", glueUrl }        load glue, init, smoke-test
//   { type: "run", id, source }      run one program
// Protocol (worker -> page):
//   { type: "ready" }                       init + smoke passed
//   { type: "init-error", reason, detail }  reason mirrors wasm-loader
//   { type: "result", id, raw }             raw run_zepa JSON string
//   { type: "run-error", id, detail }       run_zepa threw
//
// The smoke test is the same honesty gate as wasm-loader.mjs: "ready"
// (and therefore the "WASM compiler" label) only after the real
// evaluator ran `say 1 + 1` and produced exactly ["2"].
import { SMOKE_SOURCE, SMOKE_EXPECTED_OUTPUT, parseRunResult } from "./wasm-loader.mjs";

let glue = null;

async function init(glueUrl) {
  let mod;
  try {
    mod = await import(glueUrl);
  } catch (e) {
    return { type: "init-error", reason: "load-failed", detail: String(e?.message ?? e) };
  }
  if (!mod || typeof mod.default !== "function" || typeof mod.run_zepa !== "function") {
    return {
      type: "init-error",
      reason: "bad-exports",
      detail: "glue is missing default init() or run_zepa()",
    };
  }
  try {
    await mod.default();
  } catch (e) {
    return { type: "init-error", reason: "load-failed", detail: String(e?.message ?? e) };
  }
  let smoke;
  try {
    smoke = parseRunResult(mod.run_zepa(SMOKE_SOURCE));
  } catch (e) {
    return { type: "init-error", reason: "smoke-failed", detail: String(e?.message ?? e) };
  }
  const ok =
    smoke.error === null &&
    smoke.output.length === SMOKE_EXPECTED_OUTPUT.length &&
    smoke.output.every((line, i) => line === SMOKE_EXPECTED_OUTPUT[i]);
  if (!ok) {
    return {
      type: "init-error",
      reason: "smoke-failed",
      detail: `smoke program gave ${JSON.stringify(smoke)}`,
    };
  }
  glue = mod;
  return { type: "ready" };
}

self.addEventListener("message", async (event) => {
  const msg = event.data ?? {};
  if (msg.type === "init") {
    self.postMessage(await init(msg.glueUrl));
  } else if (msg.type === "run") {
    if (!glue) {
      self.postMessage({ type: "run-error", id: msg.id, detail: "worker not initialised" });
      return;
    }
    try {
      self.postMessage({ type: "result", id: msg.id, raw: glue.run_zepa(String(msg.source)) });
    } catch (e) {
      self.postMessage({
        type: "run-error",
        id: msg.id,
        detail: String(e?.message ?? e),
      });
    }
  }
});
