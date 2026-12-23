# Publishing Zepa Studio (V1)

Internal publish checklist for the first public release of this repository.
Smith has authorized publishing it as a **public** repository. This file is
for whoever performs the upload (browser / GitHub web UI); it is not user
documentation.

## Repository to create

| Field | Value |
| --- | --- |
| Owner | `ZepaLang-Dev` |
| Name | `zepa-studio` |
| Visibility | **Public** |
| Default branch | `main` |
| Homepage | `https://zepalang-dev.github.io/zepa-studio/` |

### Description (copy-ready, under 350 characters)

```text
Zepa Studio: browser playground (subset preview), project templates, and package registry index for the Zepa programming language (.zp). The V1 playground is a subset preview evaluator, not the real compiler; WASM is on the roadmap.
```

### Topics (copy-ready)

```text
zepa, programming-language, playground, templates, package-registry, myanmar, developer-tools
```

Add these in the repository **About** section (gear icon): paste the
description, set the website to `https://zepalang-dev.github.io/zepa-studio/`,
and add the topics above one by one.

> **Permission assumption / fallback.** This assumes the browser session is
> signed in as Smith, who is an owner of the `ZepaLang-Dev` organization, and
> can therefore create a public repository in the org. If the session cannot
> create repositories in `ZepaLang-Dev`, create **`hidecard/zepa-studio`**
> (public) instead, publish everything the same way, and transfer it to
> `ZepaLang-Dev` later (Settings → General → Transfer ownership). Note that
> the Pages URL then becomes `https://hidecard.github.io/zepa-studio/` until
> the transfer, and the About website field should match the live URL.

## Upload checklist

Upload the **entire** repository tree to `main`, including hidden folders.
Through the GitHub web UI this means using "Add file → Upload files" and
making sure every path below is present afterwards — the web uploader can
silently skip dotfiles if they are not selected, so verify each one in the
repository file list after uploading.

- [ ] `index.html`
- [ ] `assets/` (all files)
- [ ] `templates/` (all files, including any dotfiles inside templates)
- [ ] `tools/zepa-new.mjs` (and anything else in `tools/`)
- [ ] `registry/index.json`
- [ ] `registry/schema.json`
- [ ] `registry/README.md`
- [ ] `registry/README_MM.md`
- [ ] `docs/ROADMAP.md`
- [ ] `docs/ZEPA_NEW_SPEC.md`
- [ ] `tests/` (all files)
- [ ] `README.md`
- [ ] `README_MM.md`
- [ ] `LICENSE`
- [ ] `CONTRIBUTING.md`
- [ ] `PUBLISH.md` (this file)
- [ ] `package.json`
- [ ] `.gitignore`
- [ ] `.github/workflows/ci.yml`
- [ ] `.github/workflows/pages.yml`

**Workflow files via the web UI:** `.github/workflows/ci.yml` and
`.github/workflows/pages.yml` must land at exactly those paths. If the bulk
upload drops the `.github` folder, create each file manually with
"Add file → Create new file", type the full path
(`.github/workflows/ci.yml` — GitHub creates the folders as you type `/`),
and paste the file contents. Do not rename the workflows: `ci.yml` is named
**CI** and `pages.yml` is named **Deploy GitHub Pages**.

Do not initialize the repository with a generated README, `.gitignore`, or
license — this repository already contains all three, and generated versions
would conflict with the upload.

## GitHub Pages settings

After the first upload to `main`:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
   (Do not choose "Deploy from a branch" — `pages.yml` deploys via
   `actions/upload-pages-artifact` + `actions/deploy-pages`.)
3. If a deployment has not started automatically, run it manually:
   **Actions → Deploy GitHub Pages → Run workflow** on `main`.

The site URL is `https://zepalang-dev.github.io/zepa-studio/`. Note that
`pages.yml` uploads the whole repository root for V1, so `registry/`,
`docs/`, `templates/`, `tools/`, and `tests/` are publicly readable on the
site as well as in the repository. That is intentional for V1.

## Post-publish verification

Do not report publishing as done until each of these is checked:

- [ ] Repository is public at https://github.com/ZepaLang-Dev/zepa-studio
      (or the `hidecard/zepa-studio` fallback, with the fallback reported).
- [ ] About section shows the description, website
      `https://zepalang-dev.github.io/zepa-studio/`, and the topics.
- [ ] **CI is green**: Actions → CI, latest run on `main` passes
      (`npm test` on Node 20).
- [ ] **Pages deployment succeeded**: Actions → Deploy GitHub Pages, latest
      run on `main` passes.
- [ ] **Live marker**: https://zepalang-dev.github.io/zepa-studio/ loads and
      shows the honest V1 labelling — the page must contain the words
      **"subset preview"** (the Playground is a subset preview evaluator, not
      the compiler). If the live page does not show it, the deploy is not
      verified, whatever the Actions run says.
- [ ] Registry index is reachable:
      https://zepalang-dev.github.io/zepa-studio/registry/index.json returns
      the JSON index.
- [ ] Links work from the live page and the README: docs
      (https://zepalang-dev.github.io/Zepa-Docs/), language repository
      (https://github.com/hidecard/zepa), organization
      (https://github.com/ZepaLang-Dev), VS Code extension
      (https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support).
- [ ] README renders correctly on the repository home page, including the
      V1 status box and the Burmese README link.
