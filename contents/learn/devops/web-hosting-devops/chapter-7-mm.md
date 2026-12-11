---
title: "API တင်မယ်၊ systemd နဲ့ Reverse Proxy"
---

Mobile app က `https://api.example.com/health` ကို ခေါ်တဲ့အခါ Caddy က HTTPS request လက်ခံပြီး တစ်စက်တည်းမှာ run နေတဲ့ API ဆီ လွှဲပေးပါမယ်။ ဒီလို client request ကို လက်ခံပြီး backend ဆီ လွှဲပေးတဲ့ service ကို **reverse proxy** လို့ ခေါ်ပါတယ်။ **Upstream** က proxy လွှဲပေးမယ့် နောက်က service ပါ။ `127.0.0.1` ကို **loopback** လို့ခေါ်ပြီး စက်ကိုယ်တိုင်ဆီ ပြန်ညွှန်းပါတယ်။

![App က public port 443 မှာ Caddy နဲ့ HTTPS ချိတ်တယ်။ Caddy က VPS အတွင်း 127.0.0.1:8000 ကို ခေါ်ပြီး API response ကို app ဆီ ပြန်ပို့တယ်။](reverse-proxy.png)

**Hostname နှစ်ခု၊ VPS တစ်လုံး။** အခန်း ၄ က `example.com` block က file ပြန်ပေးတယ်။ ဒီအခန်းက `api.example.com` block က request ကို Gunicorn ဆီ လွှဲပေးတယ်။ App ရဲ့ URL က `https://api.example.com/health` ပဲ ဖြစ်နေပြီး `8000` က VPS အတွင်းမှာ Caddy သုံးတဲ့ port ပါ။ URL ပြန်ပြောင်းပြီး app ကို ထပ်ခေါ်ခိုင်းတာက အခန်း ၆ က redirect ဖြစ်တယ်။ Proxy က app ကို ထပ်ခေါ်ခိုင်းစရာမလိုဘဲ request ကို ကိုယ်တိုင် လွှဲပေးတယ်။

## ၁။ API process ရေးမယ်

Ubuntu VPS မှာ Gunicorn package (`universe` repository) တင်ပါ။ Gunicorn က HTTP request လက်ခံပြီး Python app ကို ခေါ်ပေးတဲ့ **app server** ပါ။ **WSGI** က Python app နဲ့ web server ကြား request/response လဲလှယ်တဲ့ interface ပါ။

```bash
sudo apt install gunicorn
sudo adduser --system --group --no-create-home delivery-api
sudo install -d -m 0755 /srv/delivery-api
sudoedit /srv/delivery-api/app.py
```

အောက်က code ကို `/srv/delivery-api/app.py` ထဲ သိမ်းပါ။ `environ` ထဲမှာ request path နဲ့ method ရှိတယ်။ `start_response` နဲ့ status code၊ headers သတ်မှတ်ပြီး `return` ကနေ response body ပြန်ပေးတယ်။ Python အပိုင်းကို Flutter callback တစ်ခုလို ဖတ်လို့ရပါတယ်။ Request ဝင်လာတိုင်း Gunicorn က `application` function ကို လာခေါ်ပေးတယ်။

```python
def application(environ, start_response):
    if environ["PATH_INFO"] != "/health":
        status, body = "404 Not Found", b'{"error":"not found"}'
    elif environ["REQUEST_METHOD"] != "GET":
        start_response("405 Method Not Allowed", [("Allow", "GET")])
        return [b""]
    else:
        status, body = "200 OK", b'{"status":"ok"}'

    start_response(status, [("Content-Type", "application/json")])
    return [body]
```

## ၂။ Server reboot ဖြစ်ရင် API ပြန်တက်အောင်လုပ်မယ်

`sudoedit /etc/systemd/system/delivery-api.service` နဲ့ အောက်က unit file ကို ဖန်တီးပါ။ **systemd** က Linux service တွေကို start၊ stop၊ restart လုပ်ပြီး boot မှာ ပြန်တက်လာအောင် စီမံပေးတယ်။

```ini
[Unit]
Description=Delivery demo API

[Service]
User=delivery-api
Group=delivery-api
WorkingDirectory=/srv/delivery-api
ExecStart=/usr/bin/gunicorn --bind 127.0.0.1:8000 --workers 2 app:application
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

`app:application` က `app.py` ထဲက `application` function ပါ။ `User` က API ကို root privileges မပေးဘဲ run စေတယ်။ `enable --now` က အခုချက်ချင်း start လုပ်ပြီး boot တိုင်း start ဖို့ မှတ်ထားတယ်။

```bash
sudo chmod 0644 /srv/delivery-api/app.py
sudo systemctl daemon-reload
sudo systemctl enable --now delivery-api
curl -fsS http://127.0.0.1:8000/health
```

`daemon-reload` က unit file အသစ်ကို systemd သိအောင် ဖတ်ခိုင်းတာပါ။ နောက်ဆုံး `curl` က VPS ပေါ်က Gunicorn ကို တိုက်ရိုက် ခေါ်တဲ့ test ပါ။ `{"status":"ok"}` ရရင် API process ဖြေနေပြီ။ `Connection refused` ရရင် `sudo systemctl status delivery-api --no-pager` နဲ့ `sudo journalctl -u delivery-api -n 30 --no-pager` ကို ကြည့်ပါ။ ဒီ test အောင်ပြီးမှ public URL ကို ထည့်စမ်းရင် ပြဿနာရှိတဲ့ အပိုင်းကို ခွဲရလွယ်ပါတယ်။

## ၃။ Public hostname ချိတ်မယ်

Local test က `{"status":"ok"}` ရပြီဆို `api.example.com` ရဲ့ DNS record ရှိတာ စစ်ပြီး Caddyfile မှာ ဒီ block ထပ်ထည့်ပါ။ အခန်း ၄ အတိုင်း validate ပြီး reload လုပ်ပါ။

```caddyfile
api.example.com {
    reverse_proxy 127.0.0.1:8000
    log
}
```

```bash
# VPS အပြင်ဘက်ကနေ စမ်းပါ။
curl -fsS https://api.example.com/health
curl -sS -o /dev/null -w '%{http_code}\n' https://api.example.com/missing
```

ပထမ command က JSON၊ ဒုတိယက `404` ရမယ်။ API code ပြောင်းရင် `sudo systemctl restart delivery-api` လုပ်ပါ။ Service unit file ပြောင်းရင် restart မလုပ်ခင် `sudo systemctl daemon-reload` လုပ်ပါ။ `/health` က ဒီ lab မှာ process ဖြေနိုင်တာကိုပဲ ပြတယ်။ Database နဲ့ အခြား dependency တွေ အဆင်ပြေကြောင်း သိဖို့ သီးခြား readiness check ထားနိုင်ပါတယ်။

| VPS ပေါ်က `127.0.0.1` | အပြင်က `https://api…` | အရင် ဆက်စစ်ရန် |
| --- | --- | --- |
| `200` | `200` | API နဲ့ public route နှစ်ခုလုံး ဖြေနေပြီ |
| `200` | TLS error သို့မဟုတ် `502` | TLS error ဆို certificate ကို စစ်ပါ။ `502` ဆို Caddy log နဲ့ upstream address ကို စစ်ပါ |
| `Connection refused` | `502` | Gunicorn process တက်လား၊ bind address နဲ့ port မှန်လား စစ်ပါ |

[Gunicorn Settings](https://gunicorn.org/reference/settings/) · [systemd.service](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html) · [Caddy reverse_proxy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)
