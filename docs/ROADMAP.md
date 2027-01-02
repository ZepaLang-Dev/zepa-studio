# Zepa Studio Roadmap

This roadmap lists intended phases for Zepa Studio. It is a statement of
direction, not a schedule: **no dates are promised**, and the order may
change. Nothing here should be described as existing until it has shipped
and been verified.

Today (2027-01-02): WASM Playground **live** (real evaluator pinned to
Zepa v2.15.0, subset fallback), `zepa new --template` in the CLI. The
package registry is **live**
(https://zepalang-dev.github.io/zepa-packages/index.json, 79 official
packages — web 0.3.0 and auth 0.2.0, both requiring Zepa >=2.15.0, the
other 77 at 0.1.0, signing pending) and `zepa add <name>` /
`zepa search` / `zepa info` are in the CLI; the Studio index is a
browse mirror of all 79 plus 9 starter, samples, SDK and tool
repositories (88 entries, resynced 2027-01-02), with version and
install hint on registry-package cards.

## Phase 1 — WASM compiler Playground

**Status: SHIPPED 2026-12-25 — live, badge "WASM compiler" verified; WASM pin is now Zepa v2.15.0 (CI/Pages `ZEPA_REF`, bumped 2027-01-02
night; local rebuild measured 1,981,132 bytes raw / 624,994 gzip,
`wasm-opt -Oz` to 1,596,232 / 566,332, parity 166/166 — CI/Pages
rebuild from the v2.15.0 tag on push).** The language-side batch (lib target +
`host` feature gate + `native/wasm` crate in hidecard/zepa, base
cedaa19) compiles the real evaluator to WebAssembly; host capabilities fail
closed. Programs run in a Web Worker with a 5-second terminate timeout
(verified locally in Chromium: a spinning program was stopped at ~5.1s,
the page stayed responsive, and the next run respawned and succeeded).
Locally, `npm test` passes 166/166
with the bundle present, including WASM parity on all 18 examples and 10
fixtures, and 9/10 official example programs run (the filesystem one
fails closed, correctly). Parity found real subset divergences, now
pinned in `tests/parity-fixtures.json`: integer division, no float
literals, no string indexing, `type()` names text/bool, sorted unquoted
map keys. That batch has landed, CI/Pages build the bundle from the
pinned ref, and the live page shows the WASM marker; the
subset-preview labelling remains the honest fallback. The Studio
side is built: `assets/wasm-runner.mjs` + `assets/wasm-worker.mjs` load
a CI-built bundle from
`assets/wasm/`, smoke-tests it, and the page only labels itself "WASM
compiler" after that passes; otherwise it runs and labels the subset
preview, with the load failure named. The Pages and CI workflows build
the bundle from the language repository at the pinned v2.15.0 ref, and
`tests/parity.test.mjs` compares the examples and parity fixtures
against the real evaluator when the bundle exists (explicit skip when
it does not; required in the CI parity job).

**Why.** The V1 preview evaluator only understands a subset of Zepa, so it
can disagree with the real toolchain. Compiling the real Zepa compiler to
WebAssembly and running it in the browser removes that gap: what runs in the
Playground is what `zepa` runs.

**Done when:**

- The real Zepa compiler, compiled to WebAssembly, loads in the Playground
  and is the evaluator behind the Run button.
- A set of programs taken from the official docs and official examples
  produces the same output in the Playground as under the real toolchain,
  checked by an automated comparison, not by eye.
- The "subset preview" labelling is removed only after that check passes;
  until then the preview stays honestly labelled.
- Load failure (for example, WebAssembly unavailable) shows a clear message
  instead of a broken page.

## Phase 2 — `zepa new` in the CLI

**Why.** `tools/zepa-new.mjs` is a stopgap that requires cloning this
repository and running Node. Project creation belongs in the Zepa CLI itself,
next to the rest of the toolchain.

The planned command is specified in [`ZEPA_NEW_SPEC.md`](ZEPA_NEW_SPEC.md).

**Done when:**

- `zepa new` ships in the Zepa CLI and creates a project from the same
  templates this repository ships, per the specification.
- The stopgap generator is either removed or clearly marked as superseded,
  and the READMEs point at `zepa new` first.
- Template changes are tested against both the CLI command and the
  repository tests during the transition.

## Phase 3 — Registry backend and `zepa add`

