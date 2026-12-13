---
title: "App က API ကို ခေါ်လိုက်တဲ့အခါ"
---

## App က `GET /health` ခေါ်တဲ့အခါ

ပစ္စည်းပို့တဲ့ Mobile app တစ်ခုက API အလုပ်လုပ်နေသေးလား သိဖို့ `https://api.example.com/health` ကို ခေါ်တယ်ဆိုပါစို့။ `GET` က data တောင်းတဲ့ HTTP method ဖြစ်ပြီး `/health` က API ပေါ်က သတ်မှတ်ထားတဲ့ endpoint ပါ။ ဒီ endpoint က အလုပ်လုပ်ရင် `200 OK` နဲ့ `{"status":"ok"}` ပြန်ပေးပါမယ်။

![Mobile app က hostname အတွက် DNS lookup လုပ်ပြီး IP ရတယ်။ IP ရမှ TLS ချိတ်ပြီး API ဆီ GET /health ပို့တယ်။](request-journey.png)

| အဆင့် | ဘာဖြစ်သလဲ | မအောင်မြင်ရင် |
| --- | --- | --- |
| DNS lookup | `api.example.com` အတွက် IP address ရှာတယ်။ DNS cache မှာ အဖြေရှိရင် အဲဒီအဖြေကို သုံးနိုင်တယ် | `Could not resolve host` လို error တွေ့နိုင်တယ် |
| Connection + TLS | ရလာတဲ့ IP ရဲ့ `443` port ကို ချိတ်ပြီး hostname နဲ့ ကိုက်တဲ့ certificate ရှိလား စစ်တယ် | ချိတ်မရရင် timeout ဖြစ်နိုင်တယ်။ Certificate မကိုက်ရင် TLS error ဖြစ်နိုင်တယ် |
| HTTP request | `GET /health` ပို့ပြီး server ရဲ့ status code နဲ့ response body ကို ဖတ်တယ် | `404` ရပြီဆို HTTP server တစ်ခုက ဖြေပြီးသားပါ။ အဲဒီ server မှာ ခေါ်လိုက်တဲ့ path ကို ဆက်စစ်နိုင်တယ် |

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

## အခန်းတွေကို ဘယ်လို လိုက်လုပ်မလဲ

- **အခန်း ၂–၃** မှာ domain ကို ပြင်ဆင်ပြီး VPS ထဲ SSH ဝင်မယ်။ DNS records ထည့်ဖို့ VPS ရဲ့ public IP လိုတဲ့အတွက် domain register လုပ်ပြီးတာနဲ့ VPS တည်ဆောက်ကာ ရလာတဲ့ IP ကို အခန်း ၂ မှာ ပြန်ထည့်ပါ။
- **အခန်း ၄–၇** မှာ site တစ်မျက်နှာ အရင်တင်မယ်။ ပြီးမှ HTTPS၊ `www` redirect နဲ့ app က တကယ်ခေါ်နိုင်မယ့် `/health` API ကို တစ်ဆင့်ချင်း ထည့်မယ်။
- **အခန်း ၈–၁၀** မှာ version အသစ်တင်တာ၊ error ဖြစ်ရင် အဟောင်းပြန်တင်တာနဲ့ မရတော့တဲ့ connection ကို စစ်တာတွေ လုပ်မယ်။

**DevOps** မှာ code ရေးတာကနေ test၊ deploy၊ monitor နဲ့ ပြဿနာဖြေရှင်းတာအထိ ထပ်ခါထပ်ခါ စိတ်ချလက်ချ လုပ်နိုင်အောင် စီစဉ်တာ ပါပါတယ်။ လက်တွေ့မှာ `200` တစ်ခါ ရဖို့နဲ့ version အသစ်တိုင်း `200` ဆက်ရဖို့က အလုပ်နှစ်မျိုးပါ။

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [IANA Example Domains](https://www.iana.org/help/example-domains) · [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737)
