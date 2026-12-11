---
title: "Domain ဝယ်တာ၊ Nameserver နဲ့ DNS Records"
---

ဥပမာ domain ကို registrar မှာ register လုပ်ပြီး `api.example.com` က VPS ကို ရောက်စေချင်တယ်။ **Registrar** က domain registration နဲ့ renewal ကို ကိုင်တယ်။ **DNS provider** က DNS records ကို သိမ်းပြီး ဖြေတယ်။ **Hosting provider** က site သို့မဟုတ် API run မယ့်နေရာကို ပေးတယ်။ ကုမ္ပဏီတစ်ခုတည်းက ဝန်ဆောင်မှု အများကြီး ပေးနိုင်တယ်။

1. Registrar မှာ domain ရွေးပါ။ ပထမနှစ်ဈေးနဲ့ renewal ဈေးကို စစ်ပြီး `auto-renew` နဲ့ MFA ဖွင့်ပါ။ Registrar တောင်းတဲ့ email verification ကို ပြီးအောင်လုပ်ပါ။
2. DNS provider ပြောင်းမယ်ဆို DNS zone တည်ဆောက်ပြီး အဟောင်းထဲက records တွေကို အရင်ကူးပါ။ Registrar မှာ provider အသစ်ပေးတဲ့ **nameservers** ကို သတ်မှတ်ပါ။ လက်ရှိ DNSSEC ဖွင့်ထားရင် `DS` record ပြောင်းရွှေ့ပုံကို provider လမ်းညွှန်အတိုင်း စစ်ပါ။ `DS` မကိုက်ရင် DNS lookup မှာ `SERVFAIL` ဖြစ်နိုင်တယ်။
3. VPS ရဲ့ public IP ရပြီဆို DNS ကို ဖြေမယ့် provider ရဲ့ dashboard ထဲမှာ အောက်က lab records ထည့်ပါ။ Cloudflare သုံးရင် ဒီ lab မှာ `DNS only` နဲ့ စပါ။

| Name | Type | Value | ဘာအတွက်လဲ |
| --- | --- | --- | --- |
| `@` | `A` | `203.0.113.10` | `@` က zone ရဲ့ ထိပ်ဆုံးနာမည်ဖြစ်တဲ့ `example.com` ကို ဆိုလိုတယ်။ `A` က IPv4 ကို ညွှန်းတယ် |
| `api` | `A` | `203.0.113.10` | `api.example.com` ကို VPS တစ်လုံးတည်းဆီ ပို့တယ် |
| `www` | `CNAME` | `example.com` | `www` ကို တခြား hostname ရဲ့ alias လုပ်တယ်။ URL redirect ကို အခန်း ၆ မှာ သတ်မှတ်မယ် |

| အခြား record | ဘယ်အချိန် သုံးလဲ |
| --- | --- |
| `AAAA` | IPv6 အတွက်။ VPS နဲ့ firewall မှာ IPv6 အမှန်တကယ် အလုပ်လုပ်မှ ထည့်ပါ |
| `MX` | Email လက်ခံမယ့် mail server ကို ညွှန်းတယ် |
| `TXT` | Domain ownership verification၊ SPF/DKIM/DMARC လို email settings |
| `NS` | Zone ကို တာဝန်ယူဖြေမယ့် authoritative nameservers |
| `CAA` | ဘယ် Certificate Authority တွေက certificate ထုတ်ပေးခွင့်ရှိလဲ သတ်မှတ်တယ် |

**Apex** က zone ရဲ့ ထိပ်ဆုံးနာမည် (`example.com`) ပါ။ Apex မှာ `NS` နဲ့ `SOA` လို records ရှိရတဲ့အတွက် standard `CNAME` ထည့်လို့မရပါ။ Managed host က hostname ပဲပေးရင် provider ပံ့ပိုးတဲ့ `ALIAS`၊ `ANAME` သို့မဟုတ် `CNAME flattening` ကို ကြည့်ပါ။ DNS record ထဲမှာ hostname သို့မဟုတ် IP ကို record type အလိုက် ထည့်ပြီး URL path ကို HTTP layer မှာ ကိုင်ပါတယ်။

## DNS ပြောင်းပြီး ဘယ်လိုစစ်မလဲ

```bash
dig +short NS example.com
dig api.example.com A +noall +answer
dig api.example.com AAAA +noall +answer
dig @1.1.1.1 api.example.com A +noall +answer
dig +trace api.example.com A
```

**Recursive resolver** က client ကိုယ်စား မေးပြီး ရလဒ်ကို cache လုပ်တယ်။ **Authoritative nameserver** က zone ရဲ့ records ကို ကိုယ်တိုင် သိပြီး တုံ့ပြန်တယ်။ `dig @` နောက်မှာ NS lookup ကရတဲ့ nameserver ကို ရေးရင် authoritative answer ကို စစ်နိုင်တယ်။ `+trace` က root → TLD → authoritative အဆင့်တွေကို လိုက်စစ်တယ်။

**TTL (Time to Live)** က DNS အဖြေကို cache ထဲ ဘယ်လောက်ကြာထားနိုင်လဲဆိုတဲ့ စက္ကန့်ပမာဏပါ။ IP ပြောင်းမယ်ဆို TTL ကို ကြိုလျှော့ပြီး TTL အဟောင်းကုန်အောင် စောင့်ပါ။ ဥပမာ `3600` ကနေ `300` ပြောင်းလိုက်ရင် cache အဟောင်းတချို့မှာ တစ်နာရီအထိ ကျန်နိုင်တယ်။

[DNS record types](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/) · [TTL](https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/) · [CNAME flattening](https://developers.cloudflare.com/dns/cname-flattening/set-up-cname-flattening/) · [DNSSEC](https://developers.cloudflare.com/dns/dnssec/)
