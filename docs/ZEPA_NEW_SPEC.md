# `zepa new` — CLI Integration Spec

> **Status: PROPOSAL.** `zepa new` does **not** exist in the Zepa CLI yet.
> Nothing in this document describes a shipped feature. Until the command
> lands in the CLI, Zepa Studio ships `tools/zepa-new.mjs`, an explicit
> stopgap generator with the same templates and refusal rules. This spec
> describes how the real command should behave so the stopgap and the CLI
> converge instead of diverging.

## 1. Proposed UX

```sh
zepa new <name> [--template <template>] [--path <dir>] [--json]
zepa new --list [--json]
zepa new --help
```

Examples:

```sh
zepa new my-app                  # hello template into ./my-app
zepa new my-tool --template cli  # cli template into ./my-tool
zepa new my-api --template api --path services/my-api
zepa new --list                  # hello, cli, api, library
```

Design choices:

- **Name first, template optional.** The common case is one word:
  `zepa new my-app`. The default template is `hello` (smallest thing
  that runs), matching how other toolchains default to a minimal app.
- **The project name is the directory name** unless `--path` overrides
  where it is created. The name is what lands in `zepa.toml`
  (`name = "my-app"`), the README title, and template greetings via the
  `{{name}}` placeholder.
- **No interactive prompts in V1.** Every choice is a flag, so the
  command works identically in scripts, CI, and AI-agent shells. An
  interactive picker can be added later behind a TTY check, never as
  the only path.
- **Success output prints next steps**, exactly like the stopgap:

  ```text
  Created my-app from the "cli" template:
    README.md
    src/main.zp
    tests/main_test.zp
    zepa.toml

  Next steps:
    cd my-app
    zepa run src/main.zp
    zepa run tests/main_test.zp
  ```

## 2. Templates

V1 ships the four Zepa Studio templates:

| Template  | What it scaffolds                                             |
| --------- | ------------------------------------------------------------- |
| `hello`   | Minimal hello-world program                                   |
| `cli`     | Deterministic command-line task list (lists/maps/functions)   |
| `api`     | JSON API `route(method, path, body)` handler; no socket — a host adapter boundary, stated in its README |
| `library` | Reusable functions plus a demo; no invented export syntax     |

Every template contains `zepa.toml`, `src/main.zp`, `README.md`, and
`tests/main_test.zp`. `zepa.toml` keeps the verified shape
(`[package]` with `name`, `version`, `main = "src/main.zp"`, plus an
empty `[dependencies]` table); the optional `description` line is Studio
template metadata, clearly commented as such, and the CLI must not treat
it as a required field.

Template files may contain the placeholder `{{name}}`, substituted with
the project name in text files (`.zp`, `.toml`, `.md`, …) at scaffold
time. No other placeholders in V1 — one variable keeps templates
reviewable and the substitution auditable.

### 2.1 Template resolution: bundled vs registry

Resolution order, first match wins:

1. **Bundled templates** compiled into / shipped beside the CLI binary.
   These are the four Studio templates above, versioned with the CLI, so
   `zepa new` works fully offline and a given CLI version always
   scaffolds the same files. This is the V1 requirement.
2. **Registry templates** (future): `zepa new my-app --template
   registry:<owner>/<template>` fetched from the Zepa package registry
   once it exists. Explicit `registry:` prefix only — a bare name must
   never silently hit the network. Registry templates need a checksum /
   signature story and a "this template runs no code at scaffold time"
   guarantee (templates are files, never install scripts) before this
   ships.
3. **Local path templates** (future, maybe): `--template ./my-template`
   for teams with house templates. Same `{{name}}` substitution and
   refusal rules. Listed as an open question, not V1 scope.

Unknown template names are an error that lists the available bundled
templates; the CLI never guesses or fuzzy-matches a template name.

## 3. Name validation

Project names are slugs:

