---
title: "Static Website တင်ပြီး HTTPS ဖွင့်မယ်"
---

VPS တစ်လုံးနဲ့ domain ရပြီဆို `example.com` မှာ ပစ္စည်းပို့တဲ့ service ရဲ့ info page တင်ကြည့်ပါမယ်။ **Web server** က browser ရဲ့ request ကို လက်ခံပြီး `index.html` လို file ကို ပြန်ပေးနိုင်တယ်။ ဒီ lab မှာ Caddy သုံးမယ်။ DNS `A` record နဲ့ TCP `80`၊ `443` ကို အခန်း ၂၊ ၃ အတိုင်း အရင်ပြင်ထားပါ။

![Browser က HTTPS နဲ့ Caddy ကို ခေါ်တယ်။ Caddy က site directory ထဲက index.html ကို ဖတ်ပြီး HTML ပြန်ပေးတယ်။](static-hosting.png)

## Caddy install လုပ်ပြီး site ဖိုင် ထည့်မယ်

[Caddy ရဲ့ Debian/Ubuntu install လမ်းညွှန်](https://caddyserver.com/docs/install#debian-ubuntu-raspbian) အတိုင်း official package တင်ပါ။ Package က Caddy ကို `systemd` service အဖြစ် တင်ပေးပါတယ်။ Port `80` သို့မဟုတ် `443` ကို Nginx လို service တစ်ခုက သုံးနေပြီးသားဆို `sudo ss -ltnp` နဲ့ အရင်စစ်ပါ။

Commands တွေကို **VPS ပေါ်မှာ** run ပါ။ `caddy version` နဲ့ install ဖြစ်ကြောင်း စစ်နိုင်ပါတယ်။ အောက်က `install -d` က directory ဖန်တီးတာ၊ `tee` က ရေးထားတဲ့ HTML ကို `index.html` ထဲ သိမ်းတာပါ။ `cp` နဲ့ config အဟောင်းကို ကူးထားလို့ ပြင်ပြီး ပြန်လိုချင်ရင် backup ကို သုံးနိုင်ပါတယ်။

```bash
sudo install -d -m 0755 /srv/delivery-site
printf '%s\n' '<!doctype html><title>Delivery demo</title><h1>Delivery demo</h1>' \
  | sudo tee /srv/delivery-site/index.html > /dev/null
sudo cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.backup
sudoedit /etc/caddy/Caddyfile
```

Lab အတွက် `/etc/caddy/Caddyfile` ကို အောက်ပါအတိုင်း ထားပါ။ `example.com` နေရာမှာ ကိုယ် DNS ချိတ်ထားတဲ့ domain ကို သုံးပါ။

```caddyfile
example.com {
    root * /srv/delivery-site
    file_server
    log
}
```

`root` က files ရှာမယ့် directory ဖြစ်တယ်။ `file_server` က request path နဲ့ ကိုက်တဲ့ file ကို serve လုပ်တယ်။ `log` က HTTP request တွေကို access log အဖြစ် မှတ်ပေးတယ်။ Site directory ထဲမှာ browser ကနေ ဖွင့်ခွင့်ပေးမယ့် files တွေပဲ ထားပါ။

ဥပမာ `https://example.com/` ကို ဖွင့်ရင် Caddy က `/srv/delivery-site/index.html` ကို ဖတ်ပေးမယ်။ `https://example.com/help.html` ကို ဖွင့်ပြီး `help.html` file မရှိရင် `404` ရမယ်။ နှစ်ခုလုံး DNS နဲ့ TLS တူတယ်။ Caddy ရှာတဲ့ file ပဲ ကွာတယ်။

```bash
sudo caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile \
  && sudo systemctl reload caddy
sudo systemctl status caddy --no-pager
```

**Reload** က service ကို config အသစ် သုံးခိုင်းတာပါ။ Validate အဆင်ပြေမှ reload လုပ်ပါ။ ဒီ public hostname အတွက် Caddy က certificate ရယူ၊ renew လုပ်ပြီး HTTP ကနေ HTTPS ဆီ redirect တင်ပေးပါတယ်။

## VPS အပြင်ဘက်ကနေ စမ်းမယ်

```bash
curl -I http://example.com/
curl -I https://example.com/
curl -fsS https://example.com/
```

HTTP မှာ `Location: https://example.com/`၊ HTTPS မှာ `200`၊ နောက်ဆုံး command မှာ HTML ရသင့်တယ်။ Certificate ရယူတာ မအောင်မြင်သေးရင် `sudo journalctl -u caddy -n 50 --no-pager` နဲ့ log စစ်ပါ။

`-I` က response headers တွေကို ကြည့်ဖို့ **HEAD** request ပို့တယ်။ အောက်ကလို status နဲ့ `Location` ကို ဖတ်ပါ။ `curl -fsS` က HTML body ကို ယူဖို့ GET request ပို့ပါတယ်။

```text
$ curl -I http://example.com/
HTTP/1.1 308 Permanent Redirect
Location: https://example.com/

$ curl -I https://example.com/
HTTP/2 200
content-type: text/html; charset=utf-8
```

**`Valid configuration` ရပေမယ့် HTTPS မရသေးရင်** Caddyfile syntax အဆင်ပြေကြောင်းပဲ သေချာပါသေးတယ်။ DNS က VPS IP ကို ဖြေလား၊ VPS အပြင်ကနေ `80` နဲ့ `443` ချိတ်လို့ရလား၊ Caddy log ထဲ certificate error ရှိလား ဆက်စစ်ပါ။

[Caddy HTTPS Quick-start](https://caddyserver.com/docs/quick-starts/https) · [System service](https://caddyserver.com/docs/running#using-the-service) · [Caddy file_server](https://caddyserver.com/docs/caddyfile/directives/file_server)
