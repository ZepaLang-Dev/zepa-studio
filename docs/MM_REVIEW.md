# Myanmar UI strings — native review list

Myanmar (MM) UI strings in the Playground, extracted for Arkar Yan's native
review — still owed; nothing here is native-checked yet. This file is the
checklist. Update 2027-01-02: the `limitSyntax` EN/MM strings were corrected
(`elif` works in the real WASM evaluator, not in the subset preview), and
`noticeWasm` / `registryNote` now carry the v2.15 [review] / 88-entry / web 0.3.0 /
auth 0.2.0 facts; the new MM wording is marked [review] in the docs and
flagged ⚠️ below. Update 2027-01-02 night: the 23 newer MM strings
(packagesNav through registryCount, plus copiedInstall,
copyInstallFailed and syntaxHint) are now tabled row-by-row in §1b,
every row marked [review] — tabled for his one-pass native review,
**not** native-approved.
Strings are copied exactly from source (including `${...}` placeholders).
⚠️ = term/coinage that needs a native decision; "—" = looks straightforward.

## How completeness was checked

- Grepped the Myanmar Unicode block (U+1000–U+109F) over `index.html`,
  `assets/studio.js`, `assets/zepa-eval.mjs`, `README_MM.md`, and the other
  `assets/wasm-loader.mjs`, `assets/wasm-runner.mjs`,
  `assets/wasm-worker.mjs` and `assets/studio.css` (0 Myanmar lines in each).
- `assets/studio.js`: the `mm` table has 76 keys, exactly matching the 76
  `en` keys (counted 2027-01-02); 3 MM values (`badgeWasm`, `titleSubset`,
  `titleWasm`) are kept in English. §1 tables the original 53 and §1b
  the 23 newer registry/install/syntax strings — all 76 tabled.
- `index.html`: 2 lines contain Myanmar script — both listed in §2.
- Example titles/descriptions are **not** in `studio.js`; they live in
  (`titleMm`/`descriptionMm`, 18 + 18 = 36 fields for the 18 examples;
  `recursion` and `json` titles are English-only). They render in the UI;
  §3 lists the original 12 examples, the 6 newer ones are not yet tabled.
  The only
  other Myanmar lines in that file are the Hello example's program output
  (`say "မင်္ဂလာပါ"`, line 1148, and its expected output, line 1151) — program
  output, not UI chrome, so not tabled.
- `README_MM.md` headings: §4 (10 headings; 6 contain Myanmar, 4 are
  English-only). Body text was out of scope for this pass.

**Totals (2027-01-02 night): 76 (studio.js keys) + 2 (index.html) + 36
(example fields) + 10 (README_MM headings) = 124 strings in scope;
§1+§1b now table all 76 studio.js strings (44 of the original 53 and
most of the 23 newer ones flagged ⚠️ [review]); §3 still tables only
the original 12 examples (24 fields), the 6 newer examples are not yet
tabled. Native review remains owed for all of them — nothing here is
native-approved.**

## 1. `assets/studio.js` — `STRINGS.mm` (original 53 of 76 strings)

