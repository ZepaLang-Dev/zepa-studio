# Zepa Package Registry (Studio browse mirror)

[မြန်မာဘာသာ](README_MM.md)

This folder holds the Zepa Studio browse-mirror index of the Zepa package
registry.

## What this is

- The **live package registry** is served from the zepa-packages
  repository: https://zepalang-dev.github.io/zepa-packages/index.json —
  **79 official packages** (web at 0.3.0 and auth at 0.2.0, both
  requiring Zepa >=2.15.0; the other 77 at 0.1.0; signing pending).
  They install with the
  Zepa CLI: `zepa add <name>` (for example `zepa add csv`); the CLI also
  has `zepa search` and `zepa info`.
- A **browse mirror**: one hand-maintained JSON file,
  [`index.json`](index.json), listing all 79 registry packages (name,
  description, version and Zepa requirement verified from the live index
  on 2027-01-02) alongside 9 starter, samples, SDK and tool
  repositories — 88 entries in
  total. The Playground page renders it with search and kind filters.
- A **schema**: [`schema.json`](schema.json) (JSON Schema, draft 2020-12)
  describing the index and each package manifest entry.

## What this is not

- This folder is **not the registry itself** — installing happens through
  the CLI against the live registry above; the Studio index only mirrors
  it for browsing, so it can lag a new registry release until updated by
  pull request.
- Starter, samples, SDK and tool entries are **not installable** with
  `zepa add`; open the repository link and follow that repository's own
  instructions. Only entries carrying both `version` and `zepa` are
  registry packages.
- There are **no download counts, ratings, or popularity numbers**, and
  entries must not invent them.

## Current entries

The index currently lists 88 official entries — 9 repositories plus the
79 live-registry packages (resynced 2027-01-02):

| Name | Kind | Repository |
| --- | --- | --- |
| `zepa-starter` | starter | https://github.com/ZepaLang-Dev/zepa-starter |
| `zepa-samples` | samples | https://github.com/ZepaLang-Dev/zepa-samples |
| `zepa-packages` | collection | https://github.com/ZepaLang-Dev/zepa-packages |
| `zepa-grammar` | tool | https://github.com/ZepaLang-Dev/zepa-grammar |
| `zepa-sdk-go` | library | https://github.com/ZepaLang-Dev/zepa-sdk-go |
| `zepa-sdk-js` | library | https://github.com/ZepaLang-Dev/zepa-sdk-js |
| `zepa-sdk-python` | library | https://github.com/ZepaLang-Dev/zepa-sdk-python |
| `zepa-sdk-rust` | library | https://github.com/ZepaLang-Dev/zepa-sdk-rust |
| `zepa-vscode-extension` | tool | https://github.com/ZepaLang-Dev/zepa-vscode-extension |

