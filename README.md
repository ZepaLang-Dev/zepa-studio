# Zepa Studio

[မြန်မာဘာသာ](README_MM.md)

Zepa Studio is the home for trying **Zepa** (`.zp`) in your browser, starting
new Zepa projects from templates, and discovering Zepa packages.

> **Status (2027-01-02) — WASM Playground live, registry mirror resynced**
>
> The browser Playground runs the **real Zepa evaluator compiled to
> WebAssembly** (badge: "WASM compiler") at
> https://zepalang-dev.github.io/zepa-studio/.
> Programs run in a Web Worker with a 5-second time limit. If the WASM
> bundle fails to load, the page falls back to — and labels itself — the
> subset preview evaluator. The WASM bundle is built by CI/Pages from
> the pinned Zepa **v2.15.0** ref (see `.github/workflows/`); it is
> never committed to this repository. `zepa new --template
> hello|cli|api|library` is in the CLI. The package registry is live
> (https://zepalang-dev.github.io/zepa-packages/index.json): **79
> official packages** (web 0.3.0 and auth 0.2.0, both requiring Zepa
> >=2.15.0; the other 77 at 0.1.0; signing pending) install with
> `zepa add <name>`; the Playground Packages section is a browse mirror
> of all 79 plus 9 starter, samples, SDK and tool repositories
> (88 entries).
>
> For the real language, see https://github.com/hidecard/zepa

## Features

- **Playground** — write Zepa (`.zp`) code in the browser and run the real evaluator (WASM). Indentation blocks, `say`, `fn`, `let`, `for`, and
  `if`/`else` style code from the official docs and examples.
- **Examples** — 18 built-in example programs (EN/MM titles and
  descriptions) you can load, edit, and run; each is parity-tested against
  the real evaluator.
- **VS Code link** — a card linking to the ZepaLang for VS Code extension
  on the Marketplace (plus an "Open in VS Code" deep link), explaining
  what it adds and that its language-server features need the `zepa`
  binary.
- **Share link** — share your Playground code through a link, or download
  it as a `.zp` file.
- **Embed mode (`?embed=1`)** — a minimal Playground for `<iframe>`
  embedding in docs, lessons and blog posts: navigation links, the VS Code
  card, the registry and the footer are hidden; the editor, Run and output
  stay (see [Embed the Playground](#embed-the-playground)).
- **Templates + generator (stopgap)** — project templates in
  [`templates/`](templates/) and a small Node generator,
  `tools/zepa-new.mjs`, that creates a new project from a template.
  `zepa new --template hello|cli|api|library` is also in the Zepa CLI; the
  CLI command is specified in [`docs/ZEPA_NEW_SPEC.md`](docs/ZEPA_NEW_SPEC.md).
- **Package registry** — the live registry
  (https://zepalang-dev.github.io/zepa-packages/index.json) lists 79
  official packages (web 0.3.0 and auth 0.2.0, both requiring Zepa
  >=2.15.0; the other 77 at 0.1.0; signing pending) that install with
  the Zepa CLI: `zepa add <name>`. [`registry/`](registry/) holds a
  hand-maintained browse mirror of all 79 plus 9 starter, samples, SDK
  and tool repositories (88 entries), browsable (search + kind filter)
  on the
  Playground page, with version and install hint on registry-package
  cards; see [`registry/README.md`](registry/README.md).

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

## Embed the Playground

Add `?embed=1` to the Playground URL to get a minimal version for
`<iframe>` embedding: the navigation links, VS Code card, package registry
and footer are hidden, while the brand, EN/MM language toggle, engine
notice, toolbar, editor, Run button and output stay.

```html
<iframe
  src="https://zepalang-dev.github.io/zepa-studio/?embed=1"
  title="Zepa Studio Playground"
  width="100%"
  height="640"
  loading="lazy"
  style="border: 1px solid #d8e0e7; border-radius: 12px;"
></iframe>
```

Embed mode composes with the other URL parts:

- **Preload code** with the share hash:
  `https://zepalang-dev.github.io/zepa-studio/?embed=1#code=<shared-code>`
  (use the Playground's Copy link button to produce the `#code=...` part;
  a link copied from an embed keeps `?embed=1`).
- **Pin the starting language** with `?embed=1&lang=mm` (or `lang=en`).
  Visitors can still switch with the EN/MM toggle; the pin does not
  overwrite their saved language choice for the normal page.

Dark mode follows the visitor's system setting, as on the normal page.

## Repository layout

| Path | What is there |
| --- | --- |
| `index.html`, `assets/` | The Playground web page (WASM loader with subset-preview fallback, examples, share link). The built bundle in `assets/wasm/` is produced by CI and never committed. |
| `templates/` | Project templates for new Zepa projects. |
| `tools/` | `zepa-new.mjs`, the stopgap project generator. |
| `registry/` | Browse-mirror package registry index (88 entries: 79 registry packages + 9 repositories), schema, and submission guide. |
| `docs/` | Roadmap and the `zepa new` CLI specification. |
| `tests/` | Node test suite (`npm test`), including the WASM parity harness. |
| `.github/workflows/` | CI and GitHub Pages deployment. |

## Links

- Playground: https://zepalang-dev.github.io/zepa-studio/
- Announcement (Discussion #48):
  https://github.com/hidecard/zepa/discussions/48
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