| Location | EN | MM | Uncertain? |
| --- | --- | --- | --- |
| `assets/studio.js:84` (`skipToEditor`) | Skip to the code editor | ကုဒ် ရေးရန်နေရာသို့ သွားပါ | ⚠️ "editor" = ကုဒ် ရေးရန်နေရာ (coinage; no standard word used) — keep or use editor? |
| `assets/studio.js:85` (`tagline`) | Write and run Zepa in your browser | Browser ထဲတွင် Zepa ကုဒ် ရေးပြီး လည်ပတ်ကြည့်ပါ | ⚠️ "run" = လည်ပတ်ကြည့်ပါ, but button says "Run လုပ်ပါ" — pick one rendering for run |
| `assets/studio.js:86` (`notice`) | Subset preview — not the Zepa compiler. This page runs a small subset of Zepa in your browser; unsupported syntax shows an error instead of running. Always check important code with the real Zepa compiler. | အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုသာ ဖြစ်ပြီး Zepa compiler မဟုတ်ပါ။ ဒီစာမျက်နှာသည် browser ထဲတွင် Zepa ၏ အစိတ်အပိုင်းအနည်းငယ်ကိုသာ လည်ပတ်စေပြီး မထောက်ပံ့သော syntax များအတွက် အမှားပြပါမည်။ အရေးကြီးသော ကုဒ်များကို Zepa compiler အစစ်ဖြင့် စစ်ဆေးပါ။ | ⚠️ "subset preview" = အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု (coinage, used in 9 strings); မထောက်ပံ့သော for "unsupported" |
| `assets/studio.js:88` (`badgeSubset`) | Subset preview | အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု | ⚠️ same subset-preview coinage |
| `assets/studio.js:89` (`badgeWasm`) | WASM compiler | WASM compiler | ⚠️ kept in English — translate or keep? |
| `assets/studio.js:90` (`noticeLoading`) | Loading the WASM compiler… Until it is ready, Run uses the subset preview evaluator, not the Zepa compiler. | WASM compiler ကို ဖွင့်နေပါသည်… အဆင်သင့်မဖြစ်သေးမီ Run သည် Zepa compiler မဟုတ်သော အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုကိုသာ သုံးပါမည်။ | ⚠️ "loading" = ဖွင့်နေပါသည် (lit. "opening"); subset-preview coinage |
| `assets/studio.js:92` (`noticeWasm`) | WASM compiler — Run executes the real Zepa evaluator compiled to WebAssembly in your browser. Parity with the zepa CLI is still being verified, so check important code with the real compiler too. | WASM compiler — Run သည် browser ထဲတွင် WebAssembly အဖြစ် ပြောင်းထားသော Zepa evaluator အစစ်ကို လည်ပတ်စေပါသည်။ zepa CLI နှင့် တူညီမှုကို စစ်ဆေးနေဆဲဖြစ်သဖြင့် အရေးကြီးသော ကုဒ်များကို compiler အစစ်ဖြင့်လည်း စစ်ဆေးပါ။ | ⚠️ "parity" = တူညီမှု (coinage); "compiled to" = အဖြစ် ပြောင်းထားသော |
| `assets/studio.js:94` (`noticeWasmFailed`) |  The WASM compiler could not be loaded (${reason}), so the subset preview is running instead. |  WASM compiler ကို ဖွင့်၍ မရသဖြင့် (${reason}) အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုကိုသာ လည်ပတ်စေပါသည်။ | ⚠️ "could not be loaded" = ဖွင့်၍ မရ (lit. "cannot open"); subset-preview coinage |
| `assets/studio.js:96` (`supportsSummaryWasm`) | What this WASM playground supports — and its limits | ဒီ WASM playground တွင် ပါဝင်သည်များနှင့် ကန့်သတ်ချက်များ | ⚠️ "playground" kept in English |
| `assets/studio.js:97` (`supportsIntroWasm`) | Run uses the real Zepa evaluator compiled to WebAssembly. If the WASM bundle fails to load, this page falls back to a subset preview evaluator (let, say, fn with return, if / else, for, while, lists, maps and a few builtins) and says so in the banner above. | Run သည် WebAssembly အဖြစ် ပြောင်းထားသော Zepa evaluator အစစ်ကို သုံးပါသည်။ WASM bundle ကို ဖွင့်၍ မရပါက ဒီစာမျက်နှာသည် အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု evaluator (let၊ say၊ return ပါသော fn၊ if / else၊ for၊ while၊ list၊ map နှင့် builtin အနည်းငယ်) သို့ ပြန်သွားပြီး အထက်ပါ banner တွင် ဖော်ပြပါမည်။ | ⚠️ "bundle / banner / builtin" kept in English; "falls back" = ပြန်သွား |
| `assets/studio.js:99` (`limitCompilerWasm`) | This is the real Zepa evaluator running as WebAssembly, not a reimplementation. Parity with the zepa CLI is checked by automated tests and still being expanded; check important code with the real compiler. | ဒါသည် WebAssembly အဖြစ် လည်ပတ်နေသော Zepa evaluator အစစ်ဖြစ်ပြီး ပြန်လည်ရေးသားထားခြင်း မဟုတ်ပါ။ zepa CLI နှင့် တူညီမှုကို automated test များဖြင့် စစ်ဆေးနေပြီး တိုးချဲ့နေဆဲဖြစ်သဖြင့် အရေးကြီးသော ကုဒ်များကို compiler အစစ်ဖြင့် စစ်ဆေးပါ။ | ⚠️ "reimplementation" = ပြန်လည်ရေးသားထားခြင်း; "automated tests" kept in English; parity = တူညီမှု |
| `assets/studio.js:101` (`limitSyntaxWasm`) | Syntax the evaluator does not support stops with an error. Nothing is faked. | Evaluator က မထောက်ပံ့သော syntax များသည် အမှားဖြင့် ရပ်သွားပါမည်။ ဘာကိုမှ အတုလုပ်၍ မပြပါ။ | ⚠️ "Nothing is faked" = ဘာကိုမှ အတုလုပ်၍ မပြ — natural? |
| `assets/studio.js:103` (`limitTimeoutWasm`) | Programs run in a Web Worker with a ${seconds}-second time limit; a program that runs longer (for example an infinite loop) is stopped and reported, and the page stays responsive. | ပရိုဂရမ်များကို Web Worker ထဲတွင် ${seconds} စက္ကန့် အချိန်ကန့်သတ်ချက်ဖြင့် လည်ပတ်စေပါသည်။ ထို့ထက် ကြာသော ပရိုဂရမ် (ဥပမာ အဆုံးမရှိ loop) ကို ရပ်ပြီး အစီရင်ခံပါမည်။ စာမျက်နှာသည် တုံ့ပြန်နိုင်စွမ်း ရှိနေပါမည်။ | ⚠️ "reported" = အစီရင်ခံပါမည် (formal); "page stays responsive" = တုံ့ပြန်နိုင်စွမ်း ရှိနေပါမည် (coinage); "infinite loop" = အဆုံးမရှိ loop |
| `assets/studio.js:105` (`footerNoteWasm`) | Zepa Studio — a WASM playground for the Zepa language (.zp). | Zepa Studio — Zepa language (.zp) အတွက် WASM playground။ | ⚠️ "playground / language" kept in English |
| `assets/studio.js:106` (`titleSubset`) | Zepa Studio — Zepa Playground (subset preview) | Zepa Studio — Zepa Playground (subset preview) | ⚠️ kept in English (browser tab title) — translate or keep? |
| `assets/studio.js:107` (`titleWasm`) | Zepa Studio — Zepa Playground (WASM compiler) | Zepa Studio — Zepa Playground (WASM compiler) | ⚠️ kept in English (browser tab title) — translate or keep? |
| `assets/studio.js:108` (`examples`) | Examples | ဥပမာများ | — |
| `assets/studio.js:109` (`vscodeTitle`) | Keep coding in VS Code | VS Code တွင် ဆက်ရေးပါ | — |
| `assets/studio.js:110` (`vscodeBody`) | The ZepaLang for VS Code extension adds syntax highlighting and snippets for .zp files, plus diagnostics, completion, hover and formatting from the Zepa language server. The language-server features and run/check commands need the zepa binary installed; highlighting and snippets work without it. | ZepaLang for VS Code extension သည် .zp file များအတွက် syntax highlighting နှင့် snippet များ၊ ထို့အပြင် Zepa language server မှ diagnostics၊ completion၊ hover နှင့် formatting တို့ကို ထည့်ပေးပါသည်။ Language-server feature များနှင့် run/check command များအတွက် zepa binary တပ်ဆင်ထားရန် လိုအပ်ပြီး highlighting နှင့် snippet များကတော့ မရှိဘဲလည်း အလုပ်လုပ်ပါသည်။ | ⚠️ many terms kept in English: extension, syntax highlighting, snippet, diagnostics, completion, hover, formatting, language server, binary; "installed" = တပ်ဆင်ထား |
| `assets/studio.js:112` (`vscodeMarketplace`) | Get it on the Marketplace | Marketplace တွင် ရယူပါ | — |
| `assets/studio.js:113` (`vscodeOpen`) | Open in VS Code (if installed) | VS Code တွင် ဖွင့်ပါ (တပ်ဆင်ထားလျှင်) | ⚠️ "installed" = တပ်ဆင်ထားလျှင် |
| `assets/studio.js:114` (`run`) | Run | Run လုပ်ပါ | ⚠️ "Run" kept in English + လုပ်ပါ — vs လည်ပတ် elsewhere; pick one |
| `assets/studio.js:115` (`copyCode`) | Copy code | ကုဒ်ကူးပါ | — |
| `assets/studio.js:116` (`copyLink`) | Copy link | လင့်ခ်ကူးပါ | ⚠️ "link" = လင့်ခ် (transliteration, used in 5 strings) |
| `assets/studio.js:117` (`download`) | Download .zp | .zp ဒေါင်းလုဒ် | ⚠️ "download" = ဒေါင်းလုဒ် (transliteration, no verb ending) |
| `assets/studio.js:118` (`code`) | Code | ကုဒ် | — |
| `assets/studio.js:119` (`editorHint`) | Ctrl+Enter to run | Ctrl+Enter ဖြင့် Run လုပ်ပါ | ⚠️ "Run" kept in English (see run) |
| `assets/studio.js:120` (`output`) | Output | ရလဒ် | ⚠️ "output" = ရလဒ် (lit. "result", used in 6 strings) — is ရလဒ် right for program output? |
| `assets/studio.js:121` (`clear`) | Clear | ရှင်းပါ | ⚠️ ရှင်းပါ can also mean "explain" — clear enough for a Clear button? |
| `assets/studio.js:122` (`supportsSummary`) | What this preview supports — and its limits | ဒီ အစမ်းကြည့်ရှုမှုတွင် ပါဝင်သည်များနှင့် ကန့်သတ်ချက်များ | ⚠️ subset-preview coinage (အစမ်းကြည့်ရှုမှု) |
| `assets/studio.js:123` (`supportsIntro`) | Supported here: let, say, fn with return, if / else, for, while, break, continue, lists, maps, indexing, + - * / %, comparisons, and / or / not, and the builtins len, append, join, json, type, assert, contains and keys. | ဒီနေရာတွင် ထောက်ပံ့ထားသည်များ — let၊ say၊ return ပါသော fn၊ if / else၊ for၊ while၊ break၊ continue၊ list၊ map၊ indexing၊ + - * / %၊ နှိုင်းယှဉ်မှုများ၊ and / or / not နှင့် len၊ append၊ join၊ json၊ type၊ assert၊ contains၊ keys ဟူသော builtin များ။ | ⚠️ "supported" = ထောက်ပံ့ထားသည်များ; "comparisons" = နှိုင်းယှဉ်မှုများ; "builtins" kept in English |
| `assets/studio.js:125` (`limitCompiler`) | This is a browser preview of a subset, not the Zepa compiler and not a WASM build. Code that runs here should still be checked with the real compiler. | ဒါသည် browser ထဲက အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုသာဖြစ်ပြီး Zepa compiler လည်း မဟုတ်၊ WASM build လည်း မဟုတ်ပါ။ ဒီနေရာတွင် လည်ပတ်သော ကုဒ်ကိုလည်း compiler အစစ်ဖြင့် စစ်ဆေးသင့်ပါသည်။ | ⚠️ subset-preview coinage; "WASM build" kept in English |
| `assets/studio.js:204` (`limitSyntax`) | class, import, try and other syntax outside the subset stop with a line-numbered error in this preview. elif works in the real Zepa evaluator (the WASM build above) but not in this subset preview. Nothing is faked. | class၊ import၊ try နှင့် အစိတ်အပိုင်း ပြင်ပ syntax များသည် ဒီ အစမ်းကြည့်ရှုမှုတွင် စာကြောင်းနံပါတ်ပါသော အမှားဖြင့် ရပ်သွားပါမည်။ elif သည် Zepa evaluator အစစ် (အထက်ပါ WASM build) တွင် အလုပ်လုပ်သော်လည်း ဒီ အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှုတွင် မရပါ။ ဘာကိုမှ အတုလုပ်၍ မပြပါ။ | ⚠️ [review] new 2027-01-02 wording (elif correction); "line-numbered error" = စာကြောင်းနံပါတ်ပါသော အမှား |
| `assets/studio.js:129` (`limitTypes`) | Type annotations such as list<number> are read but not checked in this preview. | list<number> ကဲ့သို့သော type annotation များကို ဖတ်သာဖတ်ပြီး ဒီ အစမ်းကြည့်ရှုမှုတွင် မစစ်ဆေးပါ။ | ⚠️ "type annotations" kept in English; ဖတ်သာဖတ်ပြီး = "only reads" — natural? |
| `assets/studio.js:131` (`limitCaps`) | Safety caps: 100,000 loop iterations, 500 nested function calls and 10,000 output lines. | လုံခြုံရေး ကန့်သတ်ချက်များ — loop အကြိမ် 100,000၊ function call အထပ် 500 နှင့် ရလဒ် စာကြောင်း 10,000။ | ⚠️ "safety caps" = လုံခြုံရေး ကန့်သတ်ချက်များ; "nested function calls" = function call အထပ် 500 |
| `assets/studio.js:133` (`footerNote`) | Zepa Studio — a subset-preview playground for the Zepa language (.zp). | Zepa Studio — Zepa language (.zp) အတွက် အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု playground။ | ⚠️ subset-preview coinage; "playground / language" kept in English |
| `assets/studio.js:135` (`ready`) | Ready. Press Run. | အဆင်သင့်ဖြစ်ပါပြီ။ Run နှိပ်ပါ။ | ⚠️ "Run" kept in English (see run) |
| `assets/studio.js:136` (`running`) | Running… | လည်ပတ်နေပါသည်… | ⚠️ "running" = လည်ပတ်နေပါသည် (see run) |
| `assets/studio.js:137` (`timeoutError`) | Program stopped after ${seconds}s (playground time limit). It may contain an infinite loop. Output before the stop is not shown. | ပရိုဂရမ်ကို ${seconds} စက္ကန့်တွင် ရပ်လိုက်ပါသည် (playground အချိန်ကန့်သတ်ချက်)။ အဆုံးမရှိ loop ပါဝင်နိုင်ပါသည်။ ရပ်မီ ရလဒ်ကို မပြပါ။ | ⚠️ "infinite loop" = အဆုံးမရှိ loop; check grammar: ရပ်မီ ရလဒ်ကို မပြပါ ("output before the stop is not shown") — missing မ? |
| `assets/studio.js:139` (`outputHere`) | Output will appear here. | ရလဒ်ကို ဒီနေရာတွင် ပြပါမည်။ | ⚠️ output = ရလဒ် (see output) |
| `assets/studio.js:140` (`noOutput`) | (no output) | (ရလဒ် မရှိပါ) | ⚠️ output = ရလဒ် (see output) |
| `assets/studio.js:141` (`finished`) | Finished · ${n} line${n === 1 ? "" : "s"} of output | ပြီးပါပြီ · ရလဒ် ${n} စာကြောင်း | ⚠️ output = ရလဒ်; word order ရလဒ် ${n} စာကြောင်း natural? |
| `assets/studio.js:142` (`errorLine`) | Error (line ${n}) | အမှား (စာကြောင်း ${n}) | — |
| `assets/studio.js:143` (`copiedCode`) | Code copied. | ကုဒ်ကို ကူးယူပြီးပါပြီ။ | — |
| `assets/studio.js:144` (`copiedLink`) | Share link copied. | မျှဝေရန် လင့်ခ်ကို ကူးယူပြီးပါပြီ။ | ⚠️ လင့်ခ် transliteration |
| `assets/studio.js:145` (`copyFailed`) | Copy failed — select the code and copy it manually. | ကူးယူ၍ မရပါ။ ကုဒ်ကို ရွေးပြီး ကိုယ်တိုင် ကူးယူပါ။ | — |
| `assets/studio.js:146` (`copyLinkFailed`) | Copy failed — the share link is in the address bar; copy it from there. | ကူးယူ၍ မရပါ။ မျှဝေလင့်ခ်သည် address bar တွင် ရှိပါသည်။ ထိုနေရာမှ ကူးယူပါ။ | ⚠️ လင့်ခ် transliteration; "address bar" kept in English |
| `assets/studio.js:147` (`sharedLoaded`) | Loaded code from the share link. Press Run. | မျှဝေလင့်ခ်မှ ကုဒ်ကို ဖွင့်ထားပါသည်။ Run နှိပ်ပါ။ | ⚠️ လင့်ခ် transliteration; "Run" kept in English |
| `assets/studio.js:148` (`badLink`) | That share link could not be read, so the Hello example was loaded instead. | ထိုမျှဝေလင့်ခ်ကို ဖတ်၍ မရသဖြင့် Hello ဥပမာကို ဖွင့်ထားပါသည်။ | ⚠️ လင့်ခ် transliteration |
| `assets/studio.js:149` (`custom`) | Custom code | ကိုယ်ပိုင်ကုဒ် | ⚠️ "Custom code" = ကိုယ်ပိုင်ကုဒ် (lit. "own code") |
| `assets/studio.js:150` (`editorAria`) | Zepa code editor | Zepa ကုဒ် ရေးရန်နေရာ | ⚠️ "editor" = ကုဒ် ရေးရန်နေရာ (see skipToEditor) |
| `assets/studio.js:151` (`outputAria`) | Program output | ပရိုဂရမ် ရလဒ် | ⚠️ output = ရလဒ် (see output) |
| `assets/studio.js:152` (`langAria`) | Language | ဘာသာစကား | — |

