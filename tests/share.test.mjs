import { test } from "node:test";
import assert from "node:assert/strict";
import {
  encodeSource,
  decodeSource,
  buildShareUrl,
  parseShareHash,
  MAX_SHARED_CHARS,
} from "../assets/share.mjs";
import { EXAMPLES } from "../assets/zepa-eval.mjs";

test("share encode/decode round-trips plain Zepa source", () => {
  const source = 'let name = "Zepa"\nsay "Hello, " + name';
  assert.equal(decodeSource(encodeSource(source)), source);
});

test("share encode/decode round-trips Myanmar text and emoji-free unicode", () => {
  const source = 'say "မင်္ဂလာပါ"\n# မြန်မာမှတ်ချက်\nsay "ကျေးဇူးတင်ပါတယ်"';
  assert.equal(decodeSource(encodeSource(source)), source);
});

test("share encoding is URL-hash safe (base64url, no padding)", () => {
  const encoded = encodeSource("say 1 + 2 # comment with + / = ? & chars");
  assert.match(encoded, /^[A-Za-z0-9_-]+$/);
});

test("every bundled example survives a share round-trip", () => {
  for (const example of EXAMPLES) {
    assert.equal(
      decodeSource(encodeSource(example.source)),
      example.source,
      `example ${example.id}`,
    );
  }
});

test("buildShareUrl replaces an old hash and keeps the query string", () => {
  const url = buildShareUrl(
    "https://zepalang-dev.github.io/zepa-studio/?embed=1#code=old",
    "say 1",
  );
  assert.ok(url.startsWith("https://zepalang-dev.github.io/zepa-studio/?embed=1#code="));
  assert.deepEqual(parseShareHash(new URL(url).hash), { source: "say 1" });
});

test("parseShareHash returns null for non-share hashes", () => {
  assert.equal(parseShareHash(""), null);
  assert.equal(parseShareHash("#registry"), null);
  assert.equal(parseShareHash(undefined), null);
});

test("parseShareHash throws on malformed or oversized share hashes", () => {
  assert.throws(() => parseShareHash("#code=!!!not-base64!!!"));
  const big = "x".repeat(MAX_SHARED_CHARS + 1);
  assert.throws(() => parseShareHash(`#code=${encodeSource(big)}`), /too large/);
});

test("empty source round-trips", () => {
  assert.equal(decodeSource(encodeSource("")), "");
  assert.deepEqual(parseShareHash("#code="), { source: "" });
});

import { checkZepa } from "../assets/zepa-eval.mjs";

test("checkZepa accepts valid subset code without executing it", () => {
  assert.deepEqual(checkZepa('say "hello"'), { error: null });
  // Would print / loop forever if executed; parse-only must return fast.
  assert.deepEqual(checkZepa("while true:\n    say 1"), { error: null });
});

test("checkZepa reports the first syntax error with its line", () => {
  const { error } = checkZepa("let x = 1\nlet = 2");
  assert.ok(error);
  assert.equal(error.line, 2);
});

test("checkZepa flags out-of-subset syntax (preview check, not a verdict)", () => {
  const { error } = checkZepa("class Foo:\n    let x = 1");
  assert.ok(error);
});
