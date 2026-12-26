// Registry browse logic: parsing the static index, dropping malformed
// entries, search/kind filtering, and the exact fields a card may show.
// The index must never surface invented downloads/versions/stars, so
// several tests pin that extra fields are stripped, not displayed.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  PACKAGE_KINDS,
  normalizePackage,
  parseRegistryIndex,
  listKinds,
  filterPackages,
  cardData,
} from "../assets/registry.mjs";

const STARTER = {
  name: "zepa-starter",
  description: "Official starter project for the Zepa programming language (.zp).",
  kind: "starter",
  official: true,
  repository: "https://github.com/ZepaLang-Dev/zepa-starter",
};
const SAMPLES = {
  name: "zepa-samples",
  description: "Official sample programs for the Zepa programming language (.zp).",
  kind: "samples",
  official: true,
  repository: "https://github.com/ZepaLang-Dev/zepa-samples",
};
const COLLECTION = {
  name: "zepa-packages",
  description: "Official package collection repository for the Zepa programming language (.zp).",
  kind: "collection",
  official: true,
  repository: "https://github.com/ZepaLang-Dev/zepa-packages",
};
const LIBRARY = {
  name: "mm-text",
  description: "Myanmar text helpers for .zp programs.",
  kind: "library",
  official: false,
  repository: "https://github.com/example/mm-text",
};
const ALL = [STARTER, SAMPLES, COLLECTION, LIBRARY];

test("the real registry/index.json parses to exactly the 9 official packages", () => {
  const data = JSON.parse(
    readFileSync(new URL("../registry/index.json", import.meta.url), "utf8"),
  );
  const { packages, invalidCount } = parseRegistryIndex(data);
  assert.equal(invalidCount, 0);
  assert.deepEqual(
    packages.map((p) => [p.name, p.kind, p.official]),
    [
      ["zepa-starter", "starter", true],
      ["zepa-samples", "samples", true],
      ["zepa-packages", "collection", true],
      ["zepa-grammar", "tool", true],
      ["zepa-sdk-go", "library", true],
      ["zepa-sdk-js", "library", true],
      ["zepa-sdk-python", "library", true],
      ["zepa-sdk-rust", "library", true],
      ["zepa-vscode-extension", "tool", true],
    ],
  );
  // No invented popularity/version data may ride along into the UI.
  for (const pkg of packages) {
    assert.deepEqual(Object.keys(pkg).sort(), [
      "description",
      "kind",
      "name",
      "official",
      "repository",
    ]);
  }
});

test("parseRegistryIndex preserves index order and counts invalid entries", () => {
  const { packages, invalidCount } = parseRegistryIndex({
    schemaVersion: 1,
    packages: [COLLECTION, { name: "broken" }, STARTER, null, "nope", SAMPLES],
  });
  assert.deepEqual(
    packages.map((p) => p.name),
    ["zepa-packages", "zepa-starter", "zepa-samples"],
  );
  assert.equal(invalidCount, 3);
});

test("parseRegistryIndex throws on a non-index shape instead of faking empty", () => {
  for (const bad of [null, undefined, [], "x", 42, {}, { packages: {} }, { packages: "x" }]) {
    assert.throws(() => parseRegistryIndex(bad), TypeError, JSON.stringify(bad));
  }
  assert.deepEqual(parseRegistryIndex({ packages: [] }), { packages: [], invalidCount: 0 });
});

test("duplicate names keep the first entry and count the rest invalid", () => {
  const { packages, invalidCount } = parseRegistryIndex({
    packages: [STARTER, { ...STARTER, description: "A second entry with the same name." }],
  });
  assert.equal(packages.length, 1);
  assert.equal(packages[0].description, STARTER.description);
  assert.equal(invalidCount, 1);
});

test("normalizePackage drops entries that break the schema rules", () => {
  const bad = [
    null,
    [],
    { ...STARTER, name: "Zepa Starter" },
    { ...STARTER, name: "a" },
    { ...STARTER, name: "-leading-hyphen" },
    { ...STARTER, description: "short" },
    { ...STARTER, description: "x".repeat(201) },
    { ...STARTER, description: 42 },
    { ...STARTER, kind: "framework" },
    { ...STARTER, kind: "" },
    { ...STARTER, repository: "http://github.com/ZepaLang-Dev/zepa-starter" },
    { ...STARTER, repository: "https://github.com/ZepaLang-Dev/zepa-starter.git" },
    { ...STARTER, repository: "https://github.com/ZepaLang-Dev/zepa-starter/" },
    { ...STARTER, repository: "https://example.com/ZepaLang-Dev/zepa-starter" },
    { ...STARTER, repository: "javascript:alert(1)" },
    { name: "only-name" },
  ];
  for (const entry of bad) {
    assert.equal(normalizePackage(entry), null, JSON.stringify(entry));
  }
});

