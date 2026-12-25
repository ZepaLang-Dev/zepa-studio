// Zepa Studio UI. Static, no build step. Run uses the real Zepa evaluator
// compiled to WebAssembly when the WASM bundle (assets/wasm/, built by CI
// from the zepa repository) loads AND passes the loader's smoke test;
// otherwise it uses the subset-preview evaluator next to this file and the
// banner says so. The "WASM compiler" label is shown only in the first
// case — never on hope (see wasm-loader.mjs).
import { runZepa, EXAMPLES } from "./zepa-eval.mjs";
import { loadWasmEngine } from "./wasm-loader.mjs";
import { loadWasmWorkerEngine, RUN_TIMEOUT_MS } from "./wasm-runner.mjs";

const STRINGS = {
  en: {
    skipToEditor: "Skip to the code editor",
    tagline: "Write and run Zepa in your browser",
    notice:
      "Subset preview — not the Zepa compiler. This page runs a small subset of Zepa in your browser; unsupported syntax shows an error instead of running. Always check important code with the real Zepa compiler.",
    badgeSubset: "Subset preview",
    badgeWasm: "WASM compiler",
    noticeLoading:
      "Loading the WASM compiler… Until it is ready, Run uses the subset preview evaluator, not the Zepa compiler.",
    noticeWasm:
      "WASM compiler — Run executes the real Zepa evaluator compiled to WebAssembly in your browser. Parity with the zepa CLI is still being verified, so check important code with the real compiler too.",
    noticeWasmFailed: (reason) =>
      ` The WASM compiler could not be loaded (${reason}), so the subset preview is running instead.`,
    supportsSummaryWasm: "What this WASM playground supports — and its limits",
    supportsIntroWasm:
      "Run uses the real Zepa evaluator compiled to WebAssembly. If the WASM bundle fails to load, this page falls back to a subset preview evaluator (let, say, fn with return, if / else, for, while, lists, maps and a few builtins) and says so in the banner above.",
    limitCompilerWasm:
      "This is the real Zepa evaluator running as WebAssembly, not a reimplementation. Parity with the zepa CLI is checked by automated tests and still being expanded; check important code with the real compiler.",
    limitSyntaxWasm:
      "Syntax the evaluator does not support stops with an error. Nothing is faked.",
    limitTimeoutWasm: (seconds) =>
      `Programs run in a Web Worker with a ${seconds}-second time limit; a program that runs longer (for example an infinite loop) is stopped and reported, and the page stays responsive.`,
    footerNoteWasm: "Zepa Studio — a WASM playground for the Zepa language (.zp).",
    titleSubset: "Zepa Studio — Zepa Playground (subset preview)",
    titleWasm: "Zepa Studio — Zepa Playground (WASM compiler)",
    examples: "Examples",
    vscodeTitle: "Keep coding in VS Code",
    vscodeBody:
      "The ZepaLang for VS Code extension adds syntax highlighting and snippets for .zp files, plus diagnostics, completion, hover and formatting from the Zepa language server. The language-server features and run/check commands need the zepa binary installed; highlighting and snippets work without it.",
    vscodeMarketplace: "Get it on the Marketplace",
    vscodeOpen: "Open in VS Code (if installed)",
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
    running: "Running…",
    timeoutError: (seconds) =>
      `Program stopped after ${seconds}s (playground time limit). It may contain an infinite loop. Output before the stop is not shown.`,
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
    badgeSubset: "အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု",
    badgeWasm: "WASM compiler",
    noticeLoading:
      "WASM compiler ကို ဖွင့်နေပါသည်… အဆင်သင့်မဖြစ်သေးမီ Run သည် Zepa compiler မဟုတ်သော အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုကိုသာ သုံးပါမည်။",
    noticeWasm:
      "WASM compiler — Run သည် browser ထဲတွင် WebAssembly အဖြစ် ပြောင်းထားသော Zepa evaluator အစစ်ကို လည်ပတ်စေပါသည်။ zepa CLI နှင့် တူညီမှုကို စစ်ဆေးနေဆဲဖြစ်သဖြင့် အရေးကြီးသော ကုဒ်များကို compiler အစစ်ဖြင့်လည်း စစ်ဆေးပါ။",
    noticeWasmFailed: (reason) =>
      ` WASM compiler ကို ဖွင့်၍ မရသဖြင့် (${reason}) အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုကိုသာ လည်ပတ်စေပါသည်။`,
    supportsSummaryWasm: "ဒီ WASM playground တွင် ပါဝင်သည်များနှင့် ကန့်သတ်ချက်များ",
    supportsIntroWasm:
      "Run သည် WebAssembly အဖြစ် ပြောင်းထားသော Zepa evaluator အစစ်ကို သုံးပါသည်။ WASM bundle ကို ဖွင့်၍ မရပါက ဒီစာမျက်နှာသည် အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု evaluator (let၊ say၊ return ပါသော fn၊ if / else၊ for၊ while၊ list၊ map နှင့် builtin အနည်းငယ်) သို့ ပြန်သွားပြီး အထက်ပါ banner တွင် ဖော်ပြပါမည်။",
    limitCompilerWasm:
      "ဒါသည် WebAssembly အဖြစ် လည်ပတ်နေသော Zepa evaluator အစစ်ဖြစ်ပြီး ပြန်လည်ရေးသားထားခြင်း မဟုတ်ပါ။ zepa CLI နှင့် တူညီမှုကို automated test များဖြင့် စစ်ဆေးနေပြီး တိုးချဲ့နေဆဲဖြစ်သဖြင့် အရေးကြီးသော ကုဒ်များကို compiler အစစ်ဖြင့် စစ်ဆေးပါ။",
    limitSyntaxWasm:
      "Evaluator က မထောက်ပံ့သော syntax များသည် အမှားဖြင့် ရပ်သွားပါမည်။ ဘာကိုမှ အတုလုပ်၍ မပြပါ။",
    limitTimeoutWasm: (seconds) =>
      `ပရိုဂရမ်များကို Web Worker ထဲတွင် ${seconds} စက္ကန့် အချိန်ကန့်သတ်ချက်ဖြင့် လည်ပတ်စေပါသည်။ ထို့ထက် ကြာသော ပရိုဂရမ် (ဥပမာ အဆုံးမရှိ loop) ကို ရပ်ပြီး အစီရင်ခံပါမည်။ စာမျက်နှာသည် တုံ့ပြန်နိုင်စွမ်း ရှိနေပါမည်။`,
    footerNoteWasm: "Zepa Studio — Zepa language (.zp) အတွက် WASM playground။",
    titleSubset: "Zepa Studio — Zepa Playground (subset preview)",
    titleWasm: "Zepa Studio — Zepa Playground (WASM compiler)",
    examples: "ဥပမာများ",
    vscodeTitle: "VS Code တွင် ဆက်ရေးပါ",
    vscodeBody:
      "ZepaLang for VS Code extension သည် .zp file များအတွက် syntax highlighting နှင့် snippet များ၊ ထို့အပြင် Zepa language server မှ diagnostics၊ completion၊ hover နှင့် formatting တို့ကို ထည့်ပေးပါသည်။ Language-server feature များနှင့် run/check command များအတွက် zepa binary တပ်ဆင်ထားရန် လိုအပ်ပြီး highlighting နှင့် snippet များကတော့ မရှိဘဲလည်း အလုပ်လုပ်ပါသည်။",
    vscodeMarketplace: "Marketplace တွင် ရယူပါ",
    vscodeOpen: "VS Code တွင် ဖွင့်ပါ (တပ်ဆင်ထားလျှင်)",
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
    running: "လည်ပတ်နေပါသည်…",
    timeoutError: (seconds) =>
      `ပရိုဂရမ်ကို ${seconds} စက္ကန့်တွင် ရပ်လိုက်ပါသည် (playground အချိန်ကန့်သတ်ချက်)။ အဆုံးမရှိ loop ပါဝင်နိုင်ပါသည်။ ရပ်မီ ရလဒ်ကို မပြပါ။`,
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
const exampleDesc = document.getElementById("exampleDesc");
const outputEl = document.getElementById("output");
const errorBox = document.getElementById("errorBox");
const statusText = document.getElementById("statusText");
const langToggle = document.getElementById("langToggle");
const langEnBtn = document.getElementById("langEnBtn");
const langMmBtn = document.getElementById("langMmBtn");
const engineBadge = document.getElementById("engineBadge");
const engineNotice = document.getElementById("engineNotice");
const noticeText = document.getElementById("noticeText");
const supportsSummary = document.getElementById("supportsSummary");
const supportsIntro = document.getElementById("supportsIntro");
const limitCompiler = document.getElementById("limitCompiler");
const limitSyntax = document.getElementById("limitSyntax");
const limitTypes = document.getElementById("limitTypes");
const limitCaps = document.getElementById("limitCaps");
const footerNote = document.getElementById("footerNote");

// Engine behind the Run button. Starts as "pending": Run uses the subset
// preview until the loader proves the WASM evaluator works (smoke test),
// and the banner/badge only ever claim what is actually running.
let engine = { mode: "pending", reason: "", run: null };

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
  renderEngine();
  renderStatus();
  renderResult();
}

// Banner, badge, supports section, footer and title all follow the engine
// that Run will actually use. "WASM compiler" appears only after the
// loader's smoke test passed; pending and failed states keep the subset
// labelling, with the load failure named.
function renderEngine() {
  const wasm = engine.mode === "wasm";
  engineBadge.textContent = wasm ? t().badgeWasm : t().badgeSubset;
  engineBadge.classList.toggle("is-wasm", wasm);
  engineNotice.classList.toggle("is-wasm", wasm);
  if (wasm) {
    noticeText.textContent = t().noticeWasm;
  } else if (engine.mode === "pending") {
    noticeText.textContent = t().noticeLoading;
  } else {
    noticeText.textContent = t().notice + t().noticeWasmFailed(engine.reason);
  }
  supportsSummary.textContent = wasm ? t().supportsSummaryWasm : t().supportsSummary;
  supportsIntro.textContent = wasm ? t().supportsIntroWasm : t().supportsIntro;
  limitCompiler.textContent = wasm ? t().limitCompilerWasm : t().limitCompiler;
  limitSyntax.textContent = wasm ? t().limitSyntaxWasm : t().limitSyntax;
  // Type-annotation note describes the subset preview only. The caps
  // line switches to the worker time limit in WASM mode.
  limitTypes.hidden = wasm;
  limitCaps.textContent = wasm
    ? t().limitTimeoutWasm(Math.round(RUN_TIMEOUT_MS / 1000))
    : t().limitCaps;
  footerNote.textContent = wasm ? t().footerNoteWasm : t().footerNote;
  document.title = wasm ? t().titleWasm : t().titleSubset;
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
  renderExampleDesc();
}

function renderExampleDesc() {
  const example = EXAMPLES.find((e) => e.id === exampleSelect.value);
  exampleDesc.textContent = example
    ? lang === "mm"
      ? example.descriptionMm
      : example.descriptionEn
    : "";
  exampleDesc.hidden = !example;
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
  renderExampleDesc();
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
    renderExampleDesc();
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
    const message =
      lastResult.error.code === "timeout"
        ? t().timeoutError(Math.round(RUN_TIMEOUT_MS / 1000))
        : lastResult.error.message;
    errorBox.textContent = `${t().errorLine(lastResult.error.line)}: ${message}`;
  } else {
    errorBox.hidden = true;
    errorBox.textContent = "";
  }
}

