---
title: "၅။ Stack ကို စစ်ပြီး API Port ပြောင်းတဲ့ လက်တွေ့ Project"
---

ကိုယ့် laptop မှာ Web UI တစ်ခုက port `8080` သုံးနေပြီဆိုပါစို့။ Order Tracker ကို local port `8081` ဆီ ရွှေ့ပြီး API → DB လမ်းကြောင်း၊ JSON contract နဲ့ DB data ဆက်ကောင်းနေတာ အတည်ပြုရမယ်။ ဒါက config အပြောင်းအလဲ တစ်ခုက ဘယ် layer အထိ သက်ရောက်လဲ စစ်တဲ့ capstone ပါ။

## မရတဲ့အခါ ဘယ် check ကနေ စမလဲ

အရင် `docker compose config --quiet` နဲ့ syntax/config ပြည့်မပြည့် စစ်ပါ။ ပြီးရင် `docker compose ps` မှာ services ရှိမရှိနဲ့ port ဘယ်လို publish ဖြစ်နေလဲ ဖတ်ပါ။ Browser သို့မဟုတ် Flutter app မှာ error တွေ့ရင် first check ကို terminal မှာ ပြန်ခွဲထုတ်ပါ။

![Config မှန်လား၊ services လည်လား၊ host က API ခေါ်လို့ရလား၊ API က DB ချိတ်နိုင်လားဆိုတာ အဆင့်လိုက် ခွဲစစ်တဲ့ပုံ။](stack-checks.png)

| တွေ့ရတဲ့အခြေအနေ | အရင်လုပ်မယ့် check |
| --- | --- |
| `DB_PASSWORD` လိုကြောင်း ပြတယ် | Project root က `.env` နဲ့ variable နာမည် ချိတ်မိလား စစ် |
| `port is already allocated` | Host port ကို တခြား process သုံးနေသလား စစ်ပြီး `API_PORT` ပြောင်း |
| `curl` က connection refused | `docker compose ps` မှာ API service နဲ့ published port ရှိလား ကြည့် |
| `/orders` က `503` | `docker compose logs --tail=25 api db` နဲ့ DB service၊ auth နဲ့ schema အခြေအနေ ကြည့် |
| DB healthy ဖြစ်ပြီး rows မပြ | မှန်တဲ့ DB name၊ volume နဲ့ seed ပြီးမပြီး DB ထဲ ဝင်စစ် |

```bash
docker compose config --quiet
docker compose ps
docker compose logs --tail=25 api db
docker compose exec -T api python -c 'import os,socket; print(os.environ["DB_HOST"], socket.gethostbyname(os.environ["DB_HOST"]))'
```

နောက်ဆုံး check က `db` နဲ့ IP တစ်ခု ပေးရမယ်။ IP က recreate လုပ်ပြီးနောက် ပြောင်းနိုင်ပါတယ်။ Service name ကို သုံးထားလို့ API က IP အဟောင်းကို code ထဲ ထည့်မှတ်ထားစရာ မလိုပါဘူး။ DNS resolve ဖြစ်တာနဲ့ database login အောင်မြင်ပြီလို့ မယူဆပါနဲ့။ `/health` က login နဲ့ table access ကိုပါ ထပ်စစ်ပေးပါတယ်။

## Project — host port ကို 8081 ပြောင်းပြီး စစ်မယ်

1. အခန်း ၄ ရဲ့ `A-104` ပါတဲ့ `/orders` result ကို အရင်စစ်ပါ။ Project root ရဲ့ `.env` ထဲ `API_PORT=8081` လို့ ပြောင်းပါ။ Shell ထဲမှာ `API_PORT` export လုပ်ထားရင် အဲဒီ override ကိုလည်း စစ်ပါ။
2. Compose ရဲ့ local publish mapping အသစ်အတွက် `docker compose up -d --wait` run ပါ။ `restart api` က container အဟောင်းကို ပြန်စတာဖြစ်လို့ config အပြောင်းအလဲကို apply လုပ်ဖို့ `up` သုံးပါ။
3. `docker compose ps` မှာ `127.0.0.1:8081->8080/tcp` ကို ရှာပါ။ API process က container အတွင်း port `8080` ကိုပဲ listen ဆက်လုပ်ပြီး DB ဆီ `db:5432` နဲ့ ဆက်သွယ်တယ်။

```bash
docker compose up -d --wait
docker compose ps
curl -fsS http://127.0.0.1:8081/health
curl -fsS http://127.0.0.1:8081/orders
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8081/missing
```

အောင်ရင် health `{"ok": true}`၊ order list မှာ `A-104` နဲ့ fixture rows၊ နောက်ဆုံး command မှာ `404` ရပါမယ်။ `/orders` ကို Flutter Basics / Intermediate က parser နဲ့ ချိတ်ဆက်စမ်းချင်ရင် real HTTP client သုံးတဲ့ လမ်းကြောင်းမှာ base URL ကို developer configuration ကနေ ပေးပါ။ ကိုယ့် phone ထဲက `127.0.0.1` က phone ကိုယ်တိုင်ကို ညွှန်းပါတယ်။ Docker lab ရဲ့ curl checks ကို host ပေါ်မှာပဲ အရင်အောင်အောင် စစ်ထားပါ။

**ဖြေရှင်းချက်။** Host binding `8080` → `8081` ပဲ ပြောင်းတာဖြစ်လို့ `DB_PORT`၊ `DB_HOST` နဲ့ `pgdata` ကို ပြောင်းစရာ မလိုပါဘူး။ Data volume တူနေတဲ့အတွက် `A-104` ဆက်ရှိတယ်။ ကိုယ့် lab မှာ port အဟောင်းကို ပြန်သုံးချင်ရင် `.env` ပြန်ပြင်ပြီး `docker compose up -d --wait` run ပါ။ Lab ပြီးသွားရင် `docker compose down` နဲ့ containers ရပ်ထားပြီး volume ကို ဆက်ထားနိုင်ပါတယ်။

## နောက်ဆုံး စစ်ဆေးရန်

- [ ] Docker image နဲ့ running container ကွာပုံ၊ `Dockerfile` နဲ့ `compose.yaml` တာဝန်ကို ရှင်းပြနိုင်တယ်။
- [ ] Compose `.env` interpolation နဲ့ container runtime `environment` ကို နေရာခွဲဖတ်နိုင်တယ်။
- [ ] Host → API လမ်းကြောင်းနဲ့ API → DB လမ်းကြောင်းကို တိတိကျကျ ပြနိုင်တယ်။
- [ ] `/orders` က Flutter parser အတွက် `id`၊ `title`၊ `status` ပါတဲ့ JSON array ပြန်တယ်။
- [ ] DB ပြတ်ရင် `503` တွေ့တယ်။ DB ပြန်ရရင် API ပြန်ဖတ်နိုင်တယ်။
- [ ] `down`→`up` အပြီး `A-104` ကျန်ပြီး host port အသစ်က API ကို ခေါ်လို့ရတယ်။

[Compose config](https://docs.docker.com/reference/cli/docker/compose/config/) · [Compose up](https://docs.docker.com/reference/cli/docker/compose/up/) · [Port publishing](https://docs.docker.com/engine/network/port-publishing/)