## 1b. `assets/studio.js` — the 23 newer strings (registry / install / syntax) [review]

Added after the original 53; tabled 2027-01-02 night for one-pass
native review. Every row is [review] — none is native-approved.
`registryKinds` is one key with 5 sub-labels, shown as 5 rows
(23 keys, 27 rows in total).

| Location | EN | MM | Uncertain? |
| --- | --- | --- | --- |
| `assets/studio.js:162` (`packagesNav`) | Packages | Package များ | ⚠️ [review] "Package" kept in English + များ |
| `assets/studio.js:163` (`registryTitle`) | Packages | Package များ | ⚠️ [review] same as packagesNav |
| `assets/studio.js:164` (`registryNote`) | The package registry is live (88 entries; web 0.3.0, auth 0.2.0): the library packages below install with the Zepa CLI (zepa add <name>). This page is a browse mirror of that registry, plus starter, samples, SDK and tool repositories — open a repository link for those. | Package registry ကို ဖွင့်ထားပါပြီ (entry ၈၈ ခု၊ web 0.3.0၊ auth 0.2.0) — အောက်ပါ library package များကို Zepa CLI ဖြင့် install လုပ်နိုင်ပါသည် (zepa add <name>)။ ဒီစာမျက်နှာသည် ထို registry ကို ကြည့်ရှုရန် mirror ဖြစ်ပြီး starter၊ samples၊ SDK နှင့် tool repository များလည်း ပါဝင်ပါသည် — ၎င်းတို့အတွက် repository လင့်ခ်ကို ဖွင့်ပါ။ | ⚠️ [review] "registry / entry / library / install / mirror / starter / samples / tool / repository" kept in English; "live" = ဖွင့်ထားပါပြီ (lit. "opened"); လင့်ခ် transliteration |
| `assets/studio.js:166` (`registrySearchLabel`) | Search packages | Package ရှာပါ | ⚠️ [review] "Package" kept in English |
| `assets/studio.js:167` (`registrySearchPlaceholder`) | Search by name or description | အမည် သို့မဟုတ် ဖော်ပြချက်ဖြင့် ရှာပါ | — [review] |
| `assets/studio.js:168` (`registryKindsAria`) | Filter by kind | အမျိုးအစားဖြင့် စစ်ပါ | ⚠️ [review] "filter" = စစ်ပါ (also "check/examine") — clear as filter? |
| `assets/studio.js:169` (`registryAllKinds`) | All | အားလုံး | — [review] |
| `assets/studio.js:171` (`registryKinds.starter`) | Starter | စတင် project | ⚠️ [review] "project" kept in English; စတင် = "start/begin" |
| `assets/studio.js:172` (`registryKinds.samples`) | Samples | ဥပမာ program များ | ⚠️ [review] "program" kept in English (elsewhere ပရိုဂရမ်) — pick one |
| `assets/studio.js:173` (`registryKinds.collection`) | Collection | စုစည်းမှု | — [review] |
| `assets/studio.js:174` (`registryKinds.library`) | Library | Library | ⚠️ [review] kept in English — translate or keep? |
| `assets/studio.js:175` (`registryKinds.tool`) | Tool | ကိရိယာ | — [review] |
| `assets/studio.js:177` (`registryOfficial`) | Official | တရားဝင် | — [review] |
| `assets/studio.js:178` (`registryVersion`) | v${version} · Zepa ${zepa} | v${version} · Zepa ${zepa} | ⚠️ [review] identical in both languages (version line) — keep? |
| `assets/studio.js:179` (`registryCopyInstall`) | Copy | ကူးပါ | — [review] |
| `assets/studio.js:180` (`registryCopyInstallAria`) | Copy install command: ${command} | Install command ကို ကူးပါ: ${command} | ⚠️ [review] "Install command" kept in English |
| `assets/studio.js:181` (`registryCopiedInstall`) | Copied | ကူးပြီးပါပြီ | — [review] |
| `assets/studio.js:182` (`registryLoading`) | Loading packages… | Package များကို ဖွင့်နေပါသည်… | ⚠️ [review] "loading" = ဖွင့်နေပါသည် (lit. "opening", see noticeLoading); "Package" kept in English |
| `assets/studio.js:183` (`registryError`) | Could not load the package index. Check your connection and try again. | Package index ကို ဖွင့်၍ မရပါ။ Internet ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။ | ⚠️ [review] "Package index / Internet" kept in English; "load" = ဖွင့်၍ မရ |
| `assets/studio.js:185` (`registryRetry`) | Try again | ထပ်ကြိုးစားပါ | — [review] |
| `assets/studio.js:186` (`registryEmptyIndex`) | No packages are listed in the index yet. | Index တွင် package မရှိသေးပါ။ | ⚠️ [review] "Index / package" kept in English |
| `assets/studio.js:187` (`registryNoResults`) | No packages match your search. | ရှာဖွေမှုနှင့် ကိုက်ညီသော package မရှိပါ။ | ⚠️ [review] "package" kept in English |
| `assets/studio.js:188` (`registryClearFilters`) | Clear search and filters | ရှာဖွေမှုနှင့် စစ်ထုတ်မှုများကို ရှင်းပါ | ⚠️ [review] "filters" = စစ်ထုတ်မှုများ vs စစ်ပါ in registryKindsAria — pick one; ရှင်းပါ also "explain" (see clear) |
| `assets/studio.js:189` (`registryCount`) | ${total} package(s) / ${shown} of ${total} packages | package ${total} ခု / package ${total} ခုအနက် ${shown} ခု | ⚠️ [review] "package" kept in English; word order natural? |
| `assets/studio.js:222` (`copiedInstall`) | Install command copied. | Install command ကို ကူးယူပြီးပါပြီ။ | ⚠️ [review] "Install command" kept in English |
| `assets/studio.js:223` (`copyInstallFailed`) | Copy failed — select the install command and copy it manually. | ကူးယူ၍ မရပါ။ Install command ကို ရွေးပြီး ကိုယ်တိုင် ကူးယူပါ။ | ⚠️ [review] "Install command" kept in English |
| `assets/studio.js:227` (`syntaxHint`) | Preview syntax check — line ${line}: ${message} | Preview syntax စစ်ဆေးချက် — စာကြောင်း ${line}: ${message} | ⚠️ [review] "Preview syntax" kept in English; message itself stays English |

