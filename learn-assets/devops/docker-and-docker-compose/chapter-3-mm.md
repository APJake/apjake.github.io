---
title: "၃။ Compose နဲ့ API၊ PostgreSQL ကို တွဲဖွင့်မယ်"
---

Host terminal က `/orders` ကိုခေါ်ရင် API container ဆီ ရောက်ရမယ်။ API ထဲက database connection က Compose network ကိုဖြတ်ပြီး PostgreSQL ဆီ သွားရမယ်။ ဒီလမ်းကြောင်းနှစ်ခုမှာ host နာမည်နဲ့ port မတူပါဘူး။ `compose.yaml` ထဲမှာ နှစ်ခုလုံးကို တစ်နေရာတည်း သတ်မှတ်မယ်။

![Host က localhost 8080 မှာ API ကို ခေါ်တယ်။ API က Compose network ထဲ db 5432 ကို သုံးတယ်။ PostgreSQL data က named volume မှာ ကျန်တယ်။](compose-network.png)

## `.env`၊ `.gitignore` နဲ့ `compose.yaml`

Project root မှာ `.env` ဖန်တီးပါ။ အောက်က password က စမ်းသပ်ဖို့ ထည့်ထားတဲ့ local value ပါ။ ကိုယ့်စနစ်အတွက် ထပ်သုံးနေတဲ့ password ကို မထည့်ပါနဲ့။ Git repo တစ်ခုထဲ lab folder သိမ်းမယ်ဆို `.gitignore` မှာ `.env` line ထည့်ပါ။

```dotenv
DB_PASSWORD=orderlab-local-only
API_PORT=8080
```

`compose.yaml` ကို ဖန်တီးပါ။ **Service** က Compose က ခေါ်ပြီး စတင်၊ ပြန်ဖန်တီးနိုင်တဲ့ app အပိုင်းတစ်ခုပါ။ ဒီ lab မှာ service နှစ်ခုက `db` နဲ့ `api` ပါ။

```yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_DB: order_tracker
      POSTGRES_USER: order_lab
      POSTGRES_PASSWORD: "${DB_PASSWORD:?Set DB_PASSWORD in .env}"
    volumes:
      - pgdata:/var/lib/postgresql/data
      - ./db/01-init.sql:/docker-entrypoint-initdb.d/01-init.sql:ro
    healthcheck:
      test:
        - CMD-SHELL
        - >-
          pg_isready -h 127.0.0.1 -U "$${POSTGRES_USER}" -d "$${POSTGRES_DB}"
      interval: 2s
      timeout: 3s
      retries: 20

  api:
    build: .
    environment:
      DB_HOST: db
      DB_PORT: "5432"
      DB_NAME: order_tracker
      DB_USER: order_lab
      DB_PASSWORD: "${DB_PASSWORD:?Set DB_PASSWORD in .env}"
    depends_on:
      db:
        condition: service_healthy
    ports:
      - "127.0.0.1:${API_PORT:-8080}:8080"
    healthcheck:
      test:
        - CMD
        - python
        - -c
        - >-
          import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/health', timeout=2).close()
      interval: 2s
      timeout: 3s
      retries: 15

volumes:
  pgdata:
```

| နေရာ | သုံးမယ့် address | အကြောင်းရင်း |
| --- | --- | --- |
| Host terminal | `127.0.0.1:8080` | API port ကို Host ရဲ့ loopback address မှာ publish ထားတယ် |
| API container | `db:5432` | Compose network က service name `db` ကို database container ဆီ ဖြေရှင်းပေးတယ် |
| DB healthcheck | `127.0.0.1:5432` | Check ကို DB container ကိုယ်တိုင်မှာ run တယ် |

Compose က `.env` က value ကို `${DB_PASSWORD}` နေရာမှာ အစားထိုးတယ်။ Service `environment` block ကမှ အဲဒီ value ကို container process ဆီ ပေးတယ်။ Shell ထဲမှာ နာမည်တူ variable ရှိရင် interpolation မှာ ဦးစားပေးနိုင်လို့ မျှော်လင့်ထားတာနဲ့ မကိုက်ရင် terminal ကိုပါ စစ်ပါ။ `$$` က Compose အစားထိုးခြင်းကို ကျော်ပြီး container shell ဆီ `$` ပို့ပေးတာပါ။ Healthcheck ထဲက `POSTGRES_USER` ကို container စပြီးမှ အဲဒီ shell က ဖတ်ပါမယ်။

