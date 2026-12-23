// Zepa Studio UI. Static, no build step: this module imports the subset
// evaluator next to it. The evaluator is a preview of a subset of Zepa,
// NOT the Zepa compiler (see the notice on the page and zepa-eval.mjs).
import { runZepa, EXAMPLES } from "./zepa-eval.mjs";

const STRINGS = {
  en: {
    skipToEditor: "Skip to the code editor",
    tagline: "Write and run Zepa in your browser",
    notice:
      "Subset preview — not the Zepa compiler. This page runs a small subset of Zepa in your browser; unsupported syntax shows an error instead of running. Always check important code with the real Zepa compiler.",
    examples: "Examples",
    run: "Run",
    copyCode: "Copy code",
    copyLink: "Copy link",
    download: "Download .zp",
    code: "Code",
    editorHint: "Ctrl+Enter to run",
    output: "Output",
    clear: "Clear",
    supportsSummary: "What this preview supports — and its limits",
    supportsIntro:
      "Supported here: let, say, fn with return, if / else, for, while, break, continue, lists, maps, indexing, + - * / %, comparisons, and / or / not, and the builtins len, append, join, json, type, assert, contains and keys.",
    limitCompiler:
      "This is a browser preview of a subset, not the Zepa compiler and not a WASM build. Code that runs here should still be checked with the real compiler.",
    limitSyntax:
      "class, import, try, elif and other syntax outside the subset stop with a line-numbered error. Nothing is faked.",
    limitTypes:
      "Type annotations such as list<number> are read but not checked in this preview.",
    limitCaps:
      "Safety caps: 100,000 loop iterations, 500 nested function calls and 10,000 output lines.",
    footerNote: "Zepa Studio — a subset-preview playground for the Zepa language (.zp).",
    // Dynamic strings
    ready: "Ready. Press Run.",
    outputHere: "Output will appear here.",
    noOutput: "(no output)",
    finished: (n) => `Finished · ${n} line${n === 1 ? "" : "s"} of output`,
    errorLine: (n) => `Error (line ${n})`,
    copiedCode: "Code copied.",
    copiedLink: "Share link copied.",
    copyFailed: "Copy failed — select the code and copy it manually.",
    copyLinkFailed: "Copy failed — the share link is in the address bar; copy it from there.",
    sharedLoaded: "Loaded code from the share link. Press Run.",
    badLink: "That share link could not be read, so the Hello example was loaded instead.",
    custom: "Custom code",
    editorAria: "Zepa code editor",
    outputAria: "Program output",
    langAria: "Language",
  },
  mm: {
    skipToEditor: "ကုဒ် ရေးရန်နေရာသို့ သွားပါ",
    tagline: "Browser ထဲတွင် Zepa ကုဒ် ရေးပြီး လည်ပတ်ကြည့်ပါ",
    notice:
      "အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုသာ ဖြစ်ပြီး Zepa compiler မဟုတ်ပါ။ ဒီစာမျက်နှာသည် browser ထဲတွင် Zepa ၏ အစိတ်အပိုင်းအနည်းငယ်ကိုသာ လည်ပတ်စေပြီး မထောက်ပံ့သော syntax များအတွက် အမှားပြပါမည်။ အရေးကြီးသော ကုဒ်များကို Zepa compiler အစစ်ဖြင့် စစ်ဆေးပါ။",
    examples: "ဥပမာများ",
    run: "Run လုပ်ပါ",
    copyCode: "ကုဒ်ကူးပါ",
    copyLink: "လင့်ခ်ကူးပါ",
    download: ".zp ဒေါင်းလုဒ်",
    code: "ကုဒ်",
    editorHint: "Ctrl+Enter ဖြင့် Run လုပ်ပါ",
    output: "ရလဒ်",
    clear: "ရှင်းပါ",
    supportsSummary: "ဒီ အစမ်းကြည့်ရှုမှုတွင် ပါဝင်သည်များနှင့် ကန့်သတ်ချက်များ",
    supportsIntro:
      "ဒီနေရာတွင် ထောက်ပံ့ထားသည်များ — let၊ say၊ return ပါသော fn၊ if / else၊ for၊ while၊ break၊ continue၊ list၊ map၊ indexing၊ + - * / %၊ နှိုင်းယှဉ်မှုများ၊ and / or / not နှင့် len၊ append၊ join၊ json၊ type၊ assert၊ contains၊ keys ဟူသော builtin များ။",
    limitCompiler:
      "ဒါသည် browser ထဲက အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုသာဖြစ်ပြီး Zepa compiler လည်း မဟုတ်၊ WASM build လည်း မဟုတ်ပါ။ ဒီနေရာတွင် လည်ပတ်သော ကုဒ်ကိုလည်း compiler အစစ်ဖြင့် စစ်ဆေးသင့်ပါသည်။",
    limitSyntax:
      "class၊ import၊ try၊ elif နှင့် အစိတ်အပိုင်း ပြင်ပ syntax များသည် စာကြောင်းနံပါတ်ပါသော အမှားဖြင့် ရပ်သွားပါမည်။ ဘာကိုမှ အတုလုပ်၍ မပြပါ။",
    limitTypes:
      "list<number> ကဲ့သို့သော type annotation များကို ဖတ်သာဖတ်ပြီး ဒီ အစမ်းကြည့်ရှုမှုတွင် မစစ်ဆေးပါ။",
    limitCaps:
      "လုံခြုံရေး ကန့်သတ်ချက်များ — loop အကြိမ် 100,000၊ function call အထပ် 500 နှင့် ရလဒ် စာကြောင်း 10,000။",
    footerNote: "Zepa Studio — Zepa language (.zp) အတွက် အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု playground။",
    // Dynamic strings (error messages from the evaluator stay in English)
    ready: "အဆင်သင့်ဖြစ်ပါပြီ။ Run နှိပ်ပါ။",
    outputHere: "ရလဒ်ကို ဒီနေရာတွင် ပြပါမည်။",
    noOutput: "(ရလဒ် မရှိပါ)",
    finished: (n) => `ပြီးပါပြီ · ရလဒ် ${n} စာကြောင်း`,
    errorLine: (n) => `အမှား (စာကြောင်း ${n})`,
    copiedCode: "ကုဒ်ကို ကူးယူပြီးပါပြီ။",
    copiedLink: "မျှဝေရန် လင့်ခ်ကို ကူးယူပြီးပါပြီ။",
    copyFailed: "ကူးယူ၍ မရပါ။ ကုဒ်ကို ရွေးပြီး ကိုယ်တိုင် ကူးယူပါ။",
    copyLinkFailed: "ကူးယူ၍ မရပါ။ မျှဝေလင့်ခ်သည် address bar တွင် ရှိပါသည်။ ထိုနေရာမှ ကူးယူပါ။",
    sharedLoaded: "မျှဝေလင့်ခ်မှ ကုဒ်ကို ဖွင့်ထားပါသည်။ Run နှိပ်ပါ။",
    badLink: "ထိုမျှဝေလင့်ခ်ကို ဖတ်၍ မရသဖြင့် Hello ဥပမာကို ဖွင့်ထားပါသည်။",
    custom: "ကိုယ်ပိုင်ကုဒ်",
    editorAria: "Zepa ကုဒ် ရေးရန်နေရာ",
    outputAria: "ပရိုဂရမ် ရလဒ်",
    langAria: "ဘာသာစကား",
  },
};