## 2. `index.html` (2 strings)

| Location | EN | MM | Uncertain? |
| --- | --- | --- | --- |
| `index.html:45` (language toggle button) | (language name) | မြန်မာ | — |
| `index.html:150` (`<noscript>` notice) | Zepa Studio needs JavaScript to run code in your browser. | Zepa Studio ကို သုံးရန် JavaScript လိုအပ်ပါသည်။ | — |

## 3. `assets/zepa-eval.mjs` — example titles & descriptions (24 strings)

Shown in the example picker and description line when MM is selected.

| Location | EN | MM | Uncertain? |
| --- | --- | --- | --- |
| `assets/zepa-eval.mjs:1143` (`hello` title) | Hello | မင်္ဂလာပါ | — |
| `assets/zepa-eval.mjs:1145` (`hello` description) | Say hello and join text with +. | နှုတ်ဆက်ပြီး + ဖြင့် စာသားဆက်ပါ။ | — |
| `assets/zepa-eval.mjs:1156` (`variables` title) | Variables & arithmetic | ကိန်းရှင်နှင့် တွက်ချက်မှု | ⚠️ "variables" = ကိန်းရှင် (maths term) — right for programming? |
| `assets/zepa-eval.mjs:1158` (`variables` description) | Store numbers in variables and do arithmetic. | ကိန်းရှင်ထဲ ဂဏန်းသိမ်းပြီး တွက်ချက်ပါ။ | — |
| `assets/zepa-eval.mjs:1175` (`functions` title) | Functions | ဖန်ရှင်များ | ⚠️ title ဖန်ရှင်များ (transliteration) but description uses English "function"; "recursion" kept in English |
| `assets/zepa-eval.mjs:1177` (`functions` description) | Define reusable functions, including recursion. | ပြန်သုံးနိုင်သော function များ၊ recursion အပါအဝင်။ | ⚠️ title ဖန်ရှင်များ (transliteration) but description uses English "function"; "recursion" kept in English |
| `assets/zepa-eval.mjs:1199` (`if-else` title) | If / else | if / else အခြေအနေ | — |
| `assets/zepa-eval.mjs:1201` (`if-else` description) | Choose a result with if / else. | if / else ဖြင့် ရလဒ်ရွေးပါ။ | — |
| `assets/zepa-eval.mjs:1220` (`loops` title) | Loops | Loop ထပ်လုပ်ခြင်း | ⚠️ "Loop" kept in English in title |
| `assets/zepa-eval.mjs:1222` (`loops` description) | Repeat work with for and while. | for နှင့် while ဖြင့် ထပ်လုပ်ပါ။ | — |
| `assets/zepa-eval.mjs:1237` (`list-map` title) | Lists & maps | List နှင့် Map | ⚠️ "List / Map" kept in English; "keep order/names" = အစဉ်ထိန်း / အမည်ထိန်း natural? |
| `assets/zepa-eval.mjs:1239` (`list-map` description) | Lists keep order; maps keep names. | List က အစဉ်ထိန်းပြီး Map က အမည်ထိန်းသည်။ | ⚠️ "List / Map" kept in English; "keep order/names" = အစဉ်ထိန်း / အမည်ထိန်း natural? |
| `assets/zepa-eval.mjs:1271` (`strings` title) | Strings | စာသားများ | ⚠️ "strings" = စာသားများ (lit. "texts") |
| `assets/zepa-eval.mjs:1273` (`strings` description) | Join words, measure text and search inside it. | စကားလုံးဆက်ခြင်း၊ စာသားအရှည်တိုင်းခြင်းနှင့် ရှာဖွေခြင်း။ | — |
| `assets/zepa-eval.mjs:1285` (`map-iteration` title) | Walking a map | Map ကို လှည့်ကြည့်ခြင်း | ⚠️ "Walking a map" = Map ကို လှည့်ကြည့်ခြင်း (coinage); "key" kept in English |
| `assets/zepa-eval.mjs:1287` (`map-iteration` description) | Visit every key in a map and total the values. | Map ထဲက key တိုင်းကို လှည့်ပြီး တန်ဖိုးပေါင်းပါ။ | — |
| `assets/zepa-eval.mjs:1300` (`safe-divide` title) | Handling bad input | မှားယွင်းသော input ကိုင်တွယ်ခြင်း | ⚠️ "input" kept in English; မစားမီ for "before you divide" (စား = divide/eat) — clear? |
| `assets/zepa-eval.mjs:1302` (`safe-divide` description) | Check before you divide, so bad input gets a clear answer. | မစားမီ စစ်ဆေးပါ၊ မှားသော input က ရှင်းလင်းသော အဖြေရမည်။ | ⚠️ "input" kept in English; မစားမီ for "before you divide" (စား = divide/eat) — clear? |
| `assets/zepa-eval.mjs:1317` (`recursion` title) | Recursion (Fibonacci) | Recursion (Fibonacci) | ⚠️ title kept in English; description uses English "function" |
| `assets/zepa-eval.mjs:1319` (`recursion` description) | A function that calls itself to build the Fibonacci numbers. | Fibonacci ဂဏန်းများ တည်ဆောက်ရန် ကိုယ်တိုင်ပြန်ခေါ်သော function။ | ⚠️ title kept in English; description uses English "function" |
| `assets/zepa-eval.mjs:1334` (`sorting` title) | Sorting a list | List စီခြင်း | ⚠️ "List" kept in English; "sorting" = စီခြင်း |
| `assets/zepa-eval.mjs:1336` (`sorting` description) | Sort numbers by picking the smallest each time. | အသေးဆုံးကို တစ်ခါချင်း ရွေးပြီး ဂဏန်းစီပါ။ | — |
| `assets/zepa-eval.mjs:1360` (`json` title) | JSON | JSON | ⚠️ title kept in English (JSON) |
| `assets/zepa-eval.mjs:1362` (`json` description) | Turn Zepa values into JSON text. | Zepa တန်ဖိုးများကို JSON စာသားအဖြစ် ပြောင်းပါ။ | — |