const runBtn = document.getElementById("runBtn");
let running = false;

async function run() {
  if (running) return;
  if (engine.mode !== "wasm") {
    lastResult = runZepa(editor.value);
    errorLine = lastResult.error ? lastResult.error.line : null;
    statusKey = "finished";
    renderStatus();
    renderResult();
    updateLineNumbers();
    return;
  }
  // WASM runs in a worker (terminated after RUN_TIMEOUT_MS if it hangs);
  // disable Run meanwhile so runs cannot pile up, keep the page usable.
  running = true;
  runBtn.disabled = true;
  statusKey = "running";
  renderStatus();
  try {
    lastResult = await engine.run(editor.value);
  } finally {
    running = false;
    runBtn.disabled = false;
  }
  errorLine = lastResult.error ? lastResult.error.line : null;
  statusKey = "finished"; // on error the status stays empty; the alert box speaks
  renderStatus();
  renderResult();
  updateLineNumbers();
}

runBtn.addEventListener("click", run);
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

// Load the WASM evaluator in the background; the page is fully usable on
// the subset preview while this runs, and stays on it (labelled) if the
// bundle is absent or fails its smoke test.
const loadEngine =
  typeof Worker === "function" ? loadWasmWorkerEngine : loadWasmEngine;
loadEngine().then((loaded) => {
  engine = loaded;
  if (loaded.mode !== "wasm") {
    console.warn(
      `Zepa Studio: WASM evaluator not loaded (${loaded.reason}: ${loaded.detail}); ` +
        "using the subset preview evaluator.",
    );
  }
  renderEngine();
});

const initial = initialSource();
lang = loadLang();
buildExampleOptions();
if (initial.custom) exampleSelect.value = CUSTOM_ID;
setEditorSource(initial.source);
resetResult(initial.status);
applyLang(lang);
if (initial.custom) {
  exampleSelect.value = CUSTOM_ID;
  renderExampleDesc();
}