test("normalizePackage trims text and only boolean true counts as official", () => {
  const pkg = normalizePackage({
    ...LIBRARY,
    name: "  mm-text  ",
    official: "true",
  });
  assert.equal(pkg.name, "mm-text");
  assert.equal(pkg.official, false);
  assert.equal(normalizePackage({ ...LIBRARY, official: 1 }).official, false);
  assert.equal(normalizePackage(STARTER).official, true);
});

test("extra fields (downloads, stars, version) are stripped, never carried", () => {
  const pkg = normalizePackage({
    ...STARTER,
    downloads: 123456,
    stars: 999,
    version: "9.9.9",
    homepage: "https://example.com",
  });
  assert.deepEqual(Object.keys(pkg).sort(), [
    "description",
    "kind",
    "name",
    "official",
    "repository",
  ]);
});

test("listKinds returns only present kinds, in schema enum order", () => {
  assert.deepEqual(listKinds(ALL), ["starter", "samples", "collection", "library"]);
  assert.deepEqual(listKinds([LIBRARY, STARTER]), ["starter", "library"]);
  assert.deepEqual(listKinds([]), []);
  for (const kind of listKinds(ALL)) assert.ok(PACKAGE_KINDS.includes(kind));
});

test("filterPackages with no query and kind all returns everything", () => {
  assert.equal(filterPackages(ALL).length, 4);
  assert.equal(filterPackages(ALL, { query: "   ", kind: "all" }).length, 4);
  assert.equal(filterPackages(ALL, { query: "", kind: "" }).length, 4);
});

test("search matches name, description and kind, case-insensitively", () => {
  const names = (opts) => filterPackages(ALL, opts).map((p) => p.name);
  assert.deepEqual(names({ query: "STARTER" }), ["zepa-starter"]);
  assert.deepEqual(names({ query: "sample programs" }), ["zepa-samples"]);
  assert.deepEqual(names({ query: "myanmar" }), ["mm-text"]);
  assert.deepEqual(names({ query: "collection" }), ["zepa-packages"]);
  assert.deepEqual(names({ query: "zepa" }), ["zepa-starter", "zepa-samples", "zepa-packages"]);
});

test("multi-word search is AND across fields, not OR", () => {
  const names = (opts) => filterPackages(ALL, opts).map((p) => p.name);
  assert.deepEqual(names({ query: "zepa starter" }), ["zepa-starter"]);
  assert.deepEqual(names({ query: "zepa myanmar" }), []);
  assert.deepEqual(names({ query: "no-such-thing" }), []);
});

test("kind filter narrows, combines with search, unknown kind matches nothing", () => {
  const names = (opts) => filterPackages(ALL, opts).map((p) => p.name);
  assert.deepEqual(names({ kind: "library" }), ["mm-text"]);
  assert.deepEqual(names({ kind: "starter", query: "official" }), ["zepa-starter"]);
  assert.deepEqual(names({ kind: "starter", query: "myanmar" }), []);
  assert.deepEqual(names({ kind: "tool" }), []);
  assert.deepEqual(names({ kind: "bogus" }), []);
});

test("cardData exposes exactly the card fields plus the owner/repo label", () => {
  assert.deepEqual(cardData(STARTER), {
    name: "zepa-starter",
    description: STARTER.description,
    kind: "starter",
    official: true,
    repository: "https://github.com/ZepaLang-Dev/zepa-starter",
    repoLabel: "ZepaLang-Dev/zepa-starter",
  });
  const card = cardData({ ...LIBRARY, downloads: 5, stars: 5, version: "1.0.0" });
  assert.deepEqual(Object.keys(card).sort(), [
    "description",
    "kind",
    "name",
    "official",
    "repoLabel",
    "repository",
  ]);
  assert.equal(card.official, false);
});
