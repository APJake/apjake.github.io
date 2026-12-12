---
title: "SSL၊ TLS Certificate နဲ့ Renewal"
---

လူတွေ `SSL certificate` လို့ ခေါ်နေကြပေမယ့် ခေတ်သစ် HTTPS connection က **TLS (Transport Layer Security)** သုံးပါတယ်။ Site တစ်ခုဖွင့်တဲ့အခါ TLS က သွားလာနေတဲ့ data ကို encrypt လုပ်ပေးတယ်။ Client က certificate ကို စစ်ပြီး ချိတ်နေတဲ့ hostname က မှန်ကန်ကြောင်း အတည်ပြုနိုင်တယ်။

![Certificate ထုတ်စဉ် CA က domain control စစ်တယ်။ App ချိတ်စဉ် app က certificate ထဲက hostname၊ expiry နဲ့ trust chain ကို စစ်တယ်။](tls-two-checks.png)

## Certificate ရယူတာနဲ့ Client က စစ်တာ

1. **Certificate ထုတ်ယူချိန်** မှာ Caddy က `api.example.com` အတွက် certificate တောင်းတယ်။ CA က အဲဒီ domain ကို ထိန်းချုပ်နိုင်ကြောင်း challenge နဲ့ စစ်ပြီး တောင်းဆိုချက် အောင်မြင်ရင် certificate ထုတ်ပေးတယ်။
2. **App ချိတ်ဆက်ချိန်** မှာ Caddy က certificate ပေးတယ်။ App ရဲ့ TLS client က `api.example.com` ပါလား၊ သက်တမ်းရှိသေးလား၊ ယုံကြည်ရတဲ့ CA အထိ **chain** ဆက်နိုင်လား စစ်တယ်။ Chain က site certificate ကနေ client ယုံကြည်ပြီးသား CA အထိ ချိတ်ထားတဲ့ certificate အဆင့်တွေပါ။

ဥပမာ DNS က `api.example.com` နဲ့ `example.com` ကို VPS IP တစ်ခုတည်း ဖြေနိုင်တယ်။ VPS က `example.com` တစ်ခုတည်း အကျုံးဝင်တဲ့ certificate ကို `api.example.com` အတွက် ပြန်ပေးရင် app က hostname mismatch ကြောင့် connection ရပ်မယ်။ HTTP endpoint ဆီ request မရောက်သေးတဲ့အတွက် app route ပြင်လည်း TLS error က ဆက်ရှိနေပါမယ်။

| စကားလုံး | ဘာကို ဆိုလိုလဲ |
| --- | --- |
| **TLS handshake** | Client နဲ့ server က secure connection ဘယ်လိုဆောက်မလဲ သဘောတူပြီး server identity ကို စစ်တဲ့အဆင့် |
| **Certificate / SAN** | Certificate က server ရဲ့ public key နဲ့ hostname တွေကို ချိတ်ပေးတယ်။ `SAN` (Subject Alternative Name) က အကျုံးဝင်တဲ့ hostname စာရင်းပါ |
| **CA (Certificate Authority)** | Client ယုံကြည်တဲ့ certificate chain မှာ ပါဝင်ပြီး စစ်ဆေးပေးတဲ့အဖွဲ့။ ဥပမာ Let's Encrypt |
| **Private key** | TLS server ပိုင်ဆိုင်ကြောင်း သက်သေပြတဲ့ secret။ Git repo၊ app build နဲ့ chat ထဲ မထည့်ပါနဲ့ |
| **SNI** | Client က ချိတ်ချင်တဲ့ hostname ကို TLS handshake မှာ ပြောပေးတာ။ IP တစ်ခုမှာ site များစွာရှိရင် မှန်တဲ့ certificate ရွေးနိုင်တယ် |
| **ACME** | Domain control စစ်ပြီး certificate ထုတ်တာ၊ renew လုပ်တာကို အလိုအလျောက် ဆောင်ရွက်ဖို့ သုံးတဲ့ protocol |

ACME `HTTP-01` က port `80` မှာ challenge file ကို စစ်တယ်။ `TLS-ALPN-01` က port `443` နဲ့ TLS handshake ကို သုံးတယ်။ `DNS-01` က `_acme-challenge` ဆိုတဲ့ `TXT` record ကို စစ်တယ်။ Let's Encrypt မှာ `*.example.com` လို wildcard certificate အတွက် `DNS-01` သုံးရတယ်။ Wildcard တစ်ခုတည်းက `api.example.com` ကို cover လုပ်တယ်။ `example.com` ကိုပါ သုံးမယ်ဆို certificate ထဲ သီးသန့် ထည့်ပါ။

ဒီ lab မှာ Caddy က certificate ရယူတာနဲ့ renewal ကို ကိုင်တယ်။ Nginx သုံးတဲ့ setup မှာ Certbot လို ACME client သီးသန့် သုံးလေ့ရှိတယ်။ Certbot သုံးရင် `sudo certbot renew --dry-run` နဲ့ renewal စမ်းနိုင်ပါတယ်။ နှစ်မျိုးလုံးမှာ expiry alert ထားပြီး certificate validation ဆက်အလုပ်လုပ်ဖို့ DNS၊ port နဲ့ storage ကို ထိန်းထားပါ။

```bash
curl -v https://example.com/ -o /dev/null
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \
  | openssl x509 -noout -issuer -dates -ext subjectAltName
```

`curl` နဲ့ client trust စစ်ပါ။ `openssl` output မှာ ဘယ် CA ထုတ်ပေးလဲ၊ ဘယ်နေ့ကုန်မလဲ၊ ဘယ် hostname တွေ ပါလဲ ကြည့်ပါ။ Self-signed certificate ကို local test မှာ သုံးရင် client မှာ သက်ဆိုင်တဲ့ test CA ကို သီးသန့် trust လုပ်ရပါတယ်။ Production app မှာ certificate verification ကို ဖွင့်ထားပါ။

`openssl` ကို output ဖတ်ဖို့ သုံးတဲ့အခါ `notAfter` က certificate သက်တမ်းကုန်မယ့်အချိန်၊ `DNS:example.com` က SAN ထဲ အကျုံးဝင်တဲ့ hostname တစ်ခုပါ။ `api` အတွက် စစ်ရင် command ထဲက `-connect` နဲ့ `-servername` မှာ `api.example.com` သုံးပြီး SAN ပါ မပါ စစ်ပါ။
## CDN သုံးတဲ့အခါ TLS နှစ်ပိုင်း ရှိတယ်

**CDN (Content Delivery Network)** က လိုအပ်သလို user နဲ့ နီးတဲ့ server ကနေ content ကို ပေးနိုင်တယ်။ Cloudflare ကို `Proxied` လုပ်ထားရင် `Client → Cloudflare` နဲ့ `Cloudflare → origin` ဆိုတဲ့ connection နှစ်ပိုင်း ရှိတယ်။ **Origin** က ကိုယ့် VPS ပါ။ Origin မှာ valid certificate ရပြီးမှ Cloudflare ရဲ့ `Full (strict)` သုံးပါ။ `Flexible` က origin ကို HTTP နဲ့ ခေါ်တာကြောင့် origin က HTTPS redirect ပြန်ပေးရင် loop ဖြစ်နိုင်တယ်။

[Let's Encrypt Challenge Types](https://letsencrypt.org/docs/challenge-types/) · [Caddy Automatic HTTPS](https://caddyserver.com/docs/automatic-https) · [Certbot Instructions](https://certbot.eff.org/instructions) · [Cloudflare Full (strict)](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/)
