// Zepa Studio registry browse — pure logic only (no DOM, no fetch).
//
// The Studio index (registry/index.json) is a hand-maintained browse
// mirror: the live package registry is served from zepa-packages
// (https://zepalang-dev.github.io/zepa-packages/index.json) and its
// library packages install with `zepa add <name>` in the Zepa CLI.
// Entries carry name / description / kind / official / repository, plus
// version + zepa requirement for those registry packages only (verified
// from the live index). Anything else in an entry (downloads, stars, ...)
// is stripped here so the UI can never display a number nobody verified.
// Malformed entries are dropped and counted, never repaired into
// something plausible.

export const PACKAGE_KINDS = ["starter", "samples", "collection", "library", "tool"];

// Same rules as registry/schema.json.
const NAME_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const REPOSITORY_PATTERN = /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const VERSION_PATTERN = /^\d+\.\d+\.\d+$/;
const ZEPA_REQUIREMENT_PATTERN = /^(>=|>|=|\^|~)?\d+\.\d+\.\d+$/;

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

// One raw entry -> a normalized package, or null when the entry does not
// meet the schema's required-field rules. `official` is only ever true for
// the boolean true; anything else (including the string "true") is false,
// so a malformed entry can never claim to be official.
export function normalizePackage(entry) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  const name = cleanText(entry.name);
  const description = cleanText(entry.description);
  const kind = cleanText(entry.kind);
  const repository = cleanText(entry.repository);
  if (name.length < 2 || name.length > 64 || !NAME_PATTERN.test(name)) return null;
  if (description.length < 10 || description.length > 200) return null;
  if (!PACKAGE_KINDS.includes(kind)) return null;
  // The pattern alone would allow a ".git" suffix (dots are legal in repo
  // names); the schema forbids it, so reject it explicitly.
  if (!REPOSITORY_PATTERN.test(repository) || repository.endsWith(".git")) return null;
  const pkg = {
    name,
    description,
    kind,
    official: entry.official === true,
    repository,
  };
  // version + zepa requirement travel as a pair and mark a package in the
  // live registry, installable with `zepa add <name>`. A lone or malformed
  // value is stripped (the entry stays browsable) so a starter/SDK/tool
  // entry can never gain a version or install hint it does not have.
  const version = cleanText(entry.version);
  const zepa = cleanText(entry.zepa);
  if (VERSION_PATTERN.test(version) && ZEPA_REQUIREMENT_PATTERN.test(zepa)) {
    pkg.version = version;
    pkg.zepa = zepa;
  }
  return pkg;
}

// Parsed registry/index.json -> { packages, invalidCount }.
// Throws when the top-level shape is not a registry index at all, so the
// caller can show its error state instead of an empty list. Entry order
// from the index is preserved (it is hand-maintained); duplicate names
// keep the first entry and count the rest as invalid.
export function parseRegistryIndex(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new TypeError("Registry index is not an object.");
  }
  if (!Array.isArray(data.packages)) {
    throw new TypeError("Registry index has no packages array.");
  }
  const packages = [];
  const seen = new Set();
  let invalidCount = 0;
  for (const entry of data.packages) {
    const pkg = normalizePackage(entry);
    if (!pkg || seen.has(pkg.name)) {
      invalidCount += 1;
      continue;
    }
    seen.add(pkg.name);
    packages.push(pkg);
  }
  return { packages, invalidCount };
}

// Kinds actually present, in schema enum order — the filter UI offers only
// these, so it never shows a kind with zero packages behind it.
export function listKinds(packages) {
  const present = new Set(packages.map((pkg) => pkg.kind));
  return PACKAGE_KINDS.filter((kind) => present.has(kind));
}

// Search + kind filter. Query matches name, description and kind,
// case-insensitively; every whitespace-separated word must match somewhere
// (AND), so "zepa starter" narrows instead of widening. kind "all" (or
// empty) means no kind filter; an unknown kind matches nothing.
export function filterPackages(packages, { query = "", kind = "all" } = {}) {
  const words = cleanText(query).toLowerCase().split(/\s+/).filter(Boolean);
  return packages.filter((pkg) => {
    if (kind && kind !== "all" && pkg.kind !== kind) return false;
    if (words.length === 0) return true;
    const haystack = `${pkg.name} ${pkg.description} ${pkg.kind}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

// Render-data for one card: exactly the fields the card may show, plus the
// short owner/repo label derived from the repository URL. version, zepa
// and installCommand are non-null only for live-registry packages (the
// version + zepa pair from normalizePackage); starter, samples, SDK and
// tool entries get nulls and therefore no version or install hint. No
// other entry field can leak through, even if the index gains one later.
export function cardData(pkg) {
  const normalized = normalizePackage(pkg);
  const installable = normalized !== null && normalized.version !== undefined;
  return {
    name: pkg.name,
    description: pkg.description,
    kind: pkg.kind,
    official: pkg.official === true,
    repository: pkg.repository,
    repoLabel: pkg.repository.replace("https://github.com/", ""),
    version: installable ? normalized.version : null,
    zepa: installable ? normalized.zepa : null,
    installCommand: installable ? `zepa add ${normalized.name}` : null,
  };
}
