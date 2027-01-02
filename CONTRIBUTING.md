# Contributing to Zepa Studio

Thanks for helping. Zepa Studio is a small, static project: a browser
Playground, project templates with a stopgap generator, and a browse-mirror
package registry index. Contributions should keep it small, honest, and working.

## Running the tests

You need Node.js 18 or newer. There are no dependencies to install.

```sh
npm test
```

That runs `node --test tests/`. Every pull request must keep the test suite
green, and new behaviour needs a test where the existing suite makes that
practical.

To try the Playground locally, open `index.html` in a browser or serve the
repository root with any static file server. To try the generator:

```sh
node tools/zepa-new.mjs --list
node tools/zepa-new.mjs --help
```

## The honesty rule

This rule overrides everything else in this file.

- The Playground runs the **real Zepa evaluator compiled to WebAssembly**
  (pinned to Zepa v2.14.0) when the WASM bundle loads and passes its smoke
  test, and only then labels itself "WASM compiler". If the bundle fails to
  load, it falls back to a **subset preview evaluator** and says so.
  Never describe the subset preview as the compiler, and never imply that
  preview results are guaranteed to match the real `zepa` toolchain.
- Never invent packages, versions, download counts, user statistics, stars,
  or dates — in code, docs, examples, registry entries, or commit messages.
  If a number cannot be verified from a real repository or release, leave it
  out.
- Label limitations where users will see them, not only in fine print.

## The verified-syntax rule

Examples, templates, and Playground sample code may only use Zepa syntax that
is verified from:

- the official documentation: https://zepalang-dev.github.io/Zepa-Docs/
- official examples, such as https://github.com/ZepaLang-Dev/zepa-samples
- the language repository: https://github.com/hidecard/zepa

Do not guess syntax, and do not copy syntax from other languages and present
it as Zepa. If you cannot point to where a construct is documented or used in
an official example, do not add it. When you add an example, note in the pull
request where its syntax comes from.

## Contributing examples

- Keep each example small and focused on one idea.
- Use only verified syntax (see above), and make sure the example runs in the
  Playground subset preview if it is presented as runnable there. If an
  example needs syntax outside the preview subset, say so next to the example
  instead of letting it fail silently.
- Give the example a clear title and a one-line description of what it shows.
- No fake output: the output shown must be the output the example produces.

## Contributing templates

- A template is a complete, minimal starting point: it should be obvious what
  to edit first.
- Template code follows the verified-syntax rule.
- Do not add dependencies, build steps, or network calls to a template unless
  the template is specifically about that and the README in the template says
  so plainly.
- If you add or rename a template, make sure the generator lists it correctly
  (`node tools/zepa-new.mjs --list`) and the tests still pass.

## Contributing registry entries

Follow [`registry/README.md`](registry/README.md): one entry per pull
request, all required fields, lowercase kebab-case name, a real public
repository, a factual one-sentence description, and `official: false` for
community submissions. No fake statistics of any kind.

## Code style

- Plain, dependency-free JavaScript (ES modules) and static HTML/CSS. Do not
  add a framework or a build step without discussing it first.
- Match the style of the file you are editing: naming, indentation, and
  comment density.
- Prefer small, readable functions over clever ones. Comment *why*, not
  *what*, where the reason is not obvious.
- Keep user-facing text honest and plain. Burmese translations should be
  simple and correct; if you are unsure of a translation, say so in the pull
  request rather than guessing silently.
- Do not commit generated files, editor settings, or OS junk — see
  [`.gitignore`](.gitignore).

## Pull requests

- One change per pull request, with a short description of what changed and
  why.
- Run `npm test` before submitting and mention the result.
- If your change touches user-facing text about what the Playground can do,
  re-read the honesty rule before submitting.