`service_healthy` က DB healthcheck အောင်တဲ့အထိ API စမယ့် အချိန်ကို စောင့်စေတယ်။ `pg_isready` က PostgreSQL connections လက်ခံနိုင်ပြီလား စစ်တယ်။ Schema လိုအပ်ချက်ကို API ကိုယ်တိုင် `/health` နဲ့ ထပ်စစ်တယ်။ API healthcheck က container ထဲက `127.0.0.1:8080` ကိုပဲ သုံးလို့ host port ကို ပြောင်းလည်း အလုပ်လုပ်နိုင်ပါတယ်။ DB မှာ `ports` မထည့်ထားလို့ API က default network ထဲမှာပဲ ဆက်သွယ်ပါတယ်။ ဒီ lab ရဲ့ `order_lab` က image က စတင်ဖန်တီးတဲ့ local bootstrap role ပါ။ Deploy လုပ်မယ့် API အတွက် ခွင့်ပြုချက်နည်းတဲ့ role သီးသန့် ထားသင့်ပါတယ်။

## `db/01-init.sql` နဲ့ fixture ထည့်မယ်

PostgreSQL guide က database model ထဲက read endpoint အတွက် လိုတဲ့ tables နှစ်ခုပဲ ဒီ lab မှာ ဖန်တီးပါမယ်။ အောက်က SQL ကို `db/01-init.sql` မှာ သိမ်းပါ။ Init script က database data folder အသစ် စတင်တဲ့အချိန် run ပါမယ်။ `:ro` နဲ့ mount ထားတာက container က host SQL file ကို ပြန်မရေးနိုင်အောင် သတ်မှတ်တာပါ။

```sql
BEGIN;

CREATE TABLE customers (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE
);

CREATE TABLE orders (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_id text NOT NULL UNIQUE,
  customer_id bigint NOT NULL REFERENCES customers(id),
  title text NOT NULL,
  status text NOT NULL CHECK (status IN ('Pending', 'Shipped', 'Delivered', 'Cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO customers (email) VALUES ('mina@example.test');

INSERT INTO orders (public_id, customer_id, title, status, created_at)
SELECT v.public_id, c.id, v.title, v.status, v.created_at::timestamptz
FROM (VALUES
  ('A-101', 'Coffee beans', 'Shipped', '2025-01-01T09:00:00Z'),
  ('A-102', 'Paper filters', 'Delivered', '2025-01-02T09:00:00Z')
) AS v(public_id, title, status, created_at)
CROSS JOIN customers AS c
WHERE c.email = 'mina@example.test';

COMMIT;
```

## စပြီး HTTP response စစ်မယ်

Project root terminal မှာ အောက်ကအတိုင်း run ပါ။ `config --quiet` က merged YAML နဲ့ required config ကို စစ်ပြီး password values ကို terminal ပေါ် မထုတ်ပါဘူး။ `--wait` က services running သို့မဟုတ် healthy ဖြစ်တဲ့အထိ စောင့်ပေးတယ်။

```bash
docker compose config --quiet
docker compose up --build -d --wait
docker compose ps
curl -fsS http://127.0.0.1:8080/health
curl -fsS http://127.0.0.1:8080/orders
```

ဥပမာ output မှာ `{"ok": true}` ပြီးတော့ `[{"id":"A-102","title":"Paper filters","status":"Delivered"},{"id":"A-101","title":"Coffee beans","status":"Shipped"}]` လို့ ရပါမယ်။ JSON whitespace က ကွာနိုင်တယ်။ `API_PORT` ကို ပြောင်းထားရင် curl URL ထဲမှာလည်း အဲဒီ port သုံးပါ။ API container ကနေ database ကို မရရင် `DB_HOST` က `db` ဖြစ်လား၊ `docker compose ps` မှာ DB healthy ဖြစ်လား စစ်ပါ။ `8080` သုံးပြီးသားဆို `.env` မှာ `API_PORT` ပြောင်းပြီး `docker compose up -d --wait` ပြန် run ပါ။

**နားလည်မှုစစ်ဆေးချက်။** API container ထဲက `DB_HOST=localhost` ဘာကြောင့် connection မရနိုင်လဲ။ **အဖြေ။** Container တစ်ခုစီရဲ့ loopback က အဲဒီ container ကိုပဲ ညွှန်းတယ်။ Database က အခြား service `db` ဖြစ်လို့ `db:5432` ကို သုံးရပါတယ်။

[Compose networking](https://docs.docker.com/compose/how-tos/networking/) · [Service startup order](https://docs.docker.com/compose/how-tos/startup-order/) · [Compose interpolation](https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/) · [PostgreSQL Docker Official Image](https://hub.docker.com/_/postgres)
