// Embed mode (?embed=1): a minimal Playground for <iframe> embedding in
// docs, lessons and blog posts. Pure parsing/hiding logic lives here so it
// is unit-testable without a DOM; studio.js and the inline bootstrap in
// index.html apply it (the bootstrap adds the `embed` class to <html>
// before first paint, so embedded pages never flash the full chrome).
//
// What embed mode hides: the top navigation links, the VS Code card, the
// package registry section and the footer. What stays: the brand, the
// EN/MM language toggle, the engine notice (the WASM/subset honesty label
// must never be hidden), the toolbar (examples, Run, copy, download), the
// editor, the output pane and the supports/limits details.
//
// Embed composes with the share hash: ?embed=1#code=... loads the shared
// code exactly like the normal page, and the Copy link button keeps the
// query string, so a link copied from an embed stays an embed link.
// ?lang=en|mm pins the starting language for embedders (the toggle still
// works); it is honoured on the normal page too.

export const EMBED_HIDDEN_SELECTORS = [
  ".top-links",
  ".vscode-card",
  ".registry",
  ".footer",
];

// Accepts a query string ("?embed=1&lang=mm", with or without "?"), a
// URLSearchParams, or null/undefined. Returns { embed, lang } where lang
// is "en", "mm" or null (no valid pin). Only embed=1 / embed=true (any
// case) turn embed mode on; anything else is the normal page.
export function parseEmbedOptions(search) {
  let params;
  if (search instanceof URLSearchParams) {
    params = search;
  } else if (typeof search === "string") {
    params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  } else {
    params = new URLSearchParams();
  }
  const embedValue = (params.get("embed") ?? "").trim().toLowerCase();
  const langValue = (params.get("lang") ?? "").trim().toLowerCase();
  return {
    embed: embedValue === "1" || embedValue === "true",
    lang: langValue === "en" || langValue === "mm" ? langValue : null,
  };
}

export function isEmbedMode(search) {
  return parseEmbedOptions(search).embed;
}

// The registry section is hidden in embed mode, so its index file is not
// fetched at all — one less request inside someone else's page.
export function shouldLoadRegistry(search) {
  return !isEmbedMode(search);
}