const CUSTOM_ID = "__custom";
const MAX_SHARED_CHARS = 200000;

const editor = document.getElementById("editor");
const lineNumbers = document.getElementById("lineNumbers");
const exampleSelect = document.getElementById("exampleSelect");
const outputEl = document.getElementById("output");
const errorBox = document.getElementById("errorBox");
const statusText = document.getElementById("statusText");
const langToggle = document.getElementById("langToggle");
const langEnBtn = document.getElementById("langEnBtn");
const langMmBtn = document.getElementById("langMmBtn");

let lang = "en";
let lastResult = null; // { output: string[], error: null | {line, message} }
let statusKey = "ready"; // a STRINGS key, or "finished" after a clean run
let errorLine = null;

const t = () => STRINGS[lang];

// --- Language ---------------------------------------------------------------

function loadLang() {
  try {
    const saved = window.localStorage.getItem("zepa-studio-lang");
    if (saved === "en" || saved === "mm") return saved;
  } catch {
    // localStorage can be unavailable (private mode, file://); default EN.
  }
  return "en";
}

function saveLang() {
  try {
    window.localStorage.setItem("zepa-studio-lang", lang);
  } catch {
    // Ignore: the toggle still works for this visit.
  }
}

function applyLang(next) {
  lang = next;
  saveLang();
  document.documentElement.lang = lang === "mm" ? "my" : "en";
  langEnBtn.setAttribute("aria-pressed", String(lang === "en"));
  langMmBtn.setAttribute("aria-pressed", String(lang === "mm"));
  langToggle.setAttribute("aria-label", t().langAria);
  editor.setAttribute("aria-label", t().editorAria);
  outputEl.setAttribute("aria-label", t().outputAria);
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const value = t()[el.dataset.i18n];
    if (typeof value === "string") el.textContent = value;
  }
  buildExampleOptions();
  renderStatus();
  renderResult();
}

