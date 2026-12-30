# Announcement — Zepa Studio WASM Playground (ready to post)

Drafts only — nothing here has been posted. Pick one variant, copy the block,
post it. Facts are limited to what is verified: WASM Playground live (WASM v2.14), real
evaluator in the browser, subset-preview fallback if the WASM bundle fails to
load, 18 examples, 5-second Worker timeout, `zepa new --template
hello|cli|api|library|web`, registry index (88 entries; web 0.2.0; install with `zepa add`),
test suite including WASM parity checks passing 114/114. No user counts or
other stats are claimed.

Myanmar versions: uncertain technical terms are marked `[review]` inline for
Smith's native check before posting — delete the markers once approved.

---

## 1. GitHub Discussion — English (long)

```markdown
# Zepa Studio: the real Zepa evaluator now runs in your browser (WASM)

The Zepa Studio Playground is live, and Run now executes the real Zepa
evaluator compiled to WebAssembly — in your browser, with nothing to install:

**Try it: https://zepalang-dev.github.io/zepa-studio/**

## What's in it

- **Real evaluator, honestly labelled.** When the WASM bundle loads and
  passes its smoke test, the page labels itself "WASM compiler" and Run uses
  the real evaluator. If the bundle cannot load, the page falls back to a
  small subset-preview evaluator and the banner says so — it never claims to
  be running the real thing when it isn't.
- **18 built-in examples** you can load, edit, and run, with English and
  Myanmar titles and descriptions.
- **Safe to experiment.** Programs run in a Web Worker with a 5-second time
  limit. A program that runs longer (for example an infinite loop) is
  stopped and reported, and the page stays responsive.
- **Share and save.** Copy a share link that carries your code, or download
  it as a `.zp` file.
- **Parity-checked.** The test suite, including WASM parity checks against
  the real evaluator, passes 114/114. Parity coverage is still being
  expanded, so for important code, still check with the real `zepa`
  compiler too.

## Also landed: `zepa new`

You can now start a new Zepa project from a template:

    zepa new --template hello
    zepa new --template cli
    zepa new --template api
    zepa new --template library

## Registry: static index for now

The package registry is currently a static, hand-maintained index of real
Zepa repositories. There is no registry backend and install with `zepa add` (88 entries; web 0.2.0) —
that part is still to come, and we would rather say so plainly than pretend
otherwise.

## Links

- Playground: https://zepalang-dev.github.io/zepa-studio/
- Documentation: https://zepalang-dev.github.io/Zepa-Docs/
- Zepa Studio repository: https://github.com/ZepaLang-Dev/zepa-studio
- VS Code extension (ZepaLang for VS Code):
  https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support

Try an example, break something, and tell us what you find. Bug reports and
example ideas are welcome in the repository.
```

## 2. GitHub Discussion — Myanmar (long)

