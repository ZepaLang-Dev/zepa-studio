// Registry browse logic: parsing the browse-mirror index, dropping
// malformed entries, search/kind filtering, and the exact fields a card
// may show. The index must never surface invented downloads/stars, and a
// version + install hint may appear only for live-registry packages
// (version + zepa requirement pair), so several tests pin that extra or
// lone fields are stripped, not displayed.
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
const REGISTRY_PKG = {
  name: "csv",
  description: "RFC 4180 CSV parse/write, header maps, quoted cells. Text in, rows out.",
  kind: "library",
  official: true,
  repository: "https://github.com/ZepaLang-Dev/zepa-packages",
  version: "0.1.0",
  zepa: ">=2.13.0",
};
const ALL = [STARTER, SAMPLES, COLLECTION, LIBRARY];

test("the real registry/index.json parses to exactly the 88 official entries", () => {
  const data = JSON.parse(
    readFileSync(new URL("../registry/index.json", import.meta.url), "utf8"),
  );
  const { packages, invalidCount } = parseRegistryIndex(data);
  assert.equal(invalidCount, 0);
  assert.equal(packages.length, 88);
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
      ["ai", "library", true],
      ["android", "library", true],
      ["auth", "library", true],
      ["ble", "library", true],
      ["cache", "library", true],
      ["cli", "library", true],
      ["collections", "library", true],
      ["color", "library", true],
      ["cookies", "library", true],
      ["cors", "library", true],
      ["cron", "library", true],
      ["csv", "library", true],
      ["dataset", "library", true],
      ["datetime", "library", true],
      ["diff", "library", true],
      ["encoding", "library", true],
      ["env", "library", true],
      ["faker", "library", true],
      ["geo", "library", true],
      ["geojson", "library", true],
      ["glob", "library", true],
      ["headers", "library", true],
      ["html", "library", true],
      ["http", "library", true],
      ["i18n", "library", true],
      ["ini", "library", true],
      ["ios", "library", true],
      ["iot", "library", true],
      ["json", "library", true],
      ["jwt", "library", true],
      ["log", "library", true],
      ["markdown", "library", true],
      ["math", "library", true],
      ["mime", "library", true],
      ["ml", "library", true],
      ["modbus", "library", true],
      ["money", "library", true],
      ["mongodb", "library", true],
      ["mqtt", "library", true],
      ["mysql", "library", true],
      ["nlp", "library", true],
      ["nmea", "library", true],
      ["oauth", "library", true],
      ["openapi", "library", true],
      ["orm", "library", true],
      ["ota", "library", true],
      ["pagination", "library", true],
      ["password", "library", true],
      ["path", "library", true],
      ["phone", "library", true],
      ["postgres", "library", true],
      ["prompt", "library", true],
      ["push", "library", true],
      ["qr", "library", true],
      ["queue", "library", true],
      ["rag", "library", true],
      ["redis", "library", true],
      ["rest", "library", true],
      ["retry", "library", true],
      ["router", "library", true],
      ["rss", "library", true],
      ["s3", "library", true],
      ["semver", "library", true],
      ["seo", "library", true],
      ["slug", "library", true],
      ["sqlite", "library", true],
      ["stats", "library", true],
      ["template", "library", true],
      ["terminal", "library", true],
      ["test", "library", true],
      ["text", "library", true],
      ["toml", "library", true],
      ["units", "library", true],
      ["url", "library", true],
      ["validate", "library", true],
      ["web", "library", true],
      ["webhook", "library", true],
      ["xml", "library", true],
      ["yaml", "library", true],
    ],
  );
  // The first 9 (starter/samples/collection/tools/SDKs) carry no version
  // data; the 79 live-registry packages carry exactly the version + Zepa
  // requirement mirrored from zepa-packages (web 0.2.0, the other 78 at
  // 0.1.0), and nothing else may ride along into the UI (no invented
  // popularity data).
  for (const pkg of packages.slice(0, 9)) {
    assert.deepEqual(Object.keys(pkg).sort(), [
      "description",
      "kind",
      "name",
      "official",
      "repository",
    ]);
    assert.equal(cardData(pkg).installCommand, null, pkg.name);
    assert.equal(cardData(pkg).version, null, pkg.name);
  }
  assert.deepEqual(
    packages.slice(9).map((p) => [p.name, p.version, p.zepa, p.repository]),
    [
      ["ai", "0.1.0", ">=2.13.0"],
      ["android", "0.1.0", ">=2.13.0"],
      ["auth", "0.1.0", ">=2.13.0"],
      ["ble", "0.1.0", ">=2.13.0"],
      ["cache", "0.1.0", ">=2.13.0"],
      ["cli", "0.1.0", ">=2.13.0"],
      ["collections", "0.1.0", ">=2.13.0"],
      ["color", "0.1.0", ">=2.13.0"],
      ["cookies", "0.1.0", ">=2.13.0"],
      ["cors", "0.1.0", ">=2.13.0"],
      ["cron", "0.1.0", ">=2.13.0"],
      ["csv", "0.1.0", ">=2.13.0"],
      ["dataset", "0.1.0", ">=2.13.0"],
      ["datetime", "0.1.0", ">=2.13.0"],
      ["diff", "0.1.0", ">=2.13.0"],
      ["encoding", "0.1.0", ">=2.13.0"],
      ["env", "0.1.0", ">=2.13.0"],
      ["faker", "0.1.0", ">=2.13.0"],
      ["geo", "0.1.0", ">=2.13.0"],
      ["geojson", "0.1.0", ">=2.13.0"],
      ["glob", "0.1.0", ">=2.13.0"],
      ["headers", "0.1.0", ">=2.13.0"],
      ["html", "0.1.0", ">=2.13.0"],
      ["http", "0.1.0", ">=2.13.0"],
      ["i18n", "0.1.0", ">=2.13.0"],
      ["ini", "0.1.0", ">=2.13.0"],
      ["ios", "0.1.0", ">=2.13.0"],
      ["iot", "0.1.0", ">=2.13.0"],
      ["json", "0.1.0", ">=2.12.0"],
      ["jwt", "0.1.0", ">=2.13.0"],
      ["log", "0.1.0", ">=2.12.0"],
      ["markdown", "0.1.0", ">=2.13.0"],
      ["math", "0.1.0", ">=2.13.0"],
      ["mime", "0.1.0", ">=2.13.0"],
      ["ml", "0.1.0", ">=2.13.0"],
      ["modbus", "0.1.0", ">=2.13.0"],
      ["money", "0.1.0", ">=2.13.0"],
      ["mongodb", "0.1.0", ">=2.13.0"],
      ["mqtt", "0.1.0", ">=2.13.0"],
      ["mysql", "0.1.0", ">=2.13.0"],
      ["nlp", "0.1.0", ">=2.13.0"],
      ["nmea", "0.1.0", ">=2.13.0"],
      ["oauth", "0.1.0", ">=2.13.0"],
      ["openapi", "0.1.0", ">=2.13.0"],
      ["orm", "0.1.0", ">=2.13.0"],
      ["ota", "0.1.0", ">=2.13.0"],
      ["pagination", "0.1.0", ">=2.13.0"],
      ["password", "0.1.0", ">=2.13.0"],
      ["path", "0.1.0", ">=2.13.0"],
      ["phone", "0.1.0", ">=2.13.0"],
      ["postgres", "0.1.0", ">=2.13.0"],
      ["prompt", "0.1.0", ">=2.13.0"],
      ["push", "0.1.0", ">=2.13.0"],
      ["qr", "0.1.0", ">=2.13.0"],
      ["queue", "0.1.0", ">=2.13.0"],
      ["rag", "0.1.0", ">=2.13.0"],
      ["redis", "0.1.0", ">=2.13.0"],
      ["rest", "0.1.0", ">=2.13.0"],
      ["retry", "0.1.0", ">=2.13.0"],
      ["router", "0.1.0", ">=2.13.0"],
      ["rss", "0.1.0", ">=2.13.0"],
      ["s3", "0.1.0", ">=2.13.0"],
      ["semver", "0.1.0", ">=2.13.0"],
      ["seo", "0.1.0", ">=2.13.0"],
      ["slug", "0.1.0", ">=2.13.0"],
      ["sqlite", "0.1.0", ">=2.13.0"],
      ["stats", "0.1.0", ">=2.13.0"],
      ["template", "0.1.0", ">=2.13.0"],
      ["terminal", "0.1.0", ">=2.13.0"],
      ["test", "0.1.0", ">=2.12.0"],
      ["text", "0.1.0", ">=2.13.0"],
      ["toml", "0.1.0", ">=2.13.0"],
      ["units", "0.1.0", ">=2.13.0"],
      ["url", "0.1.0", ">=2.13.0"],
      ["validate", "0.1.0", ">=2.13.0"],
      ["web", "0.2.0", ">=2.13.0"],
      ["webhook", "0.1.0", ">=2.13.0"],
      ["xml", "0.1.0", ">=2.13.0"],
      ["yaml", "0.1.0", ">=2.13.0"],
    ].map(([name, version, zepa]) => [
      name,
      version,
      zepa,
      "https://github.com/ZepaLang-Dev/zepa-packages",
    ]),
  );
  for (const pkg of packages.slice(9)) {
    assert.deepEqual(Object.keys(pkg).sort(), [
      "description",
      "kind",
      "name",
      "official",
      "repository",
      "version",
      "zepa",
    ]);
    assert.equal(cardData(pkg).installCommand, `zepa add ${pkg.name}`);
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

test("extra fields (downloads, stars) are stripped, never carried", () => {
  const pkg = normalizePackage({
    ...STARTER,
    downloads: 123456,
    stars: 999,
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

test("version + zepa pair is kept only together and only when well-formed", () => {
  const kept = normalizePackage({ ...REGISTRY_PKG, downloads: 5, stars: 5 });
  assert.equal(kept.version, "0.1.0");
  assert.equal(kept.zepa, ">=2.13.0");
  assert.deepEqual(Object.keys(kept).sort(), [
    "description",
    "kind",
    "name",
    "official",
    "repository",
    "version",
    "zepa",
  ]);
  // A lone or malformed value must not give a non-registry entry (starter,
  // SDK, tool) a version or an install hint.
  const stripped = [
    { ...STARTER, version: "9.9.9" },
    { ...STARTER, zepa: ">=2.13.0" },
    { ...REGISTRY_PKG, version: "latest" },
    { ...REGISTRY_PKG, version: "0.1" },
    { ...REGISTRY_PKG, zepa: "any" },
    { ...REGISTRY_PKG, zepa: ">=2.13" },
    { ...REGISTRY_PKG, version: 1, zepa: null },
  ];
  for (const entry of stripped) {
    const pkg = normalizePackage(entry);
    assert.notEqual(pkg, null, JSON.stringify(entry));
    assert.equal(pkg.version, undefined, JSON.stringify(entry));
    assert.equal(pkg.zepa, undefined, JSON.stringify(entry));
    assert.equal(cardData(entry).installCommand, null, JSON.stringify(entry));
    assert.equal(cardData(entry).version, null, JSON.stringify(entry));
  }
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
    version: null,
    zepa: null,
    installCommand: null,
  });
  const card = cardData({ ...LIBRARY, downloads: 5, stars: 5, version: "1.0.0" });
  assert.deepEqual(Object.keys(card).sort(), [
    "description",
    "installCommand",
    "kind",
    "name",
    "official",
    "repoLabel",
    "repository",
    "version",
    "zepa",
  ]);
  assert.equal(card.official, false);
  assert.equal(card.installCommand, null);
});

test("cardData gives registry packages version, requirement and install hint", () => {
  assert.deepEqual(cardData(REGISTRY_PKG), {
    name: "csv",
    description: REGISTRY_PKG.description,
    kind: "library",
    official: true,
    repository: "https://github.com/ZepaLang-Dev/zepa-packages",
    repoLabel: "ZepaLang-Dev/zepa-packages",
    version: "0.1.0",
    zepa: ">=2.13.0",
    installCommand: "zepa add csv",
  });
});
