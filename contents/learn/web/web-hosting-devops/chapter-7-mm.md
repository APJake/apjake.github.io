---
title: "API တင်မယ်၊ systemd နဲ့ Reverse Proxy"
---

Mobile app က `https://api.example.com/health` ကို ခေါ်တဲ့အခါ Caddy က HTTPS request လက်ခံပြီး တစ်စက်တည်းမှာ run နေတဲ့ API ဆီ လွှဲပေးပါမယ်။ **Reverse proxy** က client အစား backend ဆီ request လွှဲပေးတဲ့ web server ပါ။ **Upstream** က proxy နောက်က API service ပါ။ `127.0.0.1` ကို **loopback** လို့ခေါ်ပြီး စက်ထဲက process တွေပဲ ချိတ်နိုင်ပါတယ်။

## ၁။ API process ရေးမယ်

Ubuntu VPS မှာ Gunicorn package (`universe` repository) တင်ပါ။ Gunicorn က HTTP request လက်ခံပြီး Python app ကို ခေါ်ပေးတဲ့ **app server** ပါ။ **WSGI** က Python app နဲ့ web server ကြား request/response လဲလှယ်တဲ့ interface ပါ။

```bash
sudo apt install gunicorn
sudo adduser --system --group --no-create-home delivery-api
sudo install -d -m 0755 /srv/delivery-api
sudoedit /srv/delivery-api/app.py
```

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

[Gunicorn Settings](https://gunicorn.org/reference/settings/) · [systemd.service](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html) · [Caddy reverse_proxy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)