```markdown
# Zepa Studio: တကယ့် Zepa evaluator ကို browser ထဲမှာ run လို့ ရပါပြီ (WASM)

Zepa Studio Playground ကို ဖွင့်ထားပါပြီ။ Run နှိပ်လိုက်ရင် WebAssembly
အဖြစ် ပြောင်းထားတဲ့ တကယ့် Zepa evaluator [review] ကို browser ထဲမှာပဲ
လည်ပတ်စေပါတယ်။ ဘာမှ တပ်ဆင်စရာ မလိုပါ။

**စမ်းကြည့်ရန်: https://zepalang-dev.github.io/zepa-studio/**

## ဘာတွေ ပါလဲ

- **Evaluator အစစ်၊ ရိုးရိုးသားသား ဖော်ပြထားပါတယ်။** WASM bundle [review]
  ကို ဖွင့်လို့ရပြီး စစ်ဆေးမှု အောင်ရင် စာမျက်နှာမှာ "WASM compiler" လို့
  ပြပြီး Run က evaluator အစစ်ကို သုံးပါတယ်။ Bundle ကို ဖွင့်လို့ မရရင်
  အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု [review] evaluator သို့ ပြန်သွားပြီး
  banner [review] မှာ အဲဒီအတိုင်း ဖော်ပြပါတယ်။ အစစ်မဟုတ်တာကို
  အစစ်လို့ မပြောပါ။
- **ဥပမာ ၁၈ ခု** ပါပါတယ်။ ဖွင့်ပြီး ပြင်၊ run လို့ ရပြီး ခေါင်းစဉ်နဲ့
  ရှင်းလင်းချက်တွေကို English နဲ့ မြန်မာ နှစ်မျိုးလုံး ပေးထားပါတယ်။
- **စိတ်ချလက်ချ စမ်းနိုင်ပါတယ်။** ပရိုဂရမ်တွေကို Web Worker [review]
  ထဲမှာ ၅ စက္ကန့် အချိန်ကန့်သတ်ချက်နဲ့ လည်ပတ်စေပါတယ်။ ထို့ထက် ကြာတဲ့
  ပရိုဂရမ် (ဥပမာ အဆုံးမရှိ loop [review]) ကို ရပ်ပြီး အသိပေးပါတယ်။
  စာမျက်နှာကတော့ ဆက်သုံးလို့ ရနေပါတယ်။
- **မျှဝေဖို့နဲ့ သိမ်းဖို့။** ကိုယ့်ကုဒ်ပါတဲ့ မျှဝေလင့်ခ်ကို ကူးယူနိုင်သလို
  `.zp` file အဖြစ်လည်း ဒေါင်းလုဒ် လုပ်နိုင်ပါတယ်။
- **တူညီမှုကို စစ်ဆေးထားပါတယ် [review]။** WASM တူညီမှု စစ်ဆေးချက်တွေ
  အပါအဝင် test အားလုံး 114/114 အောင်ပါတယ်။ တူညီမှု စစ်ဆေးချက်တွေကို
  ဆက်တိုးချဲ့နေဆဲမို့ အရေးကြီးတဲ့ ကုဒ်ကိုတော့ တကယ့် `zepa` compiler
  နဲ့လည်း စစ်ဆေးပါ။

## `zepa new` လည်း ရပါပြီ

Template [review] ကနေ Zepa project အသစ် စလို့ ရပါပြီ။

    zepa new --template hello
    zepa new --template cli
    zepa new --template api
    zepa new --template library

## Registry [review]: လောလောဆယ် static index [review] သာ

Package registry က လောလောဆယ် တကယ်ရှိတဲ့ Zepa repository တွေရဲ့
လက်နဲ့ ထိန်းသိမ်းတဲ့ static index သာ ဖြစ်ပါတယ်။ Registry backend
လည်း မရှိသေးပါ၊ install command လည်း မရှိသေးပါ။ အဲဒီအပိုင်းက
နောက်မှ လာမှာမို့ မရှိသေးတာကို မရှိသေးဘူးလို့ပဲ ရှင်းရှင်း ပြောပါတယ်။

## လင့်ခ်များ

- Playground [review]: https://zepalang-dev.github.io/zepa-studio/
- Documentation: https://zepalang-dev.github.io/Zepa-Docs/
- Zepa Studio repository: https://github.com/ZepaLang-Dev/zepa-studio
- VS Code extension (ZepaLang for VS Code):
  https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support

ဥပမာတစ်ခုကို စမ်းကြည့်ပြီး တွေ့တာရှိရင် ပြောပြပါ။ Bug အစီရင်ခံတာနဲ့
ဥပမာ အကြံပြုတာတွေကို repository မှာ ကြိုဆိုပါတယ်။
```

## 3. Facebook / Telegram — English (short)

```markdown
Zepa Studio is live: write and run Zepa (.zp) in your browser — the real
Zepa evaluator, compiled to WebAssembly, with nothing to install.

Try it: https://zepalang-dev.github.io/zepa-studio/

18 built-in examples (English + Myanmar), share links, .zp download, and a
5-second Worker time limit so an infinite loop can't freeze the page. If
the WASM bundle can't load, the page falls back to a subset preview and
says so in the banner.

Also landed: `zepa new --template hello|cli|api|library|web` for starting a
project from a template. The package registry is a static index for now —
install with `zepa add` (88 entries; web 0.2.0).

Docs: https://zepalang-dev.github.io/Zepa-Docs/
Repo: https://github.com/ZepaLang-Dev/zepa-studio
VS Code extension: https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support
```

## 4. Facebook / Telegram — Myanmar (short)

```markdown
Zepa Studio ကို ဖွင့်ထားပါပြီ။ Zepa (.zp) ကုဒ်ကို browser ထဲမှာ ရေးပြီး
run လို့ ရပါတယ် — WebAssembly အဖြစ် ပြောင်းထားတဲ့ တကယ့် Zepa
evaluator [review] ဖြစ်ပြီး ဘာမှ တပ်ဆင်စရာ မလိုပါ။

စမ်းကြည့်ရန်: https://zepalang-dev.github.io/zepa-studio/

ဥပမာ ၁၈ ခု (English + မြန်မာ)၊ မျှဝေလင့်ခ်၊ .zp ဒေါင်းလုဒ် ပါပါတယ်။
အဆုံးမရှိ loop [review] က စာမျက်နှာကို ရပ်မသွားအောင် Web Worker
[review] မှာ ၅ စက္ကန့် အချိန်ကန့်သတ်ချက် ထားပါတယ်။ WASM bundle
[review] ကို ဖွင့်လို့ မရရင် အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု [review] သို့
ပြန်သွားပြီး banner [review] မှာ အဲဒီအတိုင်း ပြပါတယ်။

Template [review] ကနေ project စဖို့ `zepa new --template
hello|cli|api|library|web` လည်း ရပါပြီ။ Package registry [review] က
လောလောဆယ် static index [review] သာ ဖြစ်ပြီး install command
မရှိသေးပါ။

Docs: https://zepalang-dev.github.io/Zepa-Docs/
Repo: https://github.com/ZepaLang-Dev/zepa-studio
VS Code extension: https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support
```