## 4. `README_MM.md` headings (10)

| Location | EN | MM | Uncertain? |
| --- | --- | --- | --- |
| `README_MM.md:1` | (heading) | Zepa Studio | — |
| `README_MM.md:24` | (heading) | Features | ⚠️ kept in English |
| `README_MM.md:43` | (heading) | မြန်မြန် စတင်နည်း | ⚠️ "Quick start" rendering |
| `README_MM.md:45` | (heading) | Playground ဖွင့်ရန် | — |
| `README_MM.md:49` | (heading) | Template ကနေ project ဆောက်ရန် | — |
| `README_MM.md:62` | (heading) | Test တွေ run ရန် | — |
| `README_MM.md:68` | (heading) | Repository ပုံစံ | ⚠️ "Repository layout" = ပုံစံ (lit. "shape/form") |
| `README_MM.md:80` | (heading) | Links | ⚠️ kept in English |
| `README_MM.md:91` | (heading) | ပါဝင်ကူညီရန် | ⚠️ "Contributing" rendering |
| `README_MM.md:99` | (heading) | License | ⚠️ kept in English |

## Recurring terms needing one decision each

These repeat across strings, so deciding the term once fixes many rows:

1. **subset preview** = အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု — 9 strings (`notice`,
   `badgeSubset`, `noticeLoading`, `noticeWasmFailed`, `supportsSummary`,
   `supportsIntroWasm`, `limitCompiler`, `limitTypes`, `footerNote`).
