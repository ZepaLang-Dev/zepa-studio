# Zepa Studio

[English](README.md)

Zepa Studio ဆိုတာ **Zepa** (`.zp`) ကို browser ထဲမှာ စမ်းသုံးဖို့၊ template
[review] တွေကနေ Zepa project အသစ် စဖို့နဲ့ Zepa package တွေ ရှာဖွေဖို့
နေရာပါ။

> **အခြေအနေ (2027-01-02) — WASM Playground [review] ဖွင့်ထားပါပြီ၊ registry mirror resync လုပ်ပြီး [review]**
>
> Browser Playground မှာ Run နှိပ်လိုက်ရင် **WebAssembly အဖြစ်
> ပြောင်းထားတဲ့ တကယ့် Zepa evaluator [review]** ကို browser ထဲမှာပဲ
> လည်ပတ်စေပါတယ် (badge [review]: "WASM compiler") —
> https://zepalang-dev.github.io/zepa-studio/
> ပရိုဂရမ်တွေကို Web Worker [review] ထဲမှာ ၅ စက္ကန့် အချိန်ကန့်သတ်ချက်နဲ့
> လည်ပတ်စေပါတယ်။ WASM bundle [review] ကို ဖွင့်၍ မရပါက စာမျက်နှာသည်
> အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု [review] evaluator သို့ ပြန်သွားပြီး
> banner [review] မှာ အဲဒီအတိုင်း ဖော်ပြပါတယ် — အစစ်မဟုတ်တာကို
> အစစ်လို့ မပြောပါ။
>
> `zepa new --template hello|cli|api|library` က CLI ထဲမှာ ရှိပါပြီ။
> WASM bundle ကို CI/Pages က Zepa **v2.15.0** pin [review] မှ ဆောက်ပါတယ်
> [review]။ Package registry ကို ဖွင့်ထားပါပြီ
> (https://zepalang-dev.github.io/zepa-packages/index.json): official
> package ၇၉ ခု (web 0.3.0 နဲ့ auth 0.2.0 [review]၊ နှစ်ခုလုံး Zepa
> >=2.15.0 လိုပါတယ် [review]၊ ကျန် ၇၇ ခု 0.1.0) ကို
> `zepa add <name>` ဖြင့် install လုပ်နိုင်ပါတယ်။ Playground ရဲ့
> Packages အပိုင်းသည် ထို ၇၉ ခုလုံးကို ကြည့်ရှုရန် mirror ဖြစ်ပြီး
> starter၊ samples၊ SDK နဲ့ tool repository ၉ ခုလည်း ပါဝင်ပါတယ်
> (entry ၈၈ ခု)။
>
> ကြေညာချက်: https://github.com/hidecard/zepa/discussions/48
>
> တကယ့် language အတွက် language repository ကို ကြည့်ပါ:
> https://github.com/hidecard/zepa

> မှတ်ချက်: `[review]` လို့ မှတ်ထားတဲ့ နည်းပညာဝေါဟာရတွေက native
> စစ်ဆေးမှု လိုအပ်နေဆဲ ဖြစ်ပါတယ် (ကြည့်ပါ:
> [`docs/MM_REVIEW.md`](docs/MM_REVIEW.md))။ အတည်ပြုပြီးရင်
> အမှတ်အသားတွေကို ဖြုတ်နိုင်ပါတယ်။

## Features

- **Playground [review]** — browser ထဲမှာ Zepa (`.zp`) ကုဒ် ရေးပြီး
  evaluator အစစ် (WASM) ကို လည်ပတ်နိုင်ပါတယ်။ Indentation block တွေ၊
  `say`၊ `fn`၊ `let`၊ `for`၊ `if`/`else` ပုံစံ ကုဒ်တွေက official
  docs နဲ့ ဥပမာတွေက လာပါတယ်။
- **ဥပမာများ** — ဖွင့်ပြီး ပြင်၊ run လို့ ရတဲ့ နမူနာ ပရိုဂရမ် ၁၈ ခု
  ပါပါတယ် (ခေါင်းစဉ်နဲ့ ရှင်းလင်းချက်တွေ English + မြန်မာ)။ တစ်ခုချင်းစီကို
  evaluator အစစ်နဲ့ တူညီမှု [review] စစ်ဆေးထားပါတယ်။
- **VS Code လင့်ခ်** — Marketplace ပေါ်က ZepaLang for VS Code extension
  သို့ လင့်ခ်ချိတ်ထားတဲ့ card [review] ပါပါတယ် ("Open in VS Code"
  deep link [review] အပါအဝင်)။ ဘာတွေ ထပ်ရမလဲနဲ့ language-server
  feature တွေအတွက် `zepa` binary တပ်ဆင်ထားရန် လိုအပ်ကြောင်း
  ရှင်းပြထားပါတယ်။
- **မျှဝေလင့်ခ်** — ကိုယ့် Playground ကုဒ်ကို လင့်ခ်နဲ့ မျှဝေနိုင်ပါတယ်။
  `.zp` file အဖြစ်လည်း ဒေါင်းလုဒ် လုပ်နိုင်ပါတယ်။
- **Embed [review] (`?embed=1`)** — Playground ကို တခြား စာမျက်နှာထဲမှာ
  iframe [review] နဲ့ ထည့်သုံးနိုင်ပါတယ်။ Navigation လင့်ခ်တွေ၊
  VS Code card၊ registry နဲ့ footer ကို ဖျောက်ထားပြီး ကုဒ်
  ရေးရန်နေရာ [review]၊ Run နဲ့ ရလဒ် [review] ပဲ ပြပါတယ်။
  မျှဝေလင့်ခ် (`#code=...`) နဲ့လည်း အတူ သုံးလို့ ရပြီး EN/MM
  ပြောင်းလဲနိုင်ဆဲ ဖြစ်ပါတယ် (`?lang=mm` နဲ့ စတင်ဘာသာစကားကိုလည်း
  သတ်မှတ်နိုင်ပါတယ်)။ နမူနာ ကုဒ်ကို [English README](README.md#embed-the-playground)
  မှာ ကြည့်ပါ။
- **Templates [review] + generator (ယာယီ)** — [`templates/`](templates/)
  ထဲမှာ project template တွေ ရှိပြီး၊ template ကနေ project အသစ်
  ဆောက်ပေးတဲ့ Node generator သေးသေးလေး `tools/zepa-new.mjs`
  ရှိပါတယ်။ `zepa new --template hello|cli|api|library` က Zepa CLI
  ထဲမှာလည်း ရှိပါပြီ။ CLI command ရဲ့ သတ်မှတ်ချက်ကို
  [`docs/ZEPA_NEW_SPEC.md`](docs/ZEPA_NEW_SPEC.md) မှာ ကြည့်နိုင်ပါတယ်။
- **Package registry** — live registry
  (https://zepalang-dev.github.io/zepa-packages/index.json) မှာ official
  package ၇၉ ခု (web 0.3.0 နဲ့ auth 0.2.0 [review]၊ နှစ်ခုလုံး Zepa
  >=2.15.0 လိုပါတယ် [review]၊ ကျန် ၇၇ ခု 0.1.0) ရှိပြီး Zepa CLI
  ဖြင့် install လုပ်နိုင်ပါတယ်: `zepa add <name>`။
  [`registry/`](registry/) ထဲမှာ ထို ၇၉ ခုလုံးကို လက်နဲ့ ထိန်းသိမ်းတဲ့
  browse mirror နဲ့အတူ starter၊ samples၊ SDK နဲ့ tool repository
  ၉ ခု (entry ၈၈ ခု) ရှိပါတယ်။
  Playground စာမျက်နှာမှာ ရှာဖွေပြီး ကြည့်ရှုနိုင်ပြီး registry package
  card တွေမှာ version နဲ့ install hint ပြပါတယ်။
  [`registry/README_MM.md`](registry/README_MM.md) ကို ကြည့်ပါ။

## မြန်မြန် စတင်နည်း

### Playground ဖွင့်ရန်

https://zepalang-dev.github.io/zepa-studio/

### Template ကနေ project ဆောက်ရန်

Zepa CLI နဲ့:

```sh
zepa new --template hello
```

ဒါမှမဟုတ် ဒီ repository ကနေ (Node.js 18 ဒါမှမဟုတ် အသစ်ပိုတဲ့
version လိုပါတယ်):

```sh
node tools/zepa-new.mjs --list
```

ဒါက ရနိုင်တဲ့ template တွေကို စာရင်းပြပေးပါတယ်။ Template တစ်ခုကနေ
project ဆောက်ဖို့ generator ရဲ့ help ကို ကြည့်ပါ
(`node tools/zepa-new.mjs --help`)။

### Test တွေ run ရန်

```sh
npm test
```

## Repository ပုံစံ

| Path | ဘာရှိလဲ |
| --- | --- |
| `index.html`, `assets/` | Playground web page (WASM loader [review]၊ အစိတ်အပိုင်း အစမ်းကြည့်ရှုမှု fallback [review]၊ ဥပမာများ၊ မျှဝေလင့်ခ်၊ embed mode [review])။ `assets/wasm/` ထဲက bundle ကို CI က ဆောက်ပြီး commit မလုပ်ပါ။ |
| `templates/` | Zepa project အသစ်တွေအတွက် project template များ။ |
| `tools/` | `zepa-new.mjs` — ယာယီ project generator။ |
| `registry/` | Browse-mirror package registry index (entry ၈၈ ခု: registry package ၇၉ + repository ၉)၊ schema နဲ့ တင်သွင်းနည်း လမ်းညွှန်။ |
| `docs/` | Roadmap၊ `zepa new` CLI specification နဲ့ မြန်မာဘာသာ စစ်ဆေးရန် စာရင်း။ |
| `tests/` | Node test suite (`npm test`)၊ WASM တူညီမှု စစ်ဆေးချက်များ အပါအဝင်။ |
| `.github/workflows/` | CI နဲ့ GitHub Pages deployment။ |

## Links

- Playground: https://zepalang-dev.github.io/zepa-studio/
- ကြေညာချက် (Discussion #48):
  https://github.com/hidecard/zepa/discussions/48
- Zepa documentation: https://zepalang-dev.github.io/Zepa-Docs/
- Zepa language repository: https://github.com/hidecard/zepa
- ZepaLang-Dev organization: https://github.com/ZepaLang-Dev
- VS Code extension (ZepaLang for VS Code):
  https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support
- Registry လမ်းညွှန်: [`registry/README_MM.md`](registry/README_MM.md)
- Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md)

## ပါဝင်ကူညီရန်

[`CONTRIBUTING.md`](CONTRIBUTING.md) ကို ကြည့်ပါ။ စည်းကမ်း နှစ်ခု
အရေးအကြီးဆုံးပါ။ ဥပမာတွေမှာ official docs ဒါမှမဟုတ် official
ဥပမာတွေကနေ စစ်ဆေးထားတဲ့ syntax ပဲ သုံးရပါမယ်။ ဒီ repository ထဲက
ဘာကမှ Playground က တကယ့် compiler ဖြစ်တယ်လို့ WASM bundle ကို
တကယ် ဖွင့်လို့ရပြီး စစ်ဆေးမှု အောင်မှသာ ပြောရပါမယ် — စာမျက်နှာက
ကိုယ့်အခြေအနေကို ကိုယ်တိုင် ဖော်ပြသလို စာရွက်စာတမ်းတွေလည်း
အဲဒီအတိုင်း ရိုးသားရပါမယ်။

## License

MIT © 2026 Arkar Yan။ [`LICENSE`](LICENSE) ကို ကြည့်ပါ။
