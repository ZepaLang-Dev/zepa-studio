# Zepa Studio

[မြန်မာဘာသာ](README_MM.md)

Zepa Studio is the home for trying **Zepa** (`.zp`) in your browser, starting
new Zepa projects from templates, and discovering Zepa packages.

> **V1 status — please read**
>
> The browser Playground in V1 runs a **subset preview evaluator**, not the
> real Zepa compiler. It understands a subset of Zepa so you can try the
> language quickly in the browser. It is **not** the compiler, and code that
> runs in the preview is not guaranteed to behave identically under the real
> `zepa` toolchain, and vice versa.
>
> Running the real Zepa evaluator in the browser (compiled to WebAssembly)
> is on the [roadmap](docs/ROADMAP.md). The Studio-side integration is
> prepared: the page loads a CI-built WASM bundle from `assets/wasm/` when
> one is deployed, smoke-tests it inside a Web Worker, and only then labels
> itself "WASM compiler"; otherwise it runs — and labels itself — the
> subset preview. WASM programs run in that worker with a 5-second time
> limit: a program that runs longer is terminated and reported (the page
> stays responsive, and the next Run respawns the worker).
> Parity between the WASM evaluator and the `zepa` CLI is still being
> verified, so treat the subset-preview labelling as the honest default
> until the parity tests pass in CI.
>
> For the real language, see the language repository:
> https://github.com/hidecard/zepa

## Features

- **Playground** — write Zepa (`.zp`) code in the browser and run the subset
  preview evaluator. Indentation blocks, `say`, `fn`, `let`, `for`, and
  `if`/`else` style code from the official docs and examples.
- **Examples** — 12 built-in example programs (EN/MM titles and
  descriptions) you can load, edit, and run; each is parity-tested against
  the real evaluator.
- **VS Code link** — a card linking to the ZepaLang for VS Code extension
  on the Marketplace (plus an "Open in VS Code" deep link), explaining
  what it adds and that its language-server features need the `zepa`
  binary.
- **Share link** — share your Playground code through a link.
- **Templates + generator (stopgap)** — project templates in
  [`templates/`](templates/) and a small Node generator,
  `tools/zepa-new.mjs`, that creates a new project from a template. This is a
  stopgap: `zepa new` is not in the Zepa CLI yet. The planned CLI command is
  specified in [`docs/ZEPA_NEW_SPEC.md`](docs/ZEPA_NEW_SPEC.md).
- **Registry index** — a static, hand-maintained index of real Zepa
  repositories in [`registry/`](registry/). V1 has no registry backend and
  no install command; see [`registry/README.md`](registry/README.md).

## Quick start

### Open the Playground

https://zepalang-dev.github.io/zepa-studio/

### Generate a project from a template

Requires Node.js 18 or newer. From a clone of this repository:

```sh
node tools/zepa-new.mjs --list
```

That lists the available templates. Follow the generator's own help output
(`node tools/zepa-new.mjs --help`) to create a project from one.

### Run the tests

```sh
npm test
```

## Repository layout

| Path | What is there |
| --- | --- |
| `index.html`, `assets/` | The Playground web page (WASM loader with subset-preview fallback, examples, share link). The built bundle in `assets/wasm/` is produced by CI and never committed. |
| `templates/` | Project templates for new Zepa projects. |
| `tools/` | `zepa-new.mjs`, the stopgap project generator. |
| `registry/` | Static package registry index, schema, and submission guide. |
| `docs/` | Roadmap and the `zepa new` CLI specification. |
| `tests/` | Node test suite (`npm test`), including the WASM parity harness. |
| `.github/workflows/` | CI and GitHub Pages deployment. |

## Links

- Playground: https://zepalang-dev.github.io/zepa-studio/
- Zepa documentation: https://zepalang-dev.github.io/Zepa-Docs/
- Zepa language repository: https://github.com/hidecard/zepa
- ZepaLang-Dev organization: https://github.com/ZepaLang-Dev
- VS Code extension (ZepaLang for VS Code):
  https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support
- Registry guide: [`registry/README.md`](registry/README.md)
- Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md)

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Two rules matter most: examples may
only use syntax verified from the official docs or official examples, and
nothing in this repository may claim the Playground is the real compiler
unless the WASM bundle actually loaded and passed its smoke test — the
page labels itself, and the docs must stay just as honest.

## License

MIT © 2026 Arkar Yan. See [`LICENSE`](LICENSE).