2. **run** — လည်ပတ် in 8 strings (`tagline`, `notice`, `noticeWasm`,
   `noticeWasmFailed`, `limitCompilerWasm`, `limitTimeoutWasm`,
   `limitCompiler`, `running`) vs English "Run" in 7 (`run`, `editorHint`,
   `ready`, `sharedLoaded`, `noticeLoading`, `noticeWasm`,
   `supportsIntroWasm`). Pick one.
3. **output** = ရလဒ် — 7 strings (`output`, `outputHere`, `noOutput`,
   `finished`, `outputAria`, `timeoutError`, `limitCaps`).
4. **link** = လင့်ခ် (transliteration) — 5 strings.
5. **editor** = ကုဒ် ရေးရန်နေရာ — `skipToEditor`, `editorAria`.
6. **parity** = တူညီမှု — `noticeWasm`, `limitCompilerWasm`.
7. **load/open** = ဖွင့် (lit. "open") — `noticeLoading`, `noticeWasmFailed`,
   `supportsIntroWasm`, `vscodeOpen`, `sharedLoaded`, `badLink`.
8. **playground** kept in English — `supportsSummaryWasm`, `footerNoteWasm`,
   `footerNote`, `timeoutError`, and "Playground" in both titles.
9. **function** — ဖန်ရှင် in the Functions example title, English "function"
   in descriptions and `limitCaps`.
10. **installed** = တပ်ဆင်ထား — `vscodeBody`, `vscodeOpen`.
11. Kept-English values to confirm: `badgeWasm`, `titleSubset`, `titleWasm`,
    example titles `Recursion (Fibonacci)` and `JSON`, README headings
    `Features` / `Links` / `License`.
