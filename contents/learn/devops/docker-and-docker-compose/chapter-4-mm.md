---
title: "၄။ Named Volume၊ Restart နဲ့ Database Failure ကို စမ်းမယ်"
---

Order Tracker မှာ `A-104` ထည့်ပြီး API container အသစ်လုပ်မယ်ဆိုပါစို့။ Order က API container ထဲမှာ ရေးထားတဲ့ file မဟုတ်လို့ API ပြန်ဆောက်လည်း database မှာ ကျန်ရပါမယ်။ ဒီ lab မှာ database container ကိုပါ ဖျက်ပြီး Compose က ပြန်ဆောက်တဲ့အခါ order ဆက်ရှိနေမလား စစ်မယ်။

**Volume** က Docker က စီမံပေးတဲ့ persistent storage ပါ။ `pgdata` က Compose file ထဲမှာ ရွေးထားတဲ့ volume အမည်ပါ။ Compose project အမည်အလိုက် actual volume name မှာ prefix ပါနိုင်ပါတယ်။ `01-init.sql` ကို ထည့်ထားတဲ့ **bind mount** ကတော့ host ရဲ့ file တစ်ခုကို container ထဲ လမ်းကြောင်းတစ်ခုနဲ့ ချိတ်ထားတာပါ။ `pgdata` ထဲရှိ database files နဲ့ bind mount ထဲရှိ SQL script က တာဝန်ကွာပါတယ်။

## API ဘေးက DB ထဲကို row တစ်ခု ထည့်မယ်

အခန်း ၃ ပြီးတဲ့ project root မှာ အောက်က shell block run ပါ။ `docker compose exec` က လည်နေပြီးသား container ထဲ command တစ်ခု run တယ်။ `-T` က terminal emulation မသုံးဘဲ အောက်က `SQL` block ကို `psql` input အဖြစ် ပေးလို့ရစေတယ်။ Quoted `<<'SQL'` ကြောင့် host shell က block ထဲကစာတွေကို မအစားထိုးပါဘူး။

```bash
docker compose exec -T db sh -c 'psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' <<'SQL'
INSERT INTO orders (public_id, customer_id, title, status)
SELECT 'A-104', id, 'Travel mug', 'Pending'
FROM customers WHERE email = 'mina@example.test'
ON CONFLICT (public_id) DO NOTHING;

SELECT public_id, status FROM orders WHERE public_id = 'A-104';
SQL

curl -fsS http://127.0.0.1:8080/orders
```

ပထမ run မှာ `INSERT 0 1` ပြီး `A-104 | Pending` ပေါ်မယ်။ ပြန်စမ်းရင် `INSERT 0 0` ဖြစ်နိုင်ပြီး row ရှိနေမယ်။ API ရဲ့ JSON ရှေ့ဆုံးမှာ `A-104` ပါရမယ်။ အဲဒီရလဒ်ကို DB မသုံးဘဲ ကြိုရေးထားတဲ့ fixture response ကနေ မရနိုင်တာကြောင့် API က လက်ရှိ DB ကို ဖတ်နေကြောင်း စစ်နိုင်ပါတယ်။

## Containers အသစ်လုပ်ပြီး data ကို ပြန်ဖတ်မယ်

![Compose down က service containers နဲ့ network ကို ဖယ်တယ်။ Named volume ထဲ DB data ကျန်ပြီး up ထပ်ခေါ်တဲ့အခါ DB အသစ်က ပြန်ဖတ်တယ်။](volume-lifecycle.png)

```bash
docker compose down
docker compose up -d --wait
curl -fsS http://127.0.0.1:8080/orders
```

`A-104` ဆက်ပါရမယ်။ `down` က Compose services ရဲ့ containers နဲ့ network ကို ဖယ်ပေးတယ်။ ပုံမှန် `down` မှာ named volume ကျန်လို့ `up` အပြီး DB က အရင် data directory ကို ပြန်သုံးပါတယ်။ `down -v` က ဒီ lab ရဲ့ named volume ပါ ဖယ်နိုင်လို့ rows အဟောင်း ကျန်မကျန် စစ်ချင်တဲ့ exercise မှာ တမင် မသုံးပါဘူး။ Volume ကို ဖျက်လိုက်တာက backup တစ်ခု ရှိတယ်လို့ မဆိုလိုပါဘူး။

`db/01-init.sql` ကို ပြင်ပြီး `up` လုပ်ရုံနဲ့ ရှိပြီးသား volume ရဲ့ schema ချက်ချင်း မပြောင်းပါဘူး။ PostgreSQL image က `/docker-entrypoint-initdb.d/` scripts ကို data directory အသစ်မှာ initialization လုပ်တဲ့အချိန် ပဲ run တယ်။ Schema အပြောင်းအလဲအတွက် migration သီးသန့် run ပါ။ `.env` မှာ `DB_PASSWORD` ပြောင်းရုံနဲ့လည်း DB role password အဟောင်းကို မပြောင်းပါဘူး။ Client configuration နဲ့ database role တန်ဖိုး နှစ်ခုလုံး ကိုက်ရပါတယ်။

## DB ခဏ ရပ်ပြီး API response ကို ကြည့်မယ်

ဒီ failure lab ကို local project ထဲမှာပဲ run ပါ။ API endpoint ကိုခေါ်ဖို့ `-i` သုံးထားတာက response status line နဲ့ body ကို တစ်ခါတည်း မြင်ချင်လို့ပါ။

```bash
docker compose stop db
curl -i --max-time 10 http://127.0.0.1:8080/orders
docker compose logs --tail=15 api
docker compose up -d --wait
curl -fsS http://127.0.0.1:8080/health
```

DB ရပ်နေချိန် `503 Service Unavailable` နဲ့ `{"error": "database unavailable"}` ပြန်ရမယ်။ API logs မှာ exception အမျိုးအစားနဲ့ request status ကို ကြည့်နိုင်တယ်။ Database ပြန်စပြီး checks အောင်ရင် `{"ok": true}` ပြန်လာမယ်။ `depends_on` က startup မှာ စောင့်ဖို့ သုံးတာဖြစ်ပြီး runtime အတွင်း DB ပြတ်သွားရင် API က error ပြန်ပေးပုံကို ကိုယ်တိုင် ကိုင်တွယ်ရပါတယ်။ ဒီ lab မှာ API က request အသစ်တိုင်း DB connection အသစ် လုပ်လို့ DB ပြန်ရတဲ့အခါ နောက် request က အောင်နိုင်ပါတယ်။

**နားလည်မှုစစ်ဆေးချက်။** `docker compose down` ပြီး `up` လုပ်တဲ့အခါ `A-104` ဘယ်မှာရှိနေလဲ။ **အဖြေ။** Host app file သို့မဟုတ် API container ထဲမှာ သိမ်းထားတာ မဟုတ်ဘဲ DB က ပြန်ချိတ်ထားတဲ့ `pgdata` named volume ထဲမှာ ရှိပါတယ်။

[Docker volumes](https://docs.docker.com/engine/storage/volumes/) · [Bind mounts](https://docs.docker.com/engine/storage/bind-mounts/) · [Compose down](https://docs.docker.com/reference/cli/docker/compose/down/) · [Official PostgreSQL init scripts](https://hub.docker.com/_/postgres)
