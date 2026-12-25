// Unit tests for assets/wasm-loader.mjs with injected fake glue modules.
// The honesty rule under test: mode "wasm" is returned ONLY after import,
// init, and a smoke program with the expected output; everything else is
// an explicit subset fallback with a reason, and nothing ever throws.
import test from "node:test";
import assert from "node:assert/strict";

import {
  loadWasmEngine,
  parseRunResult,
  SMOKE_SOURCE,
} from "../assets/wasm-loader.mjs";

function fakeGlue(runZepaImpl) {
  return {
    default: async () => {},
    run_zepa:
      runZepaImpl ??
      ((source) =>
        JSON.stringify({
          output: source === SMOKE_SOURCE ? "2\n" : "ran\n",
          error: null,
        })),
  };
}

test("loads wasm mode when glue imports, inits, and smoke output matches", { timeout: 5000 }, async () => {
  const engine = await loadWasmEngine({
    importModule: async () => fakeGlue(),
  });
  assert.equal(engine.mode, "wasm");
  assert.deepEqual(engine.run("say 1"), { output: ["ran"], error: null });
});

test("passes initInput through to glue init when provided", { timeout: 5000 }, async () => {
  let seen;
  const glue = fakeGlue();
  glue.default = async (input) => {
    seen = input;
  };
  const bytes = new Uint8Array([0, 97, 115, 109]);
  const engine = await loadWasmEngine({
    importModule: async () => glue,
    initInput: bytes,
  });
  assert.equal(engine.mode, "wasm");
  assert.equal(seen, bytes);
});

test("falls back to subset when the bundle cannot be imported", { timeout: 5000 }, async () => {
  const engine = await loadWasmEngine({
    importModule: async () => {
      throw new Error("Failed to fetch dynamically imported module");
    },
  });
  assert.equal(engine.mode, "subset");
  assert.equal(engine.reason, "load-failed");
  assert.match(engine.detail, /Failed to fetch/);
});

test("falls back to subset when init throws", { timeout: 5000 }, async () => {
  const glue = fakeGlue();
  glue.default = async () => {
    throw new Error("wasm compile failed");
  };
  const engine = await loadWasmEngine({ importModule: async () => glue });
  assert.equal(engine.mode, "subset");
  assert.equal(engine.reason, "load-failed");
});

test("falls back to subset on contract mismatch (bad exports)", { timeout: 5000 }, async () => {
  for (const glue of [{}, { default: async () => {} }, { run_zepa: () => "" }]) {
    const engine = await loadWasmEngine({ importModule: async () => glue });
    assert.equal(engine.mode, "subset");
    assert.equal(engine.reason, "bad-exports");
  }
});

test("falls back to subset when the smoke program output is wrong", { timeout: 5000 }, async () => {
  const engine = await loadWasmEngine({
    importModule: async () =>
      fakeGlue(() => JSON.stringify({ output: "3\n", error: null })),
  });
  assert.equal(engine.mode, "subset");
  assert.equal(engine.reason, "smoke-failed");
});

test("falls back to subset when the smoke program errors", { timeout: 5000 }, async () => {
  const engine = await loadWasmEngine({
    importModule: async () =>
      fakeGlue(() => JSON.stringify({ output: "", error: "boom" })),
  });
  assert.equal(engine.mode, "subset");
  assert.equal(engine.reason, "smoke-failed");
});

test("falls back to subset on timeout instead of hanging", { timeout: 5000 }, async () => {
  const engine = await loadWasmEngine({
    importModule: () => new Promise(() => {}), // never settles
    timeoutMs: 50,
  });
  assert.equal(engine.mode, "subset");
  assert.equal(engine.reason, "timeout");
});

test("run() never throws, even if run_zepa throws after load", { timeout: 5000 }, async () => {
  let calls = 0;
  const engine = await loadWasmEngine({
    importModule: async () =>
      fakeGlue((source) => {
        calls += 1;
        if (source === SMOKE_SOURCE) {
          return JSON.stringify({ output: "2", error: null });
        }
        throw new Error("trap");
      }),
  });
  assert.equal(engine.mode, "wasm");
  const result = engine.run("say 1");
  assert.equal(calls, 2);
  assert.deepEqual(result.output, []);
  assert.match(result.error.message, /trap/);
});

test("parseRunResult splits output lines and drops one trailing newline", () => {
  assert.deepEqual(parseRunResult('{"output":"a\\nb\\n","error":null}'), {
    output: ["a", "b"],
    error: null,
  });
  assert.deepEqual(parseRunResult('{"output":"","error":null}'), {
    output: [],
    error: null,
  });
  assert.deepEqual(parseRunResult('{"output":"a\\n\\nb","error":null}'), {
    output: ["a", "", "b"],
    error: null,
  });
});

test("parseRunResult extracts an error line number when present", () => {
  assert.deepEqual(
    parseRunResult('{"output":"x\\n","error":"line 3: unknown name"}'),
    { output: ["x"], error: { line: 3, message: "line 3: unknown name" } },
  );
  assert.equal(
    parseRunResult('{"output":"","error":"something broke"}').error.line,
    1,
  );
});

test("parseRunResult tolerates object results and malformed payloads", () => {
  assert.deepEqual(parseRunResult({ output: "hi", error: null }), {
    output: ["hi"],
    error: null,
  });
  assert.match(parseRunResult("not json").error.message, /invalid JSON/);
  assert.match(parseRunResult(42).error.message, /unexpected result/);
  assert.deepEqual(parseRunResult("{}"), { output: [], error: null });
});