Registry library packages (repository
https://github.com/ZepaLang-Dev/zepa-packages for all of them):

| Name | Kind | Version | Zepa | Install |
| --- | --- | --- | --- | --- |
| `ai` | library | 0.1.0 | >=2.13.0 | `zepa add ai` |
| `android` | library | 0.1.0 | >=2.13.0 | `zepa add android` |
| `auth` | library | 0.2.0 | >=2.15.0 | `zepa add auth` |
| `ble` | library | 0.1.0 | >=2.13.0 | `zepa add ble` |
| `cache` | library | 0.1.0 | >=2.13.0 | `zepa add cache` |
| `cli` | library | 0.1.0 | >=2.13.0 | `zepa add cli` |
| `collections` | library | 0.1.0 | >=2.13.0 | `zepa add collections` |
| `color` | library | 0.1.0 | >=2.13.0 | `zepa add color` |
| `cookies` | library | 0.1.0 | >=2.13.0 | `zepa add cookies` |
| `cors` | library | 0.1.0 | >=2.13.0 | `zepa add cors` |
| `cron` | library | 0.1.0 | >=2.13.0 | `zepa add cron` |
| `csv` | library | 0.1.0 | >=2.13.0 | `zepa add csv` |
| `dataset` | library | 0.1.0 | >=2.13.0 | `zepa add dataset` |
| `datetime` | library | 0.1.0 | >=2.13.0 | `zepa add datetime` |
| `diff` | library | 0.1.0 | >=2.13.0 | `zepa add diff` |
| `encoding` | library | 0.1.0 | >=2.13.0 | `zepa add encoding` |
| `env` | library | 0.1.0 | >=2.13.0 | `zepa add env` |
| `faker` | library | 0.1.0 | >=2.13.0 | `zepa add faker` |
| `geo` | library | 0.1.0 | >=2.13.0 | `zepa add geo` |
| `geojson` | library | 0.1.0 | >=2.13.0 | `zepa add geojson` |
| `glob` | library | 0.1.0 | >=2.13.0 | `zepa add glob` |
| `headers` | library | 0.1.0 | >=2.13.0 | `zepa add headers` |
| `html` | library | 0.1.0 | >=2.13.0 | `zepa add html` |
| `http` | library | 0.1.0 | >=2.13.0 | `zepa add http` |
| `i18n` | library | 0.1.0 | >=2.13.0 | `zepa add i18n` |
| `ini` | library | 0.1.0 | >=2.13.0 | `zepa add ini` |
| `ios` | library | 0.1.0 | >=2.13.0 | `zepa add ios` |
| `iot` | library | 0.1.0 | >=2.13.0 | `zepa add iot` |
| `json` | library | 0.1.0 | >=2.12.0 | `zepa add json` |
| `jwt` | library | 0.1.0 | >=2.13.0 | `zepa add jwt` |
| `log` | library | 0.1.0 | >=2.12.0 | `zepa add log` |
| `markdown` | library | 0.1.0 | >=2.13.0 | `zepa add markdown` |
| `math` | library | 0.1.0 | >=2.13.0 | `zepa add math` |
| `mime` | library | 0.1.0 | >=2.13.0 | `zepa add mime` |
| `ml` | library | 0.1.0 | >=2.13.0 | `zepa add ml` |
| `modbus` | library | 0.1.0 | >=2.13.0 | `zepa add modbus` |
| `money` | library | 0.1.0 | >=2.13.0 | `zepa add money` |
| `mongodb` | library | 0.1.0 | >=2.13.0 | `zepa add mongodb` |
| `mqtt` | library | 0.1.0 | >=2.13.0 | `zepa add mqtt` |
| `mysql` | library | 0.1.0 | >=2.13.0 | `zepa add mysql` |
| `nlp` | library | 0.1.0 | >=2.13.0 | `zepa add nlp` |
| `nmea` | library | 0.1.0 | >=2.13.0 | `zepa add nmea` |
| `oauth` | library | 0.1.0 | >=2.13.0 | `zepa add oauth` |
| `openapi` | library | 0.1.0 | >=2.13.0 | `zepa add openapi` |
| `orm` | library | 0.1.0 | >=2.13.0 | `zepa add orm` |
| `ota` | library | 0.1.0 | >=2.13.0 | `zepa add ota` |
| `pagination` | library | 0.1.0 | >=2.13.0 | `zepa add pagination` |
| `password` | library | 0.1.0 | >=2.13.0 | `zepa add password` |
| `path` | library | 0.1.0 | >=2.13.0 | `zepa add path` |
| `phone` | library | 0.1.0 | >=2.13.0 | `zepa add phone` |
| `postgres` | library | 0.1.0 | >=2.13.0 | `zepa add postgres` |
| `prompt` | library | 0.1.0 | >=2.13.0 | `zepa add prompt` |
| `push` | library | 0.1.0 | >=2.13.0 | `zepa add push` |
| `qr` | library | 0.1.0 | >=2.13.0 | `zepa add qr` |
| `queue` | library | 0.1.0 | >=2.13.0 | `zepa add queue` |
| `rag` | library | 0.1.0 | >=2.13.0 | `zepa add rag` |
| `redis` | library | 0.1.0 | >=2.13.0 | `zepa add redis` |
| `rest` | library | 0.1.0 | >=2.13.0 | `zepa add rest` |
| `retry` | library | 0.1.0 | >=2.13.0 | `zepa add retry` |
| `router` | library | 0.1.0 | >=2.13.0 | `zepa add router` |
| `rss` | library | 0.1.0 | >=2.13.0 | `zepa add rss` |
| `s3` | library | 0.1.0 | >=2.13.0 | `zepa add s3` |
| `semver` | library | 0.1.0 | >=2.13.0 | `zepa add semver` |
| `seo` | library | 0.1.0 | >=2.13.0 | `zepa add seo` |
| `slug` | library | 0.1.0 | >=2.13.0 | `zepa add slug` |
| `sqlite` | library | 0.1.0 | >=2.13.0 | `zepa add sqlite` |
| `stats` | library | 0.1.0 | >=2.13.0 | `zepa add stats` |
| `template` | library | 0.1.0 | >=2.13.0 | `zepa add template` |
| `terminal` | library | 0.1.0 | >=2.13.0 | `zepa add terminal` |
| `test` | library | 0.1.0 | >=2.12.0 | `zepa add test` |
| `text` | library | 0.1.0 | >=2.13.0 | `zepa add text` |
| `toml` | library | 0.1.0 | >=2.13.0 | `zepa add toml` |
| `units` | library | 0.1.0 | >=2.13.0 | `zepa add units` |
| `url` | library | 0.1.0 | >=2.13.0 | `zepa add url` |
| `validate` | library | 0.1.0 | >=2.13.0 | `zepa add validate` |
| `web` | library | 0.3.0 | >=2.15.0 | `zepa add web` |
| `webhook` | library | 0.1.0 | >=2.13.0 | `zepa add webhook` |
| `xml` | library | 0.1.0 | >=2.13.0 | `zepa add xml` |
| `yaml` | library | 0.1.0 | >=2.13.0 | `zepa add yaml` |

## Submitting an entry

Submit a pull request that adds one entry to the `packages` array in
[`index.json`](index.json). Keep the change to that one entry.

### Required fields

Every entry must have all of these fields, matching [`schema.json`](schema.json):

| Field | Rule |
| --- | --- |
| `name` | Lowercase kebab-case: `a-z`, digits, single hyphens between parts (2–64 characters). |
| `description` | One short, factual sentence (10–200 characters). No marketing claims. |
| `repository` | `https://github.com/<owner>/<repo>` for a real, public repository. No trailing slash, no `.git` suffix. |
| `kind` | One of `starter`, `samples`, `collection`, `library`, `tool`. |
| `official` | `true` only for repositories maintained by the ZepaLang-Dev organization; community entries use `false`. |

Optional fields (`homepage`, `license`) may be omitted or set to `null`.
Fill them only with values that are verifiably true in the linked
repository — for example, a `license` value must be the SPDX identifier the
repository itself states. `version` and `zepa` (the Zepa version
requirement, for example `>=2.13.0`) are set together, only for a package
actually listed in the live zepa-packages registry, with the exact values
from that live index; they are what makes the card show an install hint.

### Naming rules

- Names are lowercase kebab-case (`my-package`, not `MyPackage` or `my_package`).
- A name must not impersonate an official project. Do not use names that
  suggest ZepaLang-Dev maintains your package when it does not.
- A name must not already be taken by another entry in the index.
- Prefer a name that matches your repository name. Registry packages are
  the exception: their name is the registry package name (for example
  `csv`), while the repository is zepa-packages.

### Review criteria

A submission is accepted when:

1. The repository exists, is public, and contains real Zepa (`.zp`) code or
   Zepa tooling — not an empty or placeholder repository.
2. The entry validates against [`schema.json`](schema.json) and every field is
   accurate for that repository.
3. The description is factual. **No fake statistics**: no invented versions,
   download counts, user counts, stars, or dates, in the entry or the
   description.
4. The repository has a README explaining what it is and how to use it, and a
   license file (state its SPDX identifier in `license` if you include the
   field).
5. `official` is set correctly — `false` for community submissions.

Entries that stop being accurate (repository deleted, renamed, or emptied)
may be removed by pull request with a short explanation.

## Manifest example

One entry, exactly as it appears in the index:

```json
{
  "name": "zepa-starter",
  "description": "Official starter project for the Zepa programming language (.zp).",
  "repository": "https://github.com/ZepaLang-Dev/zepa-starter",
  "kind": "starter",
  "official": true
}
```

The full index shape is:

```json
{
  "schemaVersion": 1,
  "generated": "Hand-maintained browse mirror. ...",
  "packages": [
    {
      "name": "zepa-starter",
      "description": "Official starter project for the Zepa programming language (.zp).",
      "repository": "https://github.com/ZepaLang-Dev/zepa-starter",
      "kind": "starter",
      "official": true
    }
  ]
}
```

## Validating locally

```sh
node -e "JSON.parse(require('fs').readFileSync('registry/index.json','utf8')); JSON.parse(require('fs').readFileSync('registry/schema.json','utf8')); console.log('JSON OK')"
```

That checks the files parse as JSON. Reviewers also check each entry against
the required fields and rules in [`schema.json`](schema.json).
