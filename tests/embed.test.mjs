// Embed mode (?embed=1): query parsing, the exact set of hidden regions,
// and static pins that the CSS / bootstrap / studio.js wiring matches the
// logic in assets/embed.mjs (editor, Run and output must never be hidden,
// and the engine honesty notice must stay visible in embeds).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  EMBED_HIDDEN_SELECTORS,
  parseEmbedOptions,
  isEmbedMode,
  shouldLoadRegistry,
} from "../assets/embed.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("embed=1 and embed=true (any case) turn embed mode on", () => {
  for (const search of ["?embed=1", "embed=1", "?embed=true", "?embed=TRUE", "?embed= 1 ", "?lang=mm&embed=1"]) {
    assert.equal(isEmbedMode(search), true, search);
  }
  assert.equal(isEmbedMode(new URLSearchParams("embed=1")), true);
});

test("absent, off or garbage embed values keep the normal page", () => {
  for (const search of ["", "?", "?embed=0", "?embed=false", "?embed=yes", "?embed=", "?lang=mm", null, undefined]) {
    assert.equal(isEmbedMode(search), false, String(search));
  }
});

test("lang pin accepts only en/mm", () => {
  assert.deepEqual(parseEmbedOptions("?embed=1&lang=mm"), { embed: true, lang: "mm" });
  assert.deepEqual(parseEmbedOptions("?lang=EN"), { embed: false, lang: "en" });
  assert.deepEqual(parseEmbedOptions("?embed=1&lang=my"), { embed: true, lang: null });
  assert.deepEqual(parseEmbedOptions(""), { embed: false, lang: null });
});

test("hidden set is exactly nav, VS Code card, registry and footer", () => {
  assert.deepEqual(EMBED_HIDDEN_SELECTORS, [
    ".top-links",
    ".vscode-card",
    ".registry",
    ".footer",
  ]);
});

test("registry index is not fetched in embed mode", () => {
  assert.equal(shouldLoadRegistry("?embed=1"), false);
  assert.equal(shouldLoadRegistry(""), true);
  assert.equal(shouldLoadRegistry("?embed=0"), true);
});

test("CSS hides each embed selector and nothing essential", () => {
  const css = read("../assets/studio.css");
  for (const selector of EMBED_HIDDEN_SELECTORS) {
    assert.ok(css.includes(`html.embed ${selector}`), `missing html.embed ${selector}`);
  }
  const embedBlock = css.slice(css.indexOf("/* Embed mode"), css.indexOf("/* Phone"));
  // Only the display:none rule hides things; sizing tweaks for the editor
  // and output panes are fine. Essentials must not be in a hiding rule.
  const hidingRules = embedBlock.match(/[^{}]*\{[^{}]*display:\s*none[^{}]*\}/g) ?? [];
  assert.ok(hidingRules.length > 0, "embed block must hide the chrome");
  for (const essential of ["#editor", "#runBtn", ".output", ".notice", ".lang-toggle", ".toolbar", ".panes"]) {
    for (const rule of hidingRules) {
      assert.ok(!rule.includes(essential), `${essential} must stay visible in embed mode`);
    }
  }
});

test("index.html bootstrap adds the embed class before the module script", () => {
  const html = read("../index.html");
  assert.ok(html.includes('document.documentElement.classList.add("embed")'));
  assert.ok(
    html.indexOf('classList.add("embed")') < html.indexOf('src="assets/studio.js"'),
    "bootstrap must run before studio.js",
  );
  // The regions the CSS hides must exist in the page.
  for (const marker of ['class="top-links"', 'class="vscode-card"', 'class="registry"', 'class="footer"']) {
    assert.ok(html.includes(marker), `index.html missing ${marker}`);
  }
});

test("studio.js wires embed options, lang pin and registry skip", () => {
  const js = read("../assets/studio.js");
  assert.ok(js.includes('from "./embed.mjs"'));
  assert.ok(js.includes("parseEmbedOptions(window.location.search)"));
  assert.ok(js.includes("shouldLoadRegistry(window.location.search)"));
  // Copy link keeps the query string, so ?embed=1 survives sharing, and
  // the #code= share hash is appended after it. The URL building lives in
  // share.mjs (buildShareUrl, unit-tested in share.test.mjs); studio.js
  // must wire the Copy link button through it.
  assert.ok(js.includes('from "./share.mjs"'));
  assert.ok(js.includes("buildShareUrl(window.location.href, editor.value)"));
});
