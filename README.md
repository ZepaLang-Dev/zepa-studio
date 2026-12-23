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
> Running the real Zepa compiler in the browser (compiled to WebAssembly) is
> on the [roadmap](docs/ROADMAP.md). It is not in V1, and no date is promised.
>
> For the real language, see the language repository:
> https://github.com/hidecard/zepa

## Features

- **Playground** — write Zepa (`.zp`) code in the browser and run the subset
  preview evaluator. Indentation blocks, `say`, `fn`, `let`, `for`, and
  `if`/`else` style code from the official docs and examples.
- **Examples** — built-in example programs you can load, edit, and run.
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
| `index.html`, `assets/` | The Playground web page (subset preview evaluator, examples, share link). |
| `templates/` | Project templates for new Zepa projects. |
| `tools/` | `zepa-new.mjs`, the stopgap project generator. |
| `registry/` | Static package registry index, schema, and submission guide. |
| `docs/` | Roadmap and the `zepa new` CLI specification. |
| `tests/` | Node test suite (`npm test`). |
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
nothing in this repository may claim the Playground is the real compiler or
that WebAssembly support already exists.

## License

MIT © 2026 Arkar Yan. See [`LICENSE`](LICENSE).