- Characters: lowercase letters, digits, and hyphens (`[a-z0-9-]`).
- Must start and end with a letter or digit; no consecutive hyphens.
- Length: 1–64 characters.
- Regex: `^[a-z0-9]+(?:-[a-z0-9]+)*$`

Rationale: the name becomes a directory name, a `zepa.toml` package
name, and (later) a registry package name. One strict slug rule avoids
three different validation regimes. Invalid names fail before anything
is created, with a message showing the rule and an example
(`"my-app"`). The CLI does not silently lowercase or rewrite the name —
what the user typed is either valid or an error.

## 4. Overwrite refusal

`zepa new` never overwrites existing work:

- Target path does not exist → create it (including parent directories
  for `--path`).
- Target exists as an **empty** directory → scaffold into it.
- Target exists as a **non-empty** directory → refuse, exit non-zero,
  name the path, create nothing.
- Target exists as a **file** → refuse the same way.

There is no `--force` in V1. If one is ever added it must be explicit,
must list what would be overwritten, and must never be the default in
any mode (including `--json`). Partial scaffolds on failure (disk full,
permission error mid-copy) should clean up the files the command itself
created, or say plainly that they could not be cleaned up.

## 5. Exit codes

| Code | Meaning                                                              |
| ---- | -------------------------------------------------------------------- |
| 0    | Success (including `--list` and `--help`)                            |
| 1    | Scaffolding refused or failed: unknown template, invalid name, target exists / not empty, I/O error |
| 2    | Usage error: missing arguments, unknown flags, missing flag values  |

These match the stopgap's codes so scripts written against
`tools/zepa-new.mjs` keep working after migration. Errors go to stderr
in human mode; stdout carries only the success report (or the JSON
document in `--json` mode).

## 6. JSON output mode (proposal)

Zepa already treats machine-readable diagnostics as a first-class
concern (AI-native error reporting). `zepa new` should follow suit:
`--json` prints exactly one JSON document to stdout and nothing else,
on success and on failure.

Success:

```json
{
  "ok": true,
  "command": "new",
  "template": "cli",
  "name": "my-tool",
  "path": "my-tool",
  "files": ["README.md", "src/main.zp", "tests/main_test.zp", "zepa.toml"],
  "next_steps": ["cd my-tool", "zepa run src/main.zp", "zepa run tests/main_test.zp"]
}
```

Failure (exit code still 1 or 2 as above):

```json
{
  "ok": false,
  "command": "new",
  "error": {
    "code": "TARGET_NOT_EMPTY",
    "message": "Target directory \"my-tool\" already exists and is not empty. Refusing to overwrite existing files."
  }
}
```

`zepa new --list --json`:

```json
{
  "ok": true,
  "command": "new",
  "templates": [
    { "name": "hello", "description": "Minimal hello-world program" },
    { "name": "cli", "description": "Deterministic command-line task list" }
  ]
}
```

