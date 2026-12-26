// Share links for Zepa Studio: code travels in the URL hash
// (#code=<base64url of UTF-8 source>), no backend, no account.
// Extracted from studio.js (2026-12-26 competitor-audit fix round) so the
// encode/decode path is unit-tested — it was previously inline and untested.
// The wire format is UNCHANGED: links copied before this extraction still
// load, and links copied after it load on the old page.

export const MAX_SHARED_CHARS = 200000;
export const SHARE_HASH_PREFIX = "#code=";

export function encodeSource(source) {
  const bytes = new TextEncoder().encode(source);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeSource(encoded) {
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

// Build the share URL for `source` from the current page URL. Any existing
// hash is replaced; the query string is kept, so a link copied from an
// embed (?embed=1) stays an embed link.
export function buildShareUrl(currentUrl, source) {
  const base = String(currentUrl).split("#")[0];
  return `${base}${SHARE_HASH_PREFIX}${encodeSource(source)}`;
}

// Parse a location.hash value. Returns { source } on success, null when the
// hash is not a share hash, and throws on a malformed/oversized share hash
// (caller falls back to the Hello example with a "bad link" status).
export function parseShareHash(hash) {
  if (typeof hash !== "string" || !hash.startsWith(SHARE_HASH_PREFIX)) {
    return null;
  }
  const source = decodeSource(hash.slice(SHARE_HASH_PREFIX.length));
  if (source.length > MAX_SHARED_CHARS) {
    throw new Error("shared code too large");
  }
  return { source };
}
