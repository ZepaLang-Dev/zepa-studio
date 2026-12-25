# Template verification against the real Zepa binary

Date: 2026-12-25 (Asia/Yangon)
Binary: `zepa 2.12.0 (native)` — debug build at
`~/workspace/zepa-studio/zepa-new/work-src/native/target/debug/zepa`
(no source file under `native/src` or `native/templates` was newer than
the binary, so no rebuild was needed).
Templates under test: `templates/{hello,cli,api,library}` in this repo.
At the start of the run they were byte-identical to the embedded copy in
the language repo (`native/templates/`, verified with `diff -r`).

## Commands run per template

```sh
zepa new --list
zepa new demo-<t> --template <t>     # in /tmp
cd demo-<t>
zepa run src/main.zp
zepa run tests/main_test.zp          # the Test command in each README
zepa test
zepa check
```

`zepa --help` documents `zepa test [dir]` ("Run *_test.zp files") and
`zepa check [dir]`; both were run in addition to the README commands.
No scaffolded file contained an unsubstituted `{{name}}` placeholder.

`zepa new --list` (exit 0):

```text
Available templates:
  hello    Minimal hello-world program
  cli      Deterministic command-line task list
  api      JSON API route handler (host adapter required to serve)
  library  Reusable functions with a demo
```

Each `zepa new demo-<t> --template <t>` exited 0 and created
`README.md`, `src/main.zp`, `tests/main_test.zp`, `zepa.toml`.

## Results

| Template | `run src/main.zp` | `run tests/main_test.zp` | `zepa test` | `zepa check` | README output match |
| -------- | ----------------- | ------------------------ | ----------- | ------------ | ------------------- |
| hello    | PASS (0)          | PASS (0)                 | PASS (0)    | PASS (0)     | exact               |
| cli      | PASS (0)          | PASS (0)                 | PASS (0)    | PASS (0)     | exact               |
| api      | PASS (0)          | PASS (0)                 | PASS (0)    | FAIL (1) → PASS (0) after fix | final JSON line key order differed → fixed |
| library  | PASS (0)          | PASS (0)                 | PASS (0)    | PASS (0)     | exact               |

### hello

`zepa run src/main.zp` (exit 0), matches README exactly:

```text
Hello from demo-hello!
Welcome to Zepa.
```

### cli

`zepa run src/main.zp` (exit 0), matches README exactly:

```text
demo-cli task list
[x] Write Zepa code
[ ] Add more tasks
[x] Run it with zepa
Tasks done:
2
Tasks total:
3
```

### api

`zepa run src/main.zp` (exit 0):

```text
demo-api API routes (in-process demo)
GET /health ->
200
POST /echo ->
200
GET /tasks ->
200
GET /echo ->
405
GET /missing ->
404
All route checks passed!
{"body":"{\"ok\":true,\"service\":\"demo-api\"}","content_type":"application/json","status":200}
```

Mismatch found: the README showed the final JSON line with keys in
`status, content_type, body` order; the runtime emits them in
`body, content_type, status` order. README corrected to the real output.

`zepa check` initially FAILED (exit 1) on the binary-scaffolded project:

```text
Zepa check error: TypeError at ./src/main.zp:7:51: function 'route' expects 3 to 3 arguments, got 0
```

Root cause: line 7 is a comment —
`# responsible for turning real HTTP requests into route() calls and`.
The checker's type pass scans `route()` inside comments as a real call
(reproduced with a 4-line minimal program: a `# ... route() ...` comment
above `fn route(a, b, c)` fails `zepa check`; removing the parentheses
from the comment passes). This is a checker bug in the language repo,
but the template can avoid triggering it, so the two `route()` mentions
in `templates/api/src/main.zp` comments (lines 7 and 31) were changed to
`route`. After the fix, `zepa check` on the api template passes (exit 0):

```text
valid Zepa project: demo-api 0.1.0 (main: src/main.zp)
```

### library

`zepa run src/main.zp` (exit 0), matches README exactly:

```text
Hello, demo-library!
add(2, 3) =
5
clamp(15, 0, 10) =
10
clamp(-4, 0, 10) =
0
4 is even
sum_list([1, 2, 3, 4]) =
10
```

### Tests and check (all four templates)

`zepa run tests/main_test.zp` (exit 0, matches every README):

```text
All tests passed!
```

`zepa test` (exit 0):

```text
All tests passed!
ok   tests/main_test.zp
test result: 1 passed; 0 failed; 0 skipped
```

`zepa check` (exit 0; shown for hello, same shape for the others):

```text
valid Zepa project: demo-hello 0.1.0 (main: src/main.zp)
```

## Fixes made in this repo

- `templates/api/src/main.zp`: `route()` → `route` in the two comments
  (lines 7 and 31) so `zepa check` passes.
- `templates/api/README.md`: final expected-output JSON line reordered
  to the runtime's real key order (`body, content_type, status`).

Re-verification after the fixes: each template was re-scaffolded with
`tools/zepa-new.mjs` (which copies this repo's `templates/`) and
`run` / `run tests/main_test.zp` / `zepa test` / `zepa check` were run
with the real binary — all four templates pass all four commands,
exit 0, outputs as recorded above. `node --test tests/generator.test.mjs`
also passes (13/13).

## Stopgap `tools/zepa-new.mjs`

Still matches the binary: `--list` output is identical to
`zepa new --list`, and its scaffolded trees are byte-identical to the
binary's for hello/cli/library. For api they now differ by exactly the
three fixed lines above, because the binary embeds the older template
copy (see flag 1). Note its header comment ("the Zepa CLI does not have
a `zepa new` command yet") is stale relative to this binary; left
unchanged pending the CLI command actually landing/releasing.

## Flags for the language repo (not fixed here)

1. **Embedded template sync needed**: `native/templates/api/src/main.zp`
   (comment `route()` ×2) and `native/templates/api/README.md` (JSON key
   order) need the same three-line fix, or projects scaffolded by
   `zepa new demo-api --template api` will keep failing `zepa check`.
2. **Checker bug**: `zepa check` type-checks `fnname()` occurrences
   inside `#` comments as real calls (see api root cause above).
3. **`zepa check <file.zp>` without `--json`** fails for every template
   (exit 1, `Zepa check error: manifest read failed: Not a directory
   (os error 20)`), although `--help` documents
   `zepa check [--json] [dir|file.zp]`. The `--json` file form works:
   `zepa check --json src/main.zp` → exit 0,
   `{"ok":true,"schema":"zepa.check","schema_version":1,"diagnostics":[],"project":"src/main.zp"}`.
