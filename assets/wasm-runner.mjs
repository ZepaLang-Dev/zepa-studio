// wasm-runner.mjs — page-side manager for the WASM evaluator worker.
//
// loadWasmWorkerEngine() mirrors loadWasmEngine() (wasm-loader.mjs) but
// runs programs in a Web Worker (wasm-worker.mjs) so a program that
// never finishes can be terminated after RUN_TIMEOUT_MS instead of
// freezing the tab. After a timeout the worker is dead; the next run
// transparently respawns and re-smoke-tests a fresh one.
//
// Honesty rules are unchanged: { mode: "wasm" } only after load + smoke
// passed inside the worker; every failure resolves to
// { mode: "subset", reason, detail } and the UI keeps subset labelling.
// run() is async and always resolves to the subset evaluator's shape:
//   { output: string[], error: null | { line, message, code? } }
// A timeout resolves with error.code === "timeout" so the UI can show a
// localised message; output produced before the timeout is not
// available (the worker was killed) and is honestly reported as none.
import { parseRunResult, defaultWasmGlueUrl, DEFAULT_TIMEOUT_MS } from "./wasm-loader.mjs";

export const RUN_TIMEOUT_MS = 5000;

export function defaultWorkerUrl() {
  return new URL("./wasm-worker.mjs", import.meta.url).href;
}

function subset(reason, detail) {
  return { mode: "subset", reason, detail: detail ? String(detail) : "" };
}

// Options (createWorker injected by unit tests):
//   createWorker() -> Worker-like { postMessage, terminate,
//                     addEventListener("message"|"error", fn) }
//   glueUrl        passed to the worker's init
//   loadTimeoutMs  budget for spawn + init + smoke
//   runTimeoutMs   per-program budget before terminate()
export async function loadWasmWorkerEngine(options = {}) {
  const {
    createWorker = () =>
      new Worker(defaultWorkerUrl(), { type: "module" }),
    glueUrl = defaultWasmGlueUrl(),
    loadTimeoutMs = DEFAULT_TIMEOUT_MS,
    runTimeoutMs = RUN_TIMEOUT_MS,
  } = options;

  let worker = null;
  let nextId = 1;
  const pending = new Map(); // id -> { resolve, timer }

  function killWorker() {
    if (worker) {
      try {
        worker.terminate();
      } catch {
        // Already gone; nothing to clean up.
      }
      worker = null;
    }
  }

  // Spawn + init + smoke. Resolves true when ready, or a subset result.
  function spawn() {
    return new Promise((resolve) => {
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      };
      const timer = setTimeout(() => {
        killWorker();
        finish(subset("timeout", `worker load timed out after ${loadTimeoutMs}ms`));
      }, loadTimeoutMs);
      // Deliberately NOT unref'd (see wasm-loader.mjs withTimeout):
      // this timer must be able to settle spawn() on its own; finish()
      // clears it, so it cannot leak.

      try {
        worker = createWorker();
      } catch (e) {
        finish(subset("load-failed", e?.message ?? e));
        return;
      }
      worker.addEventListener("message", (event) => {
        const msg = event.data ?? {};
        if (msg.type === "ready") {
          finish(true);
        } else if (msg.type === "init-error") {
          killWorker();
          finish(subset(msg.reason || "load-failed", msg.detail));
        } else if (msg.type === "result" || msg.type === "run-error") {
          const entry = pending.get(msg.id);
          if (!entry) return; // late reply from a terminated run
          pending.delete(msg.id);
          clearTimeout(entry.timer);
          entry.resolve(
            msg.type === "result"
              ? parseRunResult(msg.raw)
              : {
                  output: [],
                  error: {
                    line: 1,
                    message: `WASM evaluator error: ${msg.detail}`,
                  },
                },
          );
        }
      });
      worker.addEventListener("error", (event) => {
        // Worker crashed (e.g. glue failed to parse). Fail any pending
        // run honestly and drop the worker so the next run respawns.
        const detail = event?.message || "worker error";
        killWorker();
        for (const [id, entry] of pending) {
          pending.delete(id);
          clearTimeout(entry.timer);
          entry.resolve({
            output: [],
            error: { line: 1, message: `WASM evaluator error: ${detail}` },
          });
        }
        finish(subset("load-failed", detail));
      });
      worker.postMessage({ type: "init", glueUrl });
    });
  }

  const first = await spawn();
  if (first !== true) return first;

  async function run(source) {
    if (!worker) {
      // Previous run timed out / crashed: respawn + re-smoke first.
      const respawned = await spawn();
      if (respawned !== true) {
        return {
          output: [],
          error: {
            line: 1,
            message:
              `WASM evaluator could not restart (${respawned.reason}: ` +
              `${respawned.detail}). Reload the page to retry.`,
          },
        };
      }
    }
    const id = nextId++;
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        killWorker(); // the only way to stop a spinning program
        resolve({
          output: [],
          error: {
            line: 1,
            code: "timeout",
            message:
              `Program stopped after ${Math.round(runTimeoutMs / 1000)}s ` +
              `(playground time limit). It may contain an infinite loop.`,
          },
        });
      }, runTimeoutMs);
      // Deliberately NOT unref'd: a hanging program produces no other
      // events, so this timer is the only thing that can settle run();
      // it is cleared when a result/error arrives.
      pending.set(id, { resolve, timer });
      worker.postMessage({ type: "run", id, source: String(source) });
    });
  }

  return { mode: "wasm", run };
}
