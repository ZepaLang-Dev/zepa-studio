// Unit tests for the worker-based WASM runner (mock worker; the real
// bundle is covered by parity.test.mjs). Timeout behaviour is the point:
// a hanging program must be terminated, reported honestly, and the next
// run must respawn a fresh worker.
import test from "node:test";
import assert from "node:assert/strict";
import { loadWasmWorkerEngine, RUN_TIMEOUT_MS } from "../assets/wasm-runner.mjs";

class MockWorker {
  constructor(behavior) {
    this.behavior = behavior; // { init: "ready"|"init-error"|"hang", run(source) }
    this.listeners = { message: [], error: [] };
    this.terminated = false;
    this.messages = [];
  }
  addEventListener(type, fn) {
    this.listeners[type].push(fn);
  }
  emit(data) {
    for (const fn of this.listeners.message) fn({ data });
  }
  postMessage(msg) {
    this.messages.push(msg);
    if (msg.type === "init") {
      if (this.behavior.init === "ready") {
        queueMicrotask(() => this.emit({ type: "ready" }));
      } else if (this.behavior.init === "init-error") {
        queueMicrotask(() =>
          this.emit({ type: "init-error", reason: "smoke-failed", detail: "bad" }),
        );
      } // "hang": never replies
    } else if (msg.type === "run") {
      this.behavior.run?.(this, msg);
    }
  }
  terminate() {
    this.terminated = true;
  }
}

const okRun = (worker, msg) =>
  queueMicrotask(() =>
    worker.emit({
      type: "result",
      id: msg.id,
      raw: JSON.stringify({ output: "hello\n", error: null }),
    }),
  );

test("default run timeout is 5s", () => {
  assert.equal(RUN_TIMEOUT_MS, 5000);
});

test("ready worker runs a program and parses output", { timeout: 5000 }, async () => {
  const engine = await loadWasmWorkerEngine({
    createWorker: () => new MockWorker({ init: "ready", run: okRun }),
  });
  assert.equal(engine.mode, "wasm");
  assert.deepEqual(await engine.run('say "hello"'), {
    output: ["hello"],
    error: null,
  });
});

test("init smoke failure stays subset-labelled", { timeout: 5000 }, async () => {
  const engine = await loadWasmWorkerEngine({
    createWorker: () => new MockWorker({ init: "init-error" }),
  });
  assert.equal(engine.mode, "subset");
  assert.equal(engine.reason, "smoke-failed");
});

test("init hang times out and terminates the worker", { timeout: 5000 }, async () => {
  let worker;
  const engine = await loadWasmWorkerEngine({
    createWorker: () => (worker = new MockWorker({ init: "hang" })),
    loadTimeoutMs: 30,
  });
  assert.equal(engine.mode, "subset");
  assert.equal(engine.reason, "timeout");
  assert.equal(worker.terminated, true);
});

test("hanging program is terminated at the timeout with code=timeout", { timeout: 5000 }, async () => {
  let worker;
  const engine = await loadWasmWorkerEngine({
    createWorker: () =>
      (worker = new MockWorker({ init: "ready", run: () => {} })), // never replies
    runTimeoutMs: 30,
  });
  const result = await engine.run("while true:\n  let x = 1");
  assert.equal(result.output.length, 0);
  assert.equal(result.error.code, "timeout");
  assert.match(result.error.message, /time limit/);
  assert.equal(worker.terminated, true);
});

test("run after a timeout respawns a fresh worker and succeeds", { timeout: 5000 }, async () => {
  const workers = [];
  const engine = await loadWasmWorkerEngine({
    createWorker: () => {
      const behavior =
        workers.length === 0
          ? { init: "ready", run: () => {} } // first worker hangs
          : { init: "ready", run: okRun };
      const w = new MockWorker(behavior);
      workers.push(w);
      return w;
    },
    runTimeoutMs: 30,
  });
  const first = await engine.run("while true:\n  let x = 1");
  assert.equal(first.error.code, "timeout");
  const second = await engine.run('say "hello"');
  assert.deepEqual(second, { output: ["hello"], error: null });
  assert.equal(workers.length, 2);
  assert.equal(workers[0].terminated, true);
  assert.equal(workers[1].terminated, false);
  // Respawn re-ran init (smoke gate) before running.
  assert.equal(workers[1].messages[0].type, "init");
});

test("worker run-error surfaces as an honest error, worker kept", { timeout: 5000 }, async () => {
  let worker;
  const engine = await loadWasmWorkerEngine({
    createWorker: () =>
      (worker = new MockWorker({
        init: "ready",
        run: (w, msg) =>
          queueMicrotask(() =>
            w.emit({ type: "run-error", id: msg.id, detail: "boom" }),
          ),
      })),
  });
  const result = await engine.run("say 1");
  assert.match(result.error.message, /boom/);
  assert.equal(worker.terminated, false);
});

test("respawn failure after timeout is reported, not faked", { timeout: 5000 }, async () => {
  const workers = [];
  const engine = await loadWasmWorkerEngine({
    createWorker: () => {
      const behavior =
        workers.length === 0
          ? { init: "ready", run: () => {} }
          : { init: "init-error" };
      const w = new MockWorker(behavior);
      workers.push(w);
      return w;
    },
    runTimeoutMs: 30,
  });
  await engine.run("while true:\n  let x = 1");
  const second = await engine.run("say 1");
  assert.match(second.error.message, /could not restart/);
  assert.equal(second.output.length, 0);
});
