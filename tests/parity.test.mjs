// Parity harness: the subset preview and the real Zepa evaluator (WASM)
// must agree on the playground examples and the parity fixtures.
//
// - Subset side always runs: examples + fixtures vs their expectedOutput.
// - WASM side runs only when the built bundle exists at
//   assets/wasm/zepa_wasm.js + assets/wasm/zepa_wasm_bg.wasm (CI builds it
//   from the zepa repository; it is not committed here). When the bundle
//   is absent the WASM tests SKIP with an explicit message — they never
//   pass silently, so a green run without the bundle cannot be mistaken
//   for proven parity. In CI the parity job builds the bundle first and
//   sets ZEPA_REQUIRE_WASM=1, which turns a missing bundle into a failure.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { runZepa, EXAMPLES } from "../assets/zepa-eval.mjs";
import { loadWasmEngine } from "../assets/wasm-loader.mjs";

const fixtures = JSON.parse(
  readFileSync(new URL("./parity-fixtures.json", import.meta.url), "utf8"),
).fixtures;

const glueUrl = new URL("../assets/wasm/zepa_wasm.js", import.meta.url);
const wasmUrl = new URL("../assets/wasm/zepa_wasm_bg.wasm", import.meta.url);
const bundlePresent =
  existsSync(fileURLToPath(glueUrl)) && existsSync(fileURLToPath(wasmUrl));
const requireWasm = process.env.ZEPA_REQUIRE_WASM === "1";

const programs = [
  ...EXAMPLES.map((e) => ({
    id: `example:${e.id}`,
    source: e.source,
    expectedOutput: e.expectedOutput,
  })),
  ...fixtures.map((f) => ({
    id: `fixture:${f.id}`,
    source: f.source,
    expectedOutput: f.expectedOutput,
    // Real-evaluator output when it legitimately differs from the
    // subset preview (pinned divergence, see parity-fixtures.json).
    expectedWasmOutput: f.expectedWasmOutput ?? f.expectedOutput,
  })),
];

test("parity fixtures are well-formed with unique ids", () => {
  assert.ok(fixtures.length >= 8, "expected at least 8 parity fixtures");
  assert.equal(new Set(fixtures.map((f) => f.id)).size, fixtures.length);
  for (const fixture of fixtures) {
    assert.ok(fixture.source.trim().length > 0, `${fixture.id} needs source`);
    assert.ok(
      Array.isArray(fixture.expectedOutput) &&
        fixture.expectedOutput.every((line) => typeof line === "string"),
      `${fixture.id} needs expectedOutput string[]`,
    );
  }
});

for (const program of programs) {
  test(`subset parity: ${program.id} prints its expected output`, () => {
    const result = runZepa(program.source);
    assert.equal(result.error, null, JSON.stringify(result.error));
    assert.deepEqual(result.output, program.expectedOutput);
  });
}

// Load the real evaluator once, through the same loader the page uses.
// In Node the wasm-bindgen web glue cannot fetch the .wasm by URL, so the
// bytes are passed to init() explicitly.
let wasmEnginePromise = null;
function loadRealWasm() {
  if (!wasmEnginePromise) {
    wasmEnginePromise = loadWasmEngine({
      url: glueUrl.href,
      initInput: readFileSync(fileURLToPath(wasmUrl)),
      timeoutMs: 30000,
    });
  }
  return wasmEnginePromise;
}

const wasmSkipReason = bundlePresent
  ? false
  : "SKIP: assets/wasm/zepa_wasm_bg.wasm not present (WASM bundle is built " +
    "by CI from hidecard/zepa and not committed) — WASM parity NOT proven " +
    "by this run";

test("WASM bundle presence (required in the CI parity job)", (t) => {
  if (!bundlePresent && requireWasm) {
    assert.fail(
      "ZEPA_REQUIRE_WASM=1 but assets/wasm/zepa_wasm.js + " +
        "zepa_wasm_bg.wasm are missing — the WASM build step did not " +
        "produce the bundle, so parity cannot be checked",
    );
  }
  if (!bundlePresent) {
    t.skip(wasmSkipReason);
    return;
  }
  assert.ok(bundlePresent);
});

for (const program of programs) {
  test(
    `WASM parity: ${program.id} matches expected output`,
    { skip: wasmSkipReason },
    async () => {
      const engine = await loadRealWasm();
      assert.equal(
        engine.mode,
        "wasm",
        `WASM bundle present but loader fell back: ${engine.reason} ${engine.detail}`,
      );
      const result = engine.run(program.source);
      assert.equal(result.error, null, JSON.stringify(result.error));
      assert.deepEqual(
        result.output,
        program.expectedWasmOutput ?? program.expectedOutput,
      );
    },
  );
}