Stable error codes (shared with the stopgap's `ScaffoldError.code`):
`UNKNOWN_TEMPLATE`, `INVALID_NAME`, `TARGET_EXISTS`, `TARGET_NOT_EMPTY`,
plus `USAGE` for exit-2 failures. Codes are API: rename only with a
deprecation, never silently. Field names above are a proposal to align
with whatever envelope the CLI's other `--json` modes settle on — the
important commitments are one document, stable codes, and exit codes
that agree with the human mode.

## 7. Migration path from `tools/zepa-new.mjs`

The stopgap (`node tools/zepa-new.mjs <template> <target-dir>
[--name <project-name>]`, plus `--list` / `--help`) already implements
the template set, `{{name}}` substitution, slug validation, overwrite
refusal, and exit codes in this spec. Migration is therefore mostly
mechanical:

1. **Move the templates.** `templates/{hello,cli,api,library}` in
   Zepa Studio become the CLI's bundled templates, unchanged. Studio
   keeps a copy for the browser Playground / docs, or consumes the CLI's
   copy — one source of truth, decided at implementation time.
2. **Port the behaviour, keep the contract.** Same validation regex,
   same refusal rules, same exit codes, same error codes, same
   next-steps output. The stopgap's test suite
   (`tests/generator.test.mjs`) is the acceptance checklist: scaffold
   each template with substitution and no leftover placeholder, refuse
   non-empty targets, reject unknown templates and invalid names, list
   templates.
3. **Argument order note.** The stopgap takes `<template> <target-dir>`
   (template first, name derived from the directory) because it is a
   file-copy tool; the CLI proposal takes `<name> [--template …]`
   because it is a project-creation command. This is the one deliberate
   UX change. The stopgap's README/docs should point at `zepa new` once
   it ships, and the script stays in Studio for older CLI versions
   rather than being deleted.
4. **Deprecate, don't break.** After `zepa new` ships in a CLI release,
   `tools/zepa-new.mjs` gets a header note naming the CLI version that
   made it unnecessary. It is removed only when Studio no longer
   supports CLI versions without `zepa new`.

## 8. Open questions for Smith

1. Default template: is `hello` right, or should bare `zepa new my-app`
   scaffold `cli` (a slightly more real program)?
2. Should `zepa new` also initialise a git repository (`git init`), or
   stay files-only in V1?
3. Local path templates (`--template ./house-template`): V1, later, or
   never?
4. Registry templates: is the `registry:<owner>/<template>` syntax the
   shape you want, and what trust/checksum model should gate them?
5. Does the `--json` envelope above match the CLI's diagnostics format,
   or should field names change to match it exactly?
6. Name rules: is 64 characters the right cap, and should single-letter
   or all-digit names (e.g. `zepa new 123`) be allowed? (The stopgap
   currently allows both.)
7. Should scaffolding write anything else by default — `.gitignore`,
   editor settings, a `LICENSE` — or keep the four-file minimum?

## 9. Decisions locked 2026-12-25 (patch prepared, not yet landed)

Patch: `~/workspace/zepa-studio/zepa-new/zepa-new.patch` (19 files,
+1078 lines) against the post-WASM master structure
(`native/src/lib.rs` + host feature gating). **Discovery:** `zepa new
<dir>` already exists in the CLI as the complete Web-project scaffold,
and `zepa init <dir>` as the generic scaffold — this spec's premise was
wrong. The patch therefore extends, never replaces:

- Bare `zepa new <dir>` keeps its legacy Web-project meaning.
- Template mode is entered by any flag: `zepa new <name> --template
  hello|cli|api|library [--path <dir>] [--json]`, `zepa new --list
  [--json]`, `zepa new --help`. Unknown flags are usage errors (exit 2),
  never a directory named `--bogus`.

Answers to §8, locked as defaults (Smith can override):

1. Default template in template mode: `hello`. Bare `zepa new <dir>`
   stays the legacy Web project for compatibility.
2. No `git init` — files only.
3. Local path templates: later. Unknown names error with the list.
4. Registry templates: later; `registry:` prefix is reserved and
   currently errors "not available yet" with the bundled list.
5. `--json` uses the CLI envelope style: one document with
   `ok`, `schema: "zepa.new"`, `schema_version: 1`, `command: "new"`,
   plus the §6 fields and stable error codes.
6. Name cap 64; single-letter and all-digit names allowed (slug regex
   unchanged from the stopgap).
7. Four-file minimum only (README.md, src/main.zp, tests/main_test.zp,
   zepa.toml) — no .gitignore/LICENSE/editor files in V1.

Templates are embedded via `include_str!` from `native/templates/`
(copied from Studio `templates/`); the module is host-only, so the WASM
build is unaffected. Verified locally: 5 new unit tests, all four
templates scaffold + `zepa run` + tests pass on the real binary,
`zepa check` valid, refusal/invalid/usage exit codes 1/1/2, legacy
bare `zepa new` unchanged, `--no-default-features` check clean.
