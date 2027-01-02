# Zepa Package Registry (Studio browse mirror)

[English](README.md)

ဒီ folder ထဲမှာ Zepa package registry အတွက် Zepa Studio browse-mirror
index ရှိပါတယ်။

## ဒါက ဘာလဲ

- **Live package registry** ကို zepa-packages repository ကနေ ပေးထားပါတယ်:
  https://zepalang-dev.github.io/zepa-packages/index.json — official
  package ၇၉ ခု (web 0.3.0 နဲ့ auth 0.2.0 [review]၊ နှစ်ခုလုံး Zepa
  >=2.15.0 လိုပါတယ် [review]၊ ကျန် ၇၇ ခု 0.1.0) ရှိပါတယ်။
  Zepa CLI ဖြင့် install လုပ်နိုင်ပါတယ်: `zepa add <name>`
  (ဥပမာ `zepa add csv`)။ CLI မှာ `zepa search` နဲ့ `zepa info` လည်း
  ရှိပါတယ်။
- **Browse mirror** တစ်ခုပါ။ လက်နဲ့ ထိန်းသိမ်းတဲ့ JSON file တစ်ခုဖြစ်တဲ့
  [`index.json`](index.json) ထဲမှာ ထို registry package ၇၉ ခုလုံး
  (အမည်၊ ဖော်ပြချက်၊ version နဲ့ Zepa လိုအပ်ချက်တို့ကို 2027-01-02 မှာ
  live index ကနေ စစ်ဆေးထားပါတယ် [review]) နဲ့အတူ starter၊ samples၊
  SDK နဲ့ tool repository ၉ ခု — စုစုပေါင်း entry ၈၈ ခု
  စာရင်းပြုထားပါတယ်။ Playground
  စာမျက်နှာမှာ ရှာဖွေပြီး အမျိုးအစားဖြင့် စစ်ထုတ်ကြည့်ရှုနိုင်ပါတယ်။
- **Schema** တစ်ခုပါ။ [`schema.json`](schema.json) (JSON Schema, draft 2020-12)
  က index နဲ့ package entry တစ်ခုချင်းစီရဲ့ ပုံစံကို သတ်မှတ်ထားပါတယ်။

## မဟုတ်တာတွေ

- ဒီ folder သည် **registry ကိုယ်တိုင် မဟုတ်ပါ** — install လုပ်ခြင်းကို
  CLI ကနေ အထက်ပါ live registry ဖြင့် လုပ်ပါတယ်။ Studio index က
  ကြည့်ရှုရန်အတွက်သာ mirror လုပ်ထားသဖြင့် registry release အသစ်
  ထွက်လျှင် pull request ဖြင့် update မလုပ်မီ နောက်ကျနိုင်ပါတယ်။
- Starter၊ samples၊ SDK နဲ့ tool entry တွေကို `zepa add` ဖြင့် install
  လုပ်၍ **မရပါ**။ Repository link ကို ဖွင့်ပြီး အဲဒီ repository ရဲ့
  ညွှန်ကြားချက်အတိုင်း လုပ်ပါ။ `version` နဲ့ `zepa` နှစ်ခုလုံး ပါတဲ့
  entry တွေသာ registry package ဖြစ်ပါတယ်။
- **Download အရေအတွက်၊ rating၊ လူကြိုက်များမှု ကိန်းဂဏန်းတွေ မရှိပါ။**
  Entry တွေထဲမှာ အဲဒီကိန်းဂဏန်းတွေကို လုပ်ကြံထည့်ခွင့် မရှိပါ။

## လက်ရှိ entry များ

Index ထဲမှာ လက်ရှိ official entry ၈၈ ခု ရှိပါတယ် — repository ၉ ခုနဲ့ live-registry package ၇၉ ခု (2027-01-02 resync [review]):

