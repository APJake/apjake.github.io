---
title: "Hosting ပြဿနာရှာနည်းနဲ့ Launch Checklist"
---

Mobile app မှာ `https://api.example.com/health` ရုတ်တရက် အလုပ်မလုပ်တော့ရင် DNS → port → TLS → proxy → API အစဉ်နဲ့ စစ်ပါ။ အစောဆုံး မအောင်မြင်တဲ့ အဆင့်က ဘယ် settings နဲ့ logs ကြည့်ရမလဲ ပြောပေးတယ်။

![DNS၊ connection၊ TLS နဲ့ HTTP response ကို အစဉ်လိုက် စစ်တယ်။ အဆင့်တစ်ခုခုမှာ fail ရင် သက်ဆိုင်တဲ့ DNS records၊ firewall၊ certificate သို့မဟုတ် API logs ကို ကြည့်တယ်။](troubleshooting-path.png)

| တွေ့ရတာ | အရင်စစ်ရမယ့်နေရာ |
| --- | --- |
| `NXDOMAIN` | Hostname နဲ့ record ရှိလား၊ registrar မှာ nameservers မှန်လား |
| `SERVFAIL` | Authoritative DNS ဖြေနိုင်လား၊ DNSSEC `DS` နဲ့ DNS keys ကိုက်လား |
| `Connection timed out` / `refused` | IP၊ `A`/`AAAA`၊ provider firewall၊ `ufw` နဲ့ port မှာ process listen လုပ်နေလား |
| Certificate expired / hostname mismatch | Client clock၊ certificate expiry၊ SAN နဲ့ domain ဘယ် server ကို ညွှန်းသလဲ |
| `301`/`308` အကြိမ်ကြိမ် | `Location` headers စစ်ပြီး Caddy၊ CDN နဲ့ app redirect rules တွေ ကိုက်လား |
| `404` | Browser ခေါ်တဲ့ path နဲ့ proxy/app route ကိုက်လား |
| `502` / `504` | Proxy က upstream ချိတ်လို့ရလား၊ service အလုပ်လုပ်လား၊ API response ကြာနေလား |
| `500` | API logs၊ secrets၊ permissions နဲ့ database connection |

```bash
# Client စက်မှာ DNS၊ HTTPS နဲ့ redirect chain စစ်ပါ။
dig api.example.com A +noall +answer
curl -v --connect-timeout 5 https://api.example.com/health
curl -sSIL --max-redirs 5 http://www.example.com/

# VPS မှာ proxy မဖြတ်ဘဲ API နဲ့ service logs စစ်ပါ။
curl -fsS http://127.0.0.1:8000/health
sudo ss -ltnp
sudo journalctl -u caddy -u delivery-api --since '15 min ago' --no-pager
```

`dig` အဖြေ မှားနေတယ်ထင်ရင် `curl --resolve api.example.com:443:203.0.113.10 https://api.example.com/health` နဲ့ ကိုယ့် VPS ရဲ့ IP ကို တိုက်ရိုက်သတ်မှတ်ပြီး စမ်းပါ။ ဒီ request တစ်ခုအတွက် DNS lookup ကို ကျော်ပြီး hostname နဲ့ TLS verification ကို ထိန်းထားလို့ DNS နဲ့ server error ခွဲလို့ရတယ်။

## ဥပမာ `502` တစ်ခုကို အစကနေ ရှာမယ်

1. Laptop က `curl -v https://api.example.com/health` မှာ TLS ချိတ်ပြီး `502` ရတယ်။ Public hostname အတွက် HTTP response ပြန်ရပြီဆိုတော့ proxy နောက်က API ကို ဆက်စစ်ပါ။
2. VPS ထဲ SSH ဝင်ပြီး `curl -fsS http://127.0.0.1:8000/health` ရိုက်ပါ။ `Connection refused` ဆို အဲဒီ address နဲ့ port မှာ API process အလုပ်မလုပ်နေတာ ဖြစ်နိုင်တယ်။ `sudo ss -ltnp` နဲ့ `8000` မှာ listener ရှိလား စစ်ပါ။
3. `sudo systemctl status delivery-api --no-pager` နဲ့ service state၊ `sudo journalctl -u delivery-api -n 50 --no-pager` နဲ့ နောက်ဆုံး error ကို ကြည့်ပါ။ ဥပမာ `SyntaxError` တွေ့ရင် နောက်ဆုံးပြင်ထားတဲ့ Python file ကို စစ်ပါ။ ပြင်ပြီး restart လုပ်ကာ VPS ထဲက `/health` နဲ့ public `/health` နှစ်ခုလုံး `200` ပြန်မပြန် စမ်းပါ။

## Mobile developer အတွက် သီးသန့် စစ်ရန်

- **`localhost`** က request လုပ်နေတဲ့ device ကိုယ်တိုင် ဖြစ်တယ်။ Phone ပေါ်က `127.0.0.1` က phone ကို ညွှန်းတယ်။ VPS ရဲ့ API ကို production domain နဲ့ ခေါ်ပါ။
- **Cleartext HTTP** မှာ traffic ကို encrypt မလုပ်ထားပါ။ Android network security settings နဲ့ iOS App Transport Security (ATS) ကြောင့် HTTP request ပိတ်နိုင်တယ်။ App ရဲ့ production `baseUrl` ကို `https://` နဲ့ တန်းသုံးပါ။
- **CORS (Cross-Origin Resource Sharing)** ကို browser က စစ်တယ်။ Flutter Web မှာ site က `example.com` ဖြစ်ပြီး API က `api.example.com` ဆို origin မတူပါ။ လိုအပ်တဲ့ origin ကို API ဘက်က allow လုပ်ပါ။ Browser အပြင်ဘက်က native HTTP client က request လုပ်ရင် CORS check မဖြတ်ရပါ။
- Wi-Fi နဲ့ mobile data နှစ်မျိုးလုံးကနေ စမ်းပါ။ တစ်ခုမှာပဲ fail ရင် IPv6 အတွက် `AAAA` record၊ resolver cache နဲ့ device network ကို စစ်ပါ။

## Launch Checklist

- [ ] Domain renewal နဲ့ active nameservers မှန်ပြီး `A`၊ `AAAA`၊ `www`၊ `api` ကို သီးခြား စစ်ပြီးပြီ။
- [ ] SSH access ကန့်သတ်ထားပြီး public အတွက် `80` နဲ့ `443` ဖွင့်ထားတယ်။ API port `8000` က loopback မှာပဲ listen လုပ်တယ်။
- [ ] HTTPS certificate မှန်တယ်။ HTTP redirect နဲ့ `www` redirect က main URL မှာ အဆုံးသတ်တယ်။
- [ ] App က HTTPS API ကို ခေါ်နိုင်ပြီး `/health` က `200` ပြန်တယ်။ Reboot ပြီး service တွေ ပြန်တက်တယ်။
- [ ] Logs နဲ့ expiry/uptime alert ရှိပြီး backup restore နဲ့ release rollback စမ်းပြီးပြီ။

[Android Network Security](https://developer.android.com/privacy-and-security/security-config) · [Apple App Transport Security](https://developer.apple.com/documentation/security/preventing-insecure-network-connections) · [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
