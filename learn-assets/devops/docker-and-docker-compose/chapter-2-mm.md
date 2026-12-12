---
title: "၂။ Order Tracker API ကို Dockerfile နဲ့ Build မယ်"
---

အရင် PostgreSQL guide မှာ `public_id` ကို JSON `id` အဖြစ် ပြောင်းခဲ့တယ်။ ဒီအခန်းမှာ `/orders` endpoint ထည့်ပြီး `A-101` နဲ့ `A-102` ကို Flutter model ရဲ့ `id`၊ `title`၊ `status` shape အတိုင်း HTTP ကနေ ပြန်ပေးပါမယ်။ `GET /health` က DB နဲ့ `orders` table ကို ဖတ်လို့ရမရ စစ်ပေးမယ်။ အောက်က file တွေကို အခန်း ၁ က `order-tracker-compose/` project root မှာ နာမည်တိတိကျကျနဲ့ သိမ်းပါ။

## `requirements.txt` နဲ့ `app.py`

`requirements.txt` မှာ Python dependency ထည့်ပါ။ **Driver** ဆိုတာ API code ကို PostgreSQL protocol နဲ့ ဆက်ပေးတဲ့ library ပါ။ `psycopg[binary]` သုံးရင် lab image ထဲမှာ library compile မလုပ်ဘဲ ထည့်နိုင်တဲ့ package variant ရွေးခိုင်းတာပါ။

```text
psycopg[binary]==3.3.10
```

`app.py` ကို အောက်ပါအတိုင်း သိမ်းပါ။ `DB_HOST` စတဲ့ runtime settings တွေကို နောက်အခန်းက Compose က ထည့်ပေးမယ်။ Demo fixture တစ်ယောက်ပဲ ဖတ်အောင် email ကို code ထဲ သတ်မှတ်ထားပြီး SQL driver မှာ bind parameter ဖြင့် ပေးထားပါတယ်။

```python
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

import psycopg
from psycopg.rows import dict_row

ORDER_FEED = """
    SELECT o.public_id AS id, o.title, o.status
    FROM orders AS o JOIN customers AS c ON c.id = o.customer_id
    WHERE c.email = %s
    ORDER BY o.created_at DESC, o.id DESC
"""


def database():
    return psycopg.connect(
        host=os.environ["DB_HOST"],
        port=os.environ["DB_PORT"],
        dbname=os.environ["DB_NAME"],
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASSWORD"],
        connect_timeout=3,
        row_factory=dict_row,
    )


class Handler(BaseHTTPRequestHandler):
    def reply(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path not in {"/health", "/orders"}:
            self.reply(404, {"error": "not found"})
            return

        try:
            with database() as conn:
                if path == "/health":
                    conn.execute("SELECT 1 FROM orders LIMIT 0")
                    payload = {"ok": True}
                else:
                    payload = conn.execute(
                        ORDER_FEED, ("mina@example.test",)
                    ).fetchall()
        except psycopg.Error as error:
            self.log_error("database request failed (%s)", type(error).__name__)
            self.reply(503, {"error": "database unavailable"})
            return

        self.reply(200, payload)


if __name__ == "__main__":
    with ThreadingHTTPServer(("0.0.0.0", 8080), Handler) as server:
        server.serve_forever()
```

`dict_row` ကြောင့် SQL result က column နာမည်ပါ dictionary list ဖြစ်ပြီး JSON array ပြန်ပေးလို့ရပါတယ်။ `connect_timeout=3` က database ကို ချိတ်ဖို့ စောင့်ချိန် သတ်မှတ်တာပါ။ SQL statement run ချိန်အတွက် production မှာ သီးသန့် deadline စဉ်းစားရမယ်။ `with` block က request ပြီးချိန် connection ကို ပိတ်ပေးတယ်။ `Content-Length` ကို encoded bytes နဲ့တွက်ပါတယ်။ ဒီ API က fixture read အတွက် lab server ဖြစ်ပြီး internet ပေါ် တိုက်ရိုက် deploy မလုပ်ဘဲ local Compose stack မှာ သုံးပါ။

## `Dockerfile` နဲ့ `.dockerignore`

အောက်က `Dockerfile` က API process အတွက် image ဆောက်ပုံကို သတ်မှတ်ပါတယ်။ `COPY` ကို dependency နဲ့ application code ခွဲထားလို့ `app.py` ပဲ ပြောင်းရင် Python packages ထည့်ထားတဲ့ build layer ကို ပြန်သုံးနိုင်ပါတယ်။

```dockerfile
FROM python:3.13-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
COPY requirements.txt ./
RUN python -m pip install --no-cache-dir -r requirements.txt
COPY app.py ./
USER 10001
EXPOSE 8080
CMD ["python", "app.py"]
```

`.dockerignore` ထဲမှာ build အတွက် မလိုတဲ့ data တွေ စာရင်းပြုစုပါ။

```text
.env
.git
__pycache__
db/
```

**Build context** က Docker build အတွက် read လုပ်နိုင်တဲ့ project files ပါ။ `.dockerignore` က `.env` နဲ့ DB init file ကို အဲဒီ context ထဲ မပါစေပါဘူး။ `USER 10001` က container ထဲမှာ API ကို root မဟုတ်တဲ့ numeric user အနေနဲ့ run ပါမယ်။ `EXPOSE` က container port ကို မှတ်သားပေးပါတယ်။ Host မှာ ခေါ်လို့ရအောင် Compose `ports` နဲ့ သီးသန့် publish လုပ်မယ်။

```bash
docker build -t order-tracker-api:lab .
docker image ls order-tracker-api
```

Build အောင်ရင် `order-tracker-api` နဲ့ tag `lab` ကို တွေ့မယ်။ `requirements.txt not found` ဆို project root နဲ့ နာမည်၊ `.dockerignore` ကို စစ်ပါ။ Base image pull မရရင် registry connectivity ကို စစ်ပါ။ ဒီအဆင့်မှာ API ကို image အဖြစ် ဆောက်ပြီးပါပြီ။ PostgreSQL ချိတ်ဆက်မှုကို အခန်း ၃ မှာ အတူ run ပြီး စစ်ပါမယ်။

**နားလည်မှုစစ်ဆေးချက်။** `.env` က DB password ပြောင်းပြီး API image ကို build ပြန်လုပ်ဖို့ လိုသလား။ **အဖြေ။** Password ကို runtime environment နဲ့ ပေးထားလို့ image ထပ်ဆောက်စရာ မလိုပါဘူး။ API container ကို updated environment နဲ့ recreate လုပ်ရမယ်။ PostgreSQL volume အဟောင်းက role password ကတော့ database ထဲ သီးသန့် ပြောင်းရမယ်။

[Dockerfile reference](https://docs.docker.com/reference/dockerfile/) · [Build context](https://docs.docker.com/build/concepts/context/) · [Psycopg parameter binding](https://www.psycopg.org/psycopg3/docs/basic/params.html) · [Psycopg 3.3.10](https://pypi.org/project/psycopg/3.3.10/)