langEnBtn.addEventListener("click", () => applyLang("en"));
langMmBtn.addEventListener("click", () => applyLang("mm"));

// --- Examples -----------------------------------------------------------------

function buildExampleOptions() {
  const previous = exampleSelect.value;
  exampleSelect.textContent = "";
  for (const example of EXAMPLES) {
    const option = document.createElement("option");
    option.value = example.id;
    option.textContent = lang === "mm" ? example.titleMm : example.titleEn;
    exampleSelect.appendChild(option);
  }
  const custom = document.createElement("option");
  custom.value = CUSTOM_ID;
  custom.textContent = t().custom;
  exampleSelect.appendChild(custom);
  exampleSelect.value = [...exampleSelect.options].some((o) => o.value === previous)
    ? previous
    : EXAMPLES[0].id;
}

function setEditorSource(source) {
  editor.value = source;
  updateLineNumbers();
}

function resetResult(status = "ready") {
  lastResult = null;
  errorLine = null;
  statusKey = status;
  renderStatus();
  renderResult();
  updateLineNumbers();
}

exampleSelect.addEventListener("change", () => {
  const example = EXAMPLES.find((e) => e.id === exampleSelect.value);
  if (!example) return;
  setEditorSource(example.source);
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
  resetResult("ready");
});

// --- Editor: line numbers, Tab, run shortcut ----------------------------------

function updateLineNumbers() {
  const count = editor.value.split("\n").length;
  lineNumbers.textContent = "";
  for (let i = 1; i <= count; i++) {
    if (i === errorLine) {
      const span = document.createElement("span");
      span.className = "error-line";
      span.textContent = String(i);
      lineNumbers.appendChild(span);
    } else {
      lineNumbers.appendChild(document.createTextNode(String(i)));
    }
    if (i < count) lineNumbers.appendChild(document.createTextNode("\n"));
  }
  lineNumbers.scrollTop = editor.scrollTop;
}

editor.addEventListener("scroll", () => {
  lineNumbers.scrollTop = editor.scrollTop;
});

editor.addEventListener("input", () => {
  const example = EXAMPLES.find((e) => e.id === exampleSelect.value);
  if (!example || editor.value !== example.source) {
    exampleSelect.value = CUSTOM_ID;
  }
  updateLineNumbers();
});

