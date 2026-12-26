# Zepa Package Registry (V1 static index)

[မြန်မာဘာသာ](README_MM.md)

This folder holds the Zepa package registry index for Zepa Studio V1.

## What this is in V1

- A **static index**: one hand-maintained JSON file, [`index.json`](index.json),
  listing real Zepa-related repositories.
- A **schema**: [`schema.json`](schema.json) (JSON Schema, draft 2020-12)
  describing the index and each package manifest entry.
- A place to discover official starter, samples, and package-collection
  repositories.

## What this is not (yet)

- There is **no registry backend** — no server, no database, no API.
- There is **no install command** — there is no `zepa add` or equivalent yet,
  so nothing here can be installed automatically. Open the repository link
  and follow that repository's own instructions.
- There are **no download counts, ratings, or popularity numbers**. V1 does
  not track them, and entries must not invent them.
- Version fields are omitted in V1 unless a version is really released in the
  linked repository and can be verified there.

A registry backend and a `zepa add` command are roadmap items; see
[`../docs/ROADMAP.md`](../docs/ROADMAP.md). No dates are promised.

## Current entries

The index currently lists only official ZepaLang-Dev repositories:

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

Optional fields (`homepage`, `license`, `version`) may be omitted or set to
`null`. Fill them only with values that are verifiably true in the linked
repository — for example, a `license` value must be the SPDX identifier the
repository itself states.

### Naming rules

- Names are lowercase kebab-case (`my-package`, not `MyPackage` or `my_package`).
- A name must not impersonate an official project. Do not use names that
  suggest ZepaLang-Dev maintains your package when it does not.
- A name must not already be taken by another entry in the index.
- Prefer a name that matches your repository name.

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
  "generated": "Hand-maintained in V1. ...",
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