**Status: SHIPPED (registry live; mirror resynced 2027-01-02).** The
live registry at https://zepalang-dev.github.io/zepa-packages/index.json
serves 79 official packages (web 0.3.0 and auth 0.2.0, both requiring
Zepa `>=2.15.0`; the other 77 at 0.1.0 with `>=2.12.0` for
json/log/test and `>=2.13.0` for the rest; signing pending), and the
CLI resolves, adds, locks and installs them with
`zepa add <name>[@<req>]` (plus `zepa search` and `zepa info`). The
Studio index mirrors all 79 for browsing (88 entries with the 9
starter, samples, SDK and tool repositories) and shows version +
install hint on registry cards.
Remaining: keep the mirror in sync as registry releases land; community
submission/review beyond the official packages is not claimed here.

**Why.** The V1 registry was a static index: discoverable, but nothing
could be installed from it. A backend plus a `zepa add` command lets
users actually fetch and use packages, with versions and integrity
checks handled by the tool instead of by hand.

**Done when:**

- A registry service exists that serves package metadata and artifacts, with
  a documented submission and review process.
- `zepa add <package>` resolves, downloads, and records a package in a
  project, and fails clearly for unknown packages or version conflicts.
- Registry entries carry only verifiable data (real versions, real
  checksums). Download or popularity numbers, if shown at all, come from
  actual measurement — never estimates presented as facts.
- The static index in this repository either feeds the backend or is
  replaced by it, with the migration explained in `registry/README.md`.

## Phase 4 — VS Code deep link

**Status: SHIPPED 2026-12-25.** The Playground
has a "Keep coding in VS Code" card (EN/MM) linking to the Marketplace
listing (verified live, HTTP 200) plus a `vscode:extension/...` deep
link labelled "if installed", with honest text: highlighting/snippets
work without the `zepa` binary, language-server and run/check features
need it. Screenshot-verified locally at phone/desktop widths in light
and dark. Remaining: test the link from the deployed Pages site after
upload.

**Why.** Trying Zepa in the browser is a good first step, but real work
happens in an editor. A deep link from the Playground to the ZepaLang for
VS Code extension
(https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support)
shortens the path from "tried it" to "set up properly".

**Done when:**

- The Playground offers a working link that opens the extension's
  Marketplace page (or VS Code itself, where the platform supports it).
- The link is tested from the deployed Pages site, not only locally.
- The surrounding text explains what the extension adds without overstating
  it.

## Phase 5 — Examples growth

**Status: SHIPPED (18 examples).** The set grew in two steps of six:
strings, walking a map, handling bad input, recursion/Fibonacci,
sorting a list and JSON joined the original six (12), then six more
(cart total, nested data, building text, ticket prices, list transform,
counting votes) brought it to 18; every example
has an EN/MM title and one-line description shown in the Playground, and
all 18 run with identical output in the subset preview and the real
WASM evaluator (parity harness, `npm test` with the bundle).
Candidates that diverged were rejected or reshaped: index assignment
(sorting) is subset-unsupported, multi-key `json(map)` key order
differs, and `try`/`catch` did not catch division by zero in the real
evaluator, so error handling is taught as check-before-you-divide.
More constructs (class, import, try) still wait on verified syntax;
`elif` runs in the real WASM evaluator but not in the subset preview,
and the limits text now says so in EN and MM.

**Why.** Examples are how new users learn what Zepa feels like. More small,
correct, well-chosen examples — covering more of the documented language —
make the Playground and the templates more useful without new machinery.

**Done when:**

- Examples cover the main constructs documented at
  https://zepalang-dev.github.io/Zepa-Docs/, each using only verified syntax
  from the docs or official examples (see `../CONTRIBUTING.md`).
- Every example presented as runnable in the Playground actually runs there,
  checked by tests; examples outside the preview subset are labelled as
  such until Phase 1 lands.
- Each example has a title and a one-line description, in English and
  Burmese.

## Phase 6 — i18n

**Status: PARTIAL.** The Playground UI, READMEs and registry guide exist
in English and Burmese with an EN/MM toggle; the Myanmar strings still
await native review (see `MM_REVIEW.md`) — that review is the owner's,
and no string here is claimed native-checked until it happens.

**Why.** Zepa's audience includes Myanmar developers. The READMEs and
registry guide already exist in English and Burmese; the Playground UI and
remaining docs should follow, so the whole experience is usable in either
language.

**Done when:**

- Playground UI text is available in English and Burmese, switchable without
  reloading into a broken state.
- Burmese text is simple and correct, reviewed by a Burmese reader; strings
  that are not yet translated fall back to English visibly rather than
  showing blanks.
- New user-facing strings are added in both languages, or the gap is noted
  in the pull request.