| Name | Kind | Repository |
| --- | --- | --- |
| `zepa-starter` | starter | https://github.com/ZepaLang-Dev/zepa-starter |
| `zepa-samples` | samples | https://github.com/ZepaLang-Dev/zepa-samples |
| `zepa-packages` | collection | https://github.com/ZepaLang-Dev/zepa-packages |
| `zepa-grammar` | tool | https://github.com/ZepaLang-Dev/zepa-grammar |
| `zepa-sdk-go` | library | https://github.com/ZepaLang-Dev/zepa-sdk-go |
| `zepa-sdk-js` | library | https://github.com/ZepaLang-Dev/zepa-sdk-js |
| `zepa-sdk-python` | library | https://github.com/ZepaLang-Dev/zepa-sdk-python |
| `zepa-sdk-rust` | library | https://github.com/ZepaLang-Dev/zepa-sdk-rust |
| `zepa-vscode-extension` | tool | https://github.com/ZepaLang-Dev/zepa-vscode-extension |

Registry library package များ (repository က အားလုံးအတွက်
https://github.com/ZepaLang-Dev/zepa-packages ဖြစ်ပါတယ်):

| Name | Kind | Version | Zepa | Install |
| --- | --- | --- | --- | --- |
| `ai` | library | 0.1.0 | >=2.13.0 | `zepa add ai` |
| `android` | library | 0.1.0 | >=2.13.0 | `zepa add android` |
| `auth` | library | 0.2.0 | >=2.15.0 | `zepa add auth` |
| `ble` | library | 0.1.0 | >=2.13.0 | `zepa add ble` |
| `cache` | library | 0.1.0 | >=2.13.0 | `zepa add cache` |
| `cli` | library | 0.1.0 | >=2.13.0 | `zepa add cli` |
| `collections` | library | 0.1.0 | >=2.13.0 | `zepa add collections` |
| `color` | library | 0.1.0 | >=2.13.0 | `zepa add color` |
| `cookies` | library | 0.1.0 | >=2.13.0 | `zepa add cookies` |
| `cors` | library | 0.1.0 | >=2.13.0 | `zepa add cors` |
| `cron` | library | 0.1.0 | >=2.13.0 | `zepa add cron` |
| `csv` | library | 0.1.0 | >=2.13.0 | `zepa add csv` |
| `dataset` | library | 0.1.0 | >=2.13.0 | `zepa add dataset` |
| `datetime` | library | 0.1.0 | >=2.13.0 | `zepa add datetime` |
| `diff` | library | 0.1.0 | >=2.13.0 | `zepa add diff` |
| `encoding` | library | 0.1.0 | >=2.13.0 | `zepa add encoding` |
| `env` | library | 0.1.0 | >=2.13.0 | `zepa add env` |
| `faker` | library | 0.1.0 | >=2.13.0 | `zepa add faker` |
| `geo` | library | 0.1.0 | >=2.13.0 | `zepa add geo` |
| `geojson` | library | 0.1.0 | >=2.13.0 | `zepa add geojson` |
| `glob` | library | 0.1.0 | >=2.13.0 | `zepa add glob` |
| `headers` | library | 0.1.0 | >=2.13.0 | `zepa add headers` |
| `html` | library | 0.1.0 | >=2.13.0 | `zepa add html` |
| `http` | library | 0.1.0 | >=2.13.0 | `zepa add http` |
| `i18n` | library | 0.1.0 | >=2.13.0 | `zepa add i18n` |
| `ini` | library | 0.1.0 | >=2.13.0 | `zepa add ini` |
| `ios` | library | 0.1.0 | >=2.13.0 | `zepa add ios` |
| `iot` | library | 0.1.0 | >=2.13.0 | `zepa add iot` |
| `json` | library | 0.1.0 | >=2.12.0 | `zepa add json` |
| `jwt` | library | 0.1.0 | >=2.13.0 | `zepa add jwt` |
| `log` | library | 0.1.0 | >=2.12.0 | `zepa add log` |
| `markdown` | library | 0.1.0 | >=2.13.0 | `zepa add markdown` |
| `math` | library | 0.1.0 | >=2.13.0 | `zepa add math` |
| `mime` | library | 0.1.0 | >=2.13.0 | `zepa add mime` |
| `ml` | library | 0.1.0 | >=2.13.0 | `zepa add ml` |
| `modbus` | library | 0.1.0 | >=2.13.0 | `zepa add modbus` |
| `money` | library | 0.1.0 | >=2.13.0 | `zepa add money` |
| `mongodb` | library | 0.1.0 | >=2.13.0 | `zepa add mongodb` |
| `mqtt` | library | 0.1.0 | >=2.13.0 | `zepa add mqtt` |
| `mysql` | library | 0.1.0 | >=2.13.0 | `zepa add mysql` |
| `nlp` | library | 0.1.0 | >=2.13.0 | `zepa add nlp` |
| `nmea` | library | 0.1.0 | >=2.13.0 | `zepa add nmea` |
| `oauth` | library | 0.1.0 | >=2.13.0 | `zepa add oauth` |
| `openapi` | library | 0.1.0 | >=2.13.0 | `zepa add openapi` |
| `orm` | library | 0.1.0 | >=2.13.0 | `zepa add orm` |
| `ota` | library | 0.1.0 | >=2.13.0 | `zepa add ota` |
| `pagination` | library | 0.1.0 | >=2.13.0 | `zepa add pagination` |
| `password` | library | 0.1.0 | >=2.13.0 | `zepa add password` |
| `path` | library | 0.1.0 | >=2.13.0 | `zepa add path` |
| `phone` | library | 0.1.0 | >=2.13.0 | `zepa add phone` |
| `postgres` | library | 0.1.0 | >=2.13.0 | `zepa add postgres` |
| `prompt` | library | 0.1.0 | >=2.13.0 | `zepa add prompt` |
| `push` | library | 0.1.0 | >=2.13.0 | `zepa add push` |
| `qr` | library | 0.1.0 | >=2.13.0 | `zepa add qr` |
| `queue` | library | 0.1.0 | >=2.13.0 | `zepa add queue` |
| `rag` | library | 0.1.0 | >=2.13.0 | `zepa add rag` |
| `redis` | library | 0.1.0 | >=2.13.0 | `zepa add redis` |
| `rest` | library | 0.1.0 | >=2.13.0 | `zepa add rest` |
| `retry` | library | 0.1.0 | >=2.13.0 | `zepa add retry` |
| `router` | library | 0.1.0 | >=2.13.0 | `zepa add router` |
| `rss` | library | 0.1.0 | >=2.13.0 | `zepa add rss` |
| `s3` | library | 0.1.0 | >=2.13.0 | `zepa add s3` |
| `semver` | library | 0.1.0 | >=2.13.0 | `zepa add semver` |
| `seo` | library | 0.1.0 | >=2.13.0 | `zepa add seo` |
| `slug` | library | 0.1.0 | >=2.13.0 | `zepa add slug` |
| `sqlite` | library | 0.1.0 | >=2.13.0 | `zepa add sqlite` |
| `stats` | library | 0.1.0 | >=2.13.0 | `zepa add stats` |
| `template` | library | 0.1.0 | >=2.13.0 | `zepa add template` |
| `terminal` | library | 0.1.0 | >=2.13.0 | `zepa add terminal` |
| `test` | library | 0.1.0 | >=2.12.0 | `zepa add test` |
| `text` | library | 0.1.0 | >=2.13.0 | `zepa add text` |
| `toml` | library | 0.1.0 | >=2.13.0 | `zepa add toml` |
| `units` | library | 0.1.0 | >=2.13.0 | `zepa add units` |
| `url` | library | 0.1.0 | >=2.13.0 | `zepa add url` |
| `validate` | library | 0.1.0 | >=2.13.0 | `zepa add validate` |
| `web` | library | 0.3.0 | >=2.15.0 | `zepa add web` |
| `webhook` | library | 0.1.0 | >=2.13.0 | `zepa add webhook` |
| `xml` | library | 0.1.0 | >=2.13.0 | `zepa add xml` |
| `yaml` | library | 0.1.0 | >=2.13.0 | `zepa add yaml` |

## Entry တင်သွင်းနည်း

[`index.json`](index.json) ရဲ့ `packages` array ထဲမှာ entry တစ်ခု ထည့်တဲ့
pull request တင်ပါ။ ပြောင်းလဲမှုက အဲဒီ entry တစ်ခုပဲ ဖြစ်ပါစေ။

### လိုအပ်တဲ့ field များ

Entry တိုင်းမှာ [`schema.json`](schema.json) နဲ့ ကိုက်ညီတဲ့ အောက်ပါ field
တွေ အကုန် ပါရပါမယ်။

| Field | စည်းကမ်း |
| --- | --- |
| `name` | စာလုံးအသေး kebab-case: `a-z`၊ ဂဏန်းများ၊ အပိုင်းတွေကြားမှာ hyphen တစ်ခုစီ (စာလုံး 2–64 လုံး)။ |
| `description` | တိုပြီး အမှန်ဖြစ်တဲ့ စာကြောင်းတစ်ကြောင်း (စာလုံး 10–200 လုံး)။ ကြော်ငြာဆန်တဲ့ စကားတွေ မပါရပါ။ |
| `repository` | တကယ်ရှိပြီး public ဖြစ်တဲ့ repository အတွက် `https://github.com/<owner>/<repo>`။ အဆုံးမှာ slash မပါရပါ၊ `.git` မပါရပါ။ |
| `kind` | `starter`၊ `samples`၊ `collection`၊ `library`၊ `tool` ထဲက တစ်ခု။ |
| `official` | ZepaLang-Dev organization က ထိန်းသိမ်းတဲ့ repository တွေအတွက်သာ `true`။ Community entry တွေက `false` သုံးရပါမယ်။ |

Optional field တွေ (`homepage`၊ `license`) ကို မထည့်ဘဲ ထားနိုင်ပါတယ်၊
ဒါမှမဟုတ် `null` ထားနိုင်ပါတယ်။ ဆက်စပ် repository ထဲမှာ စစ်ဆေးလို့
ရပြီး တကယ်မှန်တဲ့ တန်ဖိုးတွေပဲ ထည့်ပါ။ ဥပမာ `license` တန်ဖိုးက
repository ကိုယ်တိုင် ဖော်ပြထားတဲ့ SPDX identifier ဖြစ်ရပါမယ်။
`version` နဲ့ `zepa` (Zepa version လိုအပ်ချက်၊ ဥပမာ `>=2.13.0`) ကို
အတူတကွ ထည့်ရပြီး live zepa-packages registry ထဲမှာ တကယ်စာရင်းပါတဲ့
package အတွက်သာ ထို live index က တန်ဖိုးအတိအကျဖြင့် ထည့်ရပါမယ်။
၎င်းတို့ကပဲ card မှာ install hint ပြစေပါတယ်။

### နာမည်ပေးတဲ့ စည်းကမ်းများ

- နာမည်တွေက စာလုံးအသေး kebab-case ဖြစ်ရပါမယ် (`my-package` လို၊
  `MyPackage` သို့မဟုတ် `my_package` မဟုတ်ပါ)။
- နာမည်က official project တစ်ခု ဖြစ်သလို ထင်ယောင်ထင်မှား မဖြစ်စေရပါ။
  ZepaLang-Dev က ထိန်းသိမ်းတာ မဟုတ်ရင် ထိန်းသိမ်းသလို ထင်ရတဲ့ နာမည်
  မသုံးပါနဲ့။
- နာမည်က index ထဲမှာ ရှိပြီးသား entry တစ်ခုရဲ့ နာမည်နဲ့ မထပ်ရပါ။
- ကိုယ့် repository နာမည်နဲ့ တူတဲ့ နာမည်ကို ရွေးတာ ပိုကောင်းပါတယ်။
  Registry package တွေက ခြွင်းချက်ဖြစ်ပါတယ်: ၎င်းတို့၏ နာမည်သည်
  registry package နာမည် (ဥပမာ `csv`) ဖြစ်ပြီး repository က
  zepa-packages ဖြစ်ပါတယ်။

### စစ်ဆေးတဲ့ စံနှုန်းများ

အောက်ပါအချက်တွေ ပြည့်စုံရင် တင်သွင်းမှုကို လက်ခံပါတယ်။

1. Repository က တကယ်ရှိတယ်၊ public ဖြစ်တယ်၊ တကယ့် Zepa (`.zp`) code
   ဒါမှမဟုတ် Zepa tool ပါတယ် — အလွတ် ဒါမှမဟုတ် placeholder repository
   မဟုတ်ပါ။
2. Entry က [`schema.json`](schema.json) နဲ့ ကိုက်ညီပြီး field တိုင်းက
   အဲဒီ repository အတွက် မှန်ကန်တယ်။
3. Description က အမှန်ဖြစ်တယ်။ **ကိန်းဂဏန်း အတု မပါရပါ** — entry ထဲမှာရော
   description ထဲမှာပါ လုပ်ကြံထားတဲ့ version၊ download အရေအတွက်၊
   user အရေအတွက်၊ star အရေအတွက်၊ ရက်စွဲတွေ မပါရပါ။
4. Repository ထဲမှာ ဘာလဲ၊ ဘယ်လိုသုံးရမလဲ ရှင်းပြထားတဲ့ README နဲ့
   license file ရှိတယ် (`license` field ထည့်ရင် SPDX identifier ကို
   ဖော်ပြပါ)။
5. `official` ကို မှန်မှန်ကန်ကန် ထားထားတယ် — community တင်သွင်းမှုတွေက
   `false` ဖြစ်ရပါမယ်။

မှန်ကန်မှု မရှိတော့တဲ့ entry တွေ (repository ဖျက်လိုက်တာ၊ နာမည်ပြောင်းတာ၊
အလွတ်ဖြစ်သွားတာ) ကို ရှင်းလင်းချက်တိုတိုနဲ့ pull request တင်ပြီး
ဖယ်ရှားနိုင်ပါတယ်။

## Manifest ဥပမာ

Index ထဲမှာ ရှိတဲ့အတိုင်း entry တစ်ခု:

```json
{
  "name": "zepa-starter",
  "description": "Official starter project for the Zepa programming language (.zp).",
  "repository": "https://github.com/ZepaLang-Dev/zepa-starter",
  "kind": "starter",
  "official": true
}
```

Index တစ်ခုလုံးရဲ့ ပုံစံ:

```json
{
  "schemaVersion": 1,
  "generated": "Hand-maintained browse mirror. ...",
  "packages": [
    {
      "name": "zepa-starter",
      "description": "Official starter project for the Zepa programming language (.zp).",
      "repository": "https://github.com/ZepaLang-Dev/zepa-starter",
      "kind": "starter",
      "official": true
    }
  ]
}
```

## ကိုယ့်စက်မှာ စစ်ဆေးနည်း

```sh
node -e "JSON.parse(require('fs').readFileSync('registry/index.json','utf8')); JSON.parse(require('fs').readFileSync('registry/schema.json','utf8')); console.log('JSON OK')"
```

ဒါက file တွေကို JSON အဖြစ် ဖတ်လို့ ရမရ စစ်ပေးပါတယ်။ Reviewer တွေက
entry တစ်ခုချင်းစီကို [`schema.json`](schema.json) ထဲက လိုအပ်တဲ့ field တွေနဲ့
စည်းကမ်းတွေအတိုင်း ထပ်စစ်ပါတယ်။
