# Zepa Studio

[English](README.md)

Zepa Studio ဆိုတာ **Zepa** (`.zp`) ကို browser ထဲမှာ စမ်းသုံးဖို့၊ template
တွေကနေ Zepa project အသစ် စဖို့နဲ့ Zepa package တွေ ရှာဖွေဖို့ နေရာပါ။

> **V1 အခြေအနေ — ကျေးဇူးပြုပြီး ဖတ်ပါ**
>
> V1 မှာ browser Playground က **subset preview evaluator** ကို သုံးပါတယ်။
> တကယ့် Zepa compiler မဟုတ်ပါ။ Browser ထဲမှာ language ကို မြန်မြန်
> စမ်းနိုင်အောင် Zepa ရဲ့ အစိတ်အပိုင်းတစ်ခုကိုပဲ နားလည်ပါတယ်။ ဒါက compiler
> မဟုတ်တဲ့အတွက် preview မှာ run လို့ ရတဲ့ code က တကယ့် `zepa` toolchain
> မှာလည်း အတူတူ အလုပ်လုပ်မယ်လို့ အာမမခံနိုင်ပါ။ ပြောင်းပြန်လည်း
> အတူတူပါပဲ။
>
> တကယ့် Zepa compiler ကို browser ထဲမှာ run နိုင်အောင် (WebAssembly အဖြစ်
> compile လုပ်ပြီး) လုပ်ဖို့ [roadmap](docs/ROADMAP.md) ထဲမှာ ရှိပါတယ်။
> V1 မှာ မပါသေးပါ။ ရက်စွဲ အတိအကျ ကတိမပေးထားပါ။
>
> တကယ့် language အတွက် language repository ကို ကြည့်ပါ:
> https://github.com/hidecard/zepa

## Features

- **Playground** — browser ထဲမှာ Zepa (`.zp`) code ရေးပြီး subset preview
  evaluator နဲ့ run နိုင်ပါတယ်။ Indentation block တွေ၊ `say`၊ `fn`၊ `let`၊
  `for`၊ `if`/`else` ပုံစံ code တွေက official docs နဲ့ example တွေက
  လာပါတယ်။
- **Examples** — ဖွင့်ပြီး ပြင်၊ run လို့ ရတဲ့ နမူနာ program တွေ ပါပါတယ်။
- **Share link** — ကိုယ့် Playground code ကို link နဲ့ မျှဝေနိုင်ပါတယ်။
- **Templates + generator (ယာယီ)** — [`templates/`](templates/) ထဲမှာ
  project template တွေ ရှိပြီး၊ template ကနေ project အသစ် ဆောက်ပေးတဲ့
  Node generator သေးသေးလေး `tools/zepa-new.mjs` ရှိပါတယ်။ ဒါက ယာယီ
  ဖြေရှင်းချက်ပါ။ `zepa new` က Zepa CLI ထဲမှာ မရှိသေးပါ။ စီစဉ်ထားတဲ့
  CLI command ကို [`docs/ZEPA_NEW_SPEC.md`](docs/ZEPA_NEW_SPEC.md) မှာ
  သတ်မှတ်ထားပါတယ်။
- **Registry index** — [`registry/`](registry/) ထဲမှာ တကယ်ရှိတဲ့ Zepa
  repository တွေရဲ့ static index ရှိပါတယ်။ လက်နဲ့ ထိန်းသိမ်းပါတယ်။
  V1 မှာ registry backend မရှိပါ၊ install command လည်း မရှိပါ။
  [`registry/README_MM.md`](registry/README_MM.md) ကို ကြည့်ပါ။

## မြန်မြန် စတင်နည်း

### Playground ဖွင့်ရန်

https://zepalang-dev.github.io/zepa-studio/

### Template ကနေ project ဆောက်ရန်

Node.js 18 ဒါမှမဟုတ် အသစ်ပိုတဲ့ version လိုပါတယ်။ ဒီ repository ကို clone
လုပ်ထားတဲ့ နေရာကနေ:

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
| `index.html`, `assets/` | Playground web page (subset preview evaluator၊ examples၊ share link)။ |
| `templates/` | Zepa project အသစ်တွေအတွက် project template များ။ |
| `tools/` | `zepa-new.mjs` — ယာယီ project generator။ |
| `registry/` | Static package registry index၊ schema နဲ့ တင်သွင်းနည်း လမ်းညွှန်။ |
| `docs/` | Roadmap နဲ့ `zepa new` CLI specification။ |
| `tests/` | Node test suite (`npm test`)။ |
| `.github/workflows/` | CI နဲ့ GitHub Pages deployment။ |

## Links

- Playground: https://zepalang-dev.github.io/zepa-studio/
- Zepa documentation: https://zepalang-dev.github.io/Zepa-Docs/
- Zepa language repository: https://github.com/hidecard/zepa
- ZepaLang-Dev organization: https://github.com/ZepaLang-Dev
- VS Code extension (ZepaLang for VS Code):
  https://marketplace.visualstudio.com/items?itemName=ArkarYan.zaplang-support
- Registry လမ်းညွှန်: [`registry/README_MM.md`](registry/README_MM.md)
- Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md)

## ပါဝင်ကူညီရန်

[`CONTRIBUTING.md`](CONTRIBUTING.md) ကို ကြည့်ပါ။ စည်းကမ်း နှစ်ခု အရေးအကြီးဆုံးပါ။
Example တွေမှာ official docs ဒါမှမဟုတ် official example တွေကနေ
စစ်ဆေးထားတဲ့ syntax ပဲ သုံးရပါမယ်။ ဒီ repository ထဲက ဘာကမှ Playground က
တကယ့် compiler ဖြစ်တယ်လို့၊ ဒါမှမဟုတ် WebAssembly support ရှိပြီးသားလို့
မပြောရပါ။

## License

MIT © 2026 Arkar Yan။ [`LICENSE`](LICENSE) ကို ကြည့်ပါ။
