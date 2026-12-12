---
title: "Redirects၊ www နဲ့ URL အဟောင်းများ"
---

သုံးနေကျ `https://www.example.com/help?lang=my` ကို `https://example.com/help?lang=my` ဆီ ပို့ချင်တယ်ဆိုပါစို့။ Browser က `www` ကို အရင်ခေါ်တယ်။ Server က `3xx` status နဲ့ `Location` header ပြန်ပေးတယ်။ Browser က URL အသစ်ကို ထပ်ခေါ်တယ်။ `www` ရဲ့ DNS က ဘယ် server ဆီ သွားမလဲ ဖြေပြီး server ရဲ့ **HTTP redirect** က ဘယ် URL ဆီ သွားမလဲ ဆုံးဖြတ်ပါတယ်။

![Client က www hostname ဆီ request ပို့တယ်။ 308 နဲ့ Location ရလာမှ main domain ဆီ ဒုတိယ request ပို့ပြီး 200 ရတယ်။](redirect-round-trip.png)

**Redirect ကို အလွယ်မြင်ဖို့** browser က request နှစ်ခါ ပို့တာကို သတိထားပါ။ ပထမ request ကို လက်ခံတဲ့ server က `Location` နဲ့ URL အသစ် ပြောပေးတယ်။ Client က အဲဒီ URL ကို ထပ်ခေါ်လို့ address bar ပြောင်းသွားတယ်။ `CNAME` တစ်ခုထည့်တာက `www` ကို ဘယ် IP မှာ ရှာရမလဲ ဆုံးဖြတ်ရာမှာ သုံးတာပါ။ Address bar ပြောင်းဖို့ Caddy လို HTTP server က redirect ပြန်ပေးရပါတယ်။

| Status | သုံးရမယ့်အချိန် | Request method |
| --- | --- | --- |
| `301` | GET page သို့မဟုတ် hostname အပြီးပြောင်း | Client က `POST` ကို `GET` ပြောင်းနိုင်တယ် |
| `302` | Page ကို ယာယီအခြားနေရာ ပြောင်း | Client က `POST` ကို `GET` ပြောင်းနိုင်တယ် |
| `307` | Method နဲ့ body ဆက်သုံးရမယ့် ယာယီ redirect | Method နဲ့ body ထိန်းထားတယ် |
| `308` | Method နဲ့ body ဆက်သုံးရမယ့် အပြီး redirect | Method နဲ့ body ထိန်းထားတယ် |

## www ကို main domain ဆီ ပို့မယ်

အခန်း ၄ က `example.com` block ကို ထားပြီး အောက်က block တွေကို Caddyfile မှာ ထပ်ထည့်ပါ။ `www` ရဲ့ CNAME ကို အခန်း ၂ မှာ ထည့်ထားရပါမယ်။

```caddyfile
http://www.example.com, https://www.example.com {
    redir https://example.com{uri} 308
}
```

`{uri}` က path နဲ့ query string ကို ဆက်ထည့်ပေးတယ်။ HTTP `www` ကနေ HTTPS apex ဆီ တစ်ချက်တည်းရောက်တယ်။ HTTPS `www` ကတော့ TLS handshake အရင်လုပ်ရလို့ `www.example.com` အတွက်ပါ certificate လိုတယ်။ Caddy ရဲ့ HTTPS hostname က အဲဒီ certificate ကို စီမံပေးတယ်။

Page URL သီးသန့်ပြောင်းမယ်ဆို `example.com` block **အတွင်း** မှာ `redir /old-help / 301` ထည့်နိုင်တယ်။ အခန်း ၄ အတိုင်း validate ပြီး reload လုပ်ပါ။ Browser တွေက permanent redirect ကို cache လုပ်နိုင်လို့ migration စမ်းနေချိန် `302` သို့မဟုတ် `307` နဲ့ စမ်းပါ။

```bash
curl -sSI 'http://www.example.com/?lang=my'
curl -sSI 'https://www.example.com/?lang=my'
curl -sSIL --max-redirs 5 'https://www.example.com/?lang=my'
```

ပထမနှစ်ခုက `308` နဲ့ `Location: https://example.com/?lang=my` ပြသင့်တယ်။ နောက်ဆုံး command က redirect ကို လိုက်ပြီး `200` မှာ အဆုံးသတ်သင့်တယ်။ တူညီတဲ့ URL တွေကြား ပြန်လည်နေတယ်ဆို Caddy၊ app နဲ့ CDN ဘယ်အပိုင်းမှာ redirect rule ရှိလဲ စစ်ပါ။

`-L` ထည့်ထားတဲ့ အဖြေကို ဖတ်တဲ့အခါ status block တစ်ခုက request တစ်ခါကို ကိုယ်စားပြုပါတယ်။ `curl -sSI` နဲ့ အရင်စစ်ရင် ပထမ hop ကိုပဲ တွေ့ရမယ်။

```text
HTTP/2 308
location: https://example.com/?lang=my

HTTP/2 200
```

ဥပမာ `www` က apex ဆီ ပို့ပြီး apex က ပြန်ပြီး `www` ဆီ ပို့နေရင် **redirect loop** ဖြစ်တယ်။ `Location` နှစ်ခုကို ကြည့်ပြီး ဘယ် rule က အပြန်လမ်း သတ်မှတ်ထားလဲ ရှာပါ။

Mobile app ရဲ့ production `baseUrl` ကို နောက်ဆုံး HTTPS URL တန်းသုံးပါ။ App version အဟောင်းတွေက API hostname အဟောင်းကို ဆက်ခေါ်နိုင်သေးလို့ API ပြောင်းရွှေ့ချိန်မှာ hostname အဟောင်းကို certificate နဲ့အတူ ခဏဆက်ထားပြီး client အစစ်နဲ့ စမ်းပါ။ Host ပြောင်းတဲ့ redirect မှာ client တချို့က `Authorization` header ကို ဖြုတ်နိုင်ပါတယ်။

[MDN HTTP Redirections](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections) · [Caddy redir](https://caddyserver.com/docs/caddyfile/directives/redir) · [Cloudflare Redirect Loops](https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/)