editor.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  event.preventDefault();
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  if (event.shiftKey) {
    // Dedent the touched lines by up to two spaces.
    const lineStart = editor.value.lastIndexOf("\n", start - 1) + 1;
    const before = editor.value.slice(0, lineStart);
    const selected = editor.value.slice(lineStart, end);
    const dedented = selected.replace(/^ {1,2}/gm, "");
    editor.value = before + dedented + editor.value.slice(end);
    editor.selectionStart = Math.max(lineStart, start - (selected.length - dedented.length));
    editor.selectionEnd = end - (selected.length - dedented.length);
  } else if (start === end) {
    editor.setRangeText("  ", start, end, "end");
  } else {
    const lineStart = editor.value.lastIndexOf("\n", start - 1) + 1;
    const before = editor.value.slice(0, lineStart);
    const selected = editor.value.slice(lineStart, end);
    const indented = selected.replace(/^/gm, "  ");
    editor.value = before + indented + editor.value.slice(end);
    editor.selectionStart = start + 2;
    editor.selectionEnd = end + (indented.length - selected.length);
  }
  editor.dispatchEvent(new Event("input"));
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    run();
  } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
    event.preventDefault();
    download();
  }
});

// --- Run / output ---------------------------------------------------------------

function renderStatus() {
  if (statusKey === "finished" && lastResult && !lastResult.error) {
    statusText.textContent = t().finished(lastResult.output.length);
  } else if (statusKey === "finished") {
    statusText.textContent = "";
  } else {
    statusText.textContent = t()[statusKey] ?? "";
  }
}

function renderResult() {
  if (!lastResult) {
    outputEl.textContent = t().outputHere;
    outputEl.classList.add("is-empty");
    errorBox.hidden = true;
    errorBox.textContent = "";
    return;
  }
  if (lastResult.output.length === 0) {
    outputEl.textContent = t().noOutput;
    outputEl.classList.add("is-empty");
  } else {
    outputEl.textContent = lastResult.output.join("\n");
    outputEl.classList.remove("is-empty");
  }
  if (lastResult.error) {
    errorBox.hidden = false;
    errorBox.textContent = `${t().errorLine(lastResult.error.line)}: ${lastResult.error.message}`;
  } else {
    errorBox.hidden = true;
    errorBox.textContent = "";
  }
}

function run() {
  lastResult = runZepa(editor.value);
  errorLine = lastResult.error ? lastResult.error.line : null;
  statusKey = "finished"; // on error the status stays empty; the alert box speaks
  renderStatus();
  renderResult();
  updateLineNumbers();
}

document.getElementById("runBtn").addEventListener("click", run);
document.getElementById("clearBtn").addEventListener("click", () => resetResult("ready"));

// --- Copy / share / download ----------------------------------------------------

async function copyText(text, successKey, failureKey = "copyFailed") {
  try {
    await navigator.clipboard.writeText(text);
    statusKey = successKey;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    helper.remove();
    statusKey = copied ? successKey : failureKey;
  }
  renderStatus();
}

function encodeSource(source) {
  const bytes = new TextEncoder().encode(source);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSource(encoded) {
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

document.getElementById("copyCodeBtn").addEventListener("click", () => {
  copyText(editor.value, "copiedCode");
});

document.getElementById("copyLinkBtn").addEventListener("click", () => {
  const base = window.location.href.split("#")[0];
  const url = `${base}#code=${encodeSource(editor.value)}`;
  window.history.replaceState(null, "", url);
  copyText(url, "copiedLink", "copyLinkFailed");
});

function download() {
  const blob = new Blob([editor.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "main.zp";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

document.getElementById("downloadBtn").addEventListener("click", download);

// --- Start ------------------------------------------------------------------------

function initialSource() {
  const hash = window.location.hash;
  if (hash.startsWith("#code=")) {
    try {
      const source = decodeSource(hash.slice("#code=".length));
      if (source.length > MAX_SHARED_CHARS) throw new Error("shared code too large");
      return { source, status: "sharedLoaded", custom: true };
    } catch {
      return { source: EXAMPLES[0].source, status: "badLink", custom: false };
    }
  }
  return { source: EXAMPLES[0].source, status: "ready", custom: false };
}

const initial = initialSource();
lang = loadLang();
buildExampleOptions();
if (initial.custom) exampleSelect.value = CUSTOM_ID;
setEditorSource(initial.source);
resetResult(initial.status);
applyLang(lang);
if (initial.custom) exampleSelect.value = CUSTOM_ID;
