# Zepa Package Registry (V1 static index)

[English](README.md)

ဒီ folder ထဲမှာ Zepa Studio V1 အတွက် Zepa package registry index ရှိပါတယ်။

## V1 မှာ ဒါက ဘာလဲ

- **Static index** တစ်ခုပါ။ လက်နဲ့ ထိန်းသိမ်းတဲ့ JSON file တစ်ခုဖြစ်တဲ့
  [`index.json`](index.json) ထဲမှာ တကယ်ရှိတဲ့ Zepa repository တွေကို
  စာရင်းပြုထားပါတယ်။
- **Schema** တစ်ခုပါ။ [`schema.json`](schema.json) (JSON Schema, draft 2020-12)
  က index နဲ့ package entry တစ်ခုချင်းစီရဲ့ ပုံစံကို သတ်မှတ်ထားပါတယ်။
- Official starter၊ samples နဲ့ package collection repository တွေကို
  ရှာဖွေနိုင်တဲ့ နေရာတစ်ခုပါ။

## အခုထိ မဟုတ်သေးတာတွေ

- **Registry backend မရှိသေးပါ** — server မရှိ၊ database မရှိ၊ API မရှိပါ။
- **Install command မရှိသေးပါ** — `zepa add` လို command မရှိသေးတဲ့အတွက်
  ဒီနေရာကနေ အလိုအလျောက် install လုပ်လို့ မရသေးပါ။ Repository link ကို
  ဖွင့်ပြီး အဲဒီ repository ရဲ့ ညွှန်ကြားချက်အတိုင်း လုပ်ပါ။
- **Download အရေအတွက်၊ rating၊ လူကြိုက်များမှု ကိန်းဂဏန်းတွေ မရှိပါ။**
  V1 မှာ အဲဒါတွေကို မှတ်တမ်းမတင်ပါ။ Entry တွေထဲမှာ အဲဒီကိန်းဂဏန်းတွေကို
  လုပ်ကြံထည့်ခွင့် မရှိပါ။
- Version field ကို V1 မှာ မထည့်ပါ။ ဆက်စပ် repository ထဲမှာ တကယ်
  ထုတ်ထားပြီး စစ်ဆေးလို့ ရတဲ့ version ရှိမှသာ ထည့်နိုင်ပါတယ်။

Registry backend နဲ့ `zepa add` command က roadmap ထဲမှာ ရှိပါတယ်။
[`../docs/ROADMAP.md`](../docs/ROADMAP.md) ကို ကြည့်ပါ။ ရက်စွဲ အတိအကျ
ကတိမပေးထားပါ။

## လက်ရှိ entry များ

Index ထဲမှာ လက်ရှိ official ZepaLang-Dev repository တွေပဲ ရှိပါတယ်။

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

Optional field တွေ (`homepage`၊ `license`၊ `version`) ကို မထည့်ဘဲ
ထားနိုင်ပါတယ်၊ ဒါမှမဟုတ် `null` ထားနိုင်ပါတယ်။ ဆက်စပ် repository ထဲမှာ
စစ်ဆေးလို့ ရပြီး တကယ်မှန်တဲ့ တန်ဖိုးတွေပဲ ထည့်ပါ။ ဥပမာ `license`
တန်ဖိုးက repository ကိုယ်တိုင် ဖော်ပြထားတဲ့ SPDX identifier ဖြစ်ရပါမယ်။

### နာမည်ပေးတဲ့ စည်းကမ်းများ

- နာမည်တွေက စာလုံးအသေး kebab-case ဖြစ်ရပါမယ် (`my-package` လို၊
  `MyPackage` သို့မဟုတ် `my_package` မဟုတ်ပါ)။
- နာမည်က official project တစ်ခု ဖြစ်သလို ထင်ယောင်ထင်မှား မဖြစ်စေရပါ။
  ZepaLang-Dev က ထိန်းသိမ်းတာ မဟုတ်ရင် ထိန်းသိမ်းသလို ထင်ရတဲ့ နာမည်
  မသုံးပါနဲ့။
- နာမည်က index ထဲမှာ ရှိပြီးသား entry တစ်ခုရဲ့ နာမည်နဲ့ မထပ်ရပါ။
- ကိုယ့် repository နာမည်နဲ့ တူတဲ့ နာမည်ကို ရွေးတာ ပိုကောင်းပါတယ်။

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
  "generated": "Hand-maintained in V1. ...",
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
