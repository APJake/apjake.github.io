---
title: "App က API ကို ခေါ်လိုက်တဲ့အခါ"
---

ပစ္စည်းပို့တဲ့ Mobile app တစ်ခုက `https://api.example.com/health` ကို ခေါ်လိုက်တယ်ဆိုပါစို့။ App က server ရဲ့ IP ကို DNS နဲ့ ရှာတယ်။ ရလာတဲ့ IP ကို ချိတ်ပြီး TLS handshake လုပ်တယ်။ ပြီးမှ `GET /health` ကို ပို့ပြီး `200 OK` နဲ့ JSON ပြန်ရတယ်။

| URL အပိုင်း | ဥပမာ | ဘာကို သတ်မှတ်လဲ |
| --- | --- | --- |
| Scheme | `https` | TLS သုံးတဲ့ HTTP connection ဖြစ်တယ် |
| Hostname | `api.example.com` | ဘယ် service ကို ခေါ်မလဲ |
| Port | `443` | Server မှာ ဘယ် port ကို ချိတ်မလဲ။ HTTPS မှာ မရေးရင် `443`၊ HTTP မှာ `80` သုံးတယ် |
| Path | `/health` | Service ထဲက ဘယ် endpoint ကို ခေါ်မလဲ |

**Server** ဆိုတာ request လက်ခံဖြေတဲ့ program ကိုလည်း ခေါ်တယ်။ အဲဒီ program run နေတဲ့ စက်ကိုလည်း ခေါ်တယ်။ **Hosting** ဆိုတာ site files ဒါမှမဟုတ် API process ကို internet ကနေ ခေါ်လို့ရအောင် ထားတာပါ။ **Deploy** ဆိုတာ build လုပ်ပြီးသား version တစ်ခုကို အသုံးပြုလို့ရမယ့် environment မှာ တင်တာပါ။

## ဘယ် hosting အမျိုးအစားကို ရွေးမလဲ

| လိုအပ်တာ | Hosting | ကိုယ်လုပ်ရမယ့်အပိုင်း |
| --- | --- | --- |
| Help page၊ privacy policy၊ HTML/CSS/JS site | **Static hosting** ဥပမာ GitHub Pages | Build files နဲ့ domain ချိတ်တယ်။ Request ဝင်တိုင်း server-side code run ဖို့ မလိုတဲ့ site တွေအတွက် သင့်တော်တယ် |
| Order API၊ login API | **Managed app hosting (PaaS)** ဥပမာ Render | App၊ runtime settings နဲ့ data ကို ကိုင်တယ်။ OS နဲ့ network အပိုင်းတချို့ကို provider က ကိုင်တယ် |
| Linux၊ firewall၊ reverse proxy ကို ကိုယ်တိုင် ထိန်းချင် | **VPS (Virtual Private Server)** | ငှားထားတဲ့ virtual machine ပေါ်မှာ update၊ deploy၊ backup နဲ့ monitoring ကို ကိုယ်လုပ်တယ် |

ဒီ series မှာ `example.com` က static site ဖြစ်ပြီး `api.example.com` က API ဖြစ်တယ်။ နှစ်ခုလုံး Ubuntu VPS တစ်လုံးပေါ်မှာ run ပါမယ်။ `www.example.com` က main site ကို redirect လုပ်ပါမယ်။ `example.com` နဲ့ `203.0.113.10` ကို စာသင်ဖို့ သုံးထားတာပါ။ လက်တွေ့လုပ်ရင် ကိုယ်ပိုင် domain နဲ့ VPS ရဲ့ public IP ကို အစားထိုးပါ။

**DevOps** မှာ code ရေးတာကနေ test၊ deploy၊ monitor နဲ့ ပြဿနာဖြေရှင်းတာအထိ ထပ်ခါထပ်ခါ စိတ်ချလက်ချ လုပ်နိုင်အောင် စီစဉ်တာ ပါပါတယ်။ လက်တွေ့မှာ `200` တစ်ခါ ရဖို့နဲ့ version အသစ်တိုင်း `200` ဆက်ရဖို့က အလုပ်နှစ်မျိုးပါ။

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [IANA Example Domains](https://www.iana.org/help/example-domains) · [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737)
