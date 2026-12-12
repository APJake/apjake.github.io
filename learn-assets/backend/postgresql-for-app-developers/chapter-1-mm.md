---
title: "၁။ Order တစ်ခုကနေ Database Schema ဆောက်မယ်"
---

Order Tracker မှာ `A-101 · Coffee beans · Shipped` လို့ မြင်ရပါတယ်။ အဲဒီ order ကို နှိပ်ရင် customer၊ item နှစ်အိတ်နဲ့ မှာခဲ့တဲ့အချိန်က ဈေးကို ပြရမယ်။ မနက်ဖြန် product ဈေးတက်သွားရင် မနေ့က order ရဲ့ ငွေပမာဏက အရင်အတိုင်း ရှိနေသင့်ပါတယ်။ ဒီလို အချက်တွေကို database ထဲ ဘယ်လို ခွဲသိမ်းမလဲ ဆိုတာက ဒီသင်ခန်းစာရဲ့ အစပါ။

| အခန်း | လုပ်နိုင်မယ့်အရာ |
| --- | --- |
| ၁ | local database ထဲ schema နဲ့ fixture data ထည့်မယ် |
| ၂ | order list နဲ့ detail ကို joins နဲ့ဖတ်ပြီး JSON ထုတ်မယ် |
| ၃ | order feed ကို index တပ်ပြီး `EXPLAIN` နဲ့ စစ်မယ် |
| ၄ | stock လျှော့တာနဲ့ order တင်တာကို transaction တစ်ခုထဲ လုပ်မယ် |
| ၅ | app အဟောင်း ဆက်သုံးနိုင်အောင် schema တိုးပြီး migration စမ်းမယ် |

## Local lab ကို စမယ်

PostgreSQL 16 သို့မဟုတ် နောက်ပိုင်း version၊ `psql` client နဲ့ database ဖန်တီးခွင့်ရှိတဲ့ local role တစ်ခု လိုပါတယ်။ Installation နည်းလမ်းက OS အလိုက် ကွာတာကြောင့် installer ရဲ့ လမ်းညွှန်အတိုင်း server စပြီး terminal မှာ `psql --version` စစ်ပါ။ `psql` က SQL ပို့ပြီး result ဖတ်ဖို့ terminal program ပါ။ Version စာသားပေါ်တာက client ရှိကြောင်း ပြတာပါ။ Server ချိတ်မိမှ SQL run နိုင်ပါတယ်။ [PostgreSQL Downloads](https://www.postgresql.org/download/)

အောက်က commands တွေကို **terminal** မှာ run ပါ။ Existing database နဲ့ မရောစေဖို့ နာမည်သီးသန့် ထားပါတယ်။ `createdb` နဲ့ `psql` က သင့် local setup ရဲ့ default connection settings ကို သုံးပါတယ်။ Connector က username သို့ port သီးသန့်လိုရင် နှစ်ခုလုံးမှာ `-U YOUR_ROLE`၊ `-p YOUR_PORT` စတဲ့ options ကို တူတူပေးပါ။ Role က database ဖန်တီးခွင့် မရှိရင် installer က ပေးထားတဲ့ local admin role ကို သုံးပါ။

```bash
psql --version
createdb order_tracker_lab
psql -X -v ON_ERROR_STOP=1 -d order_tracker_lab
```

`order_tracker_lab=#` သို့မဟုတ် `order_tracker_lab=>` prompt ပေါ်လာရင် **အောက်က SQL ကို `psql` ထဲမှာ** ဆက်ရေးပါ။ `-X` က personal startup config မဖတ်စေဘဲ lab ကို တစ်သမတ်တည်း run စေပါတယ်။ `ON_ERROR_STOP` က script အဖြစ် run ရင် အမှားတစ်ခုမှာ ရပ်စေပါတယ်။ `connection refused` ဆို server နဲ့ port ကို စစ်ပါ။ `role ... does not exist` ဆို connection role ကို စစ်ပါ။ `database ... already exists` ဆို အရင် lab ရှိနေသလား စစ်ပြီး fresh database နာမည် ရွေးနိုင်ပါတယ်။

## ဘာကို ဘယ် table မှာ ထားမလဲ

![Customer တစ်ယောက်က order အများကြီး ရှိနိုင်တယ်။ Order တစ်ခုမှာ line items အများကြီး ရှိနိုင်ပြီး line item တစ်ခုက product တစ်မျိုးကို ညွှန်းတယ်။](order-schema.png)

**Schema** ဆိုတာ tables၊ columns နဲ့ data မှန်ဖို့ စစ်မယ့် rules တွေ စုထားတဲ့ ဖွဲ့စည်းပုံပါ။ ဒီ lab မှာ default `public` schema ထဲ tables လေးခု ထည့်မယ်။ `orders.id` က database က အလိုအလျောက် ထုတ်တဲ့ အတွင်းသုံး ID ပါ။ `orders.public_id` က app မှာ ပြမယ့် `A-101` လို code ပါ။ `order_items` ထဲက quantity နဲ့ ဈေးကို ကြည့်ရင် order မှာတုန်းက တန်ဖိုး ပြန်တွက်လို့ရပါတယ်။ `price_minor = 450` ဆို ဒီ USD lab မှာ 450 cents၊ ပြတဲ့အခါ `$4.50` ဖြစ်ပါတယ်။

**Primary key** က row တစ်ခုကို တိတိကျကျ ရွေးနိုင်စေတယ်။ **Foreign key** က ညွှန်းထားတဲ့ parent row တကယ်ရှိကြောင်း စစ်တယ်။ `CHECK` က quantity သုညထက်ကြီးရမယ်လို rule ထည့်ဖို့ အသုံးပြုပါတယ်။ `NOT NULL` က value မပါဘဲ မသိမ်းနိုင်အောင် ကန့်သတ်တယ်။

```sql
CREATE TABLE customers (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE
);

CREATE TABLE products (
  sku text PRIMARY KEY,
  title text NOT NULL,
  price_minor integer NOT NULL CHECK (price_minor >= 0),
  stock integer NOT NULL CHECK (stock >= 0)
);

CREATE TABLE orders (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_id text NOT NULL UNIQUE,
  customer_id bigint NOT NULL REFERENCES customers(id),
  title text NOT NULL,
  status text NOT NULL CHECK (status IN ('Pending', 'Shipped', 'Delivered', 'Cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  order_id bigint NOT NULL REFERENCES orders(id),
  sku text NOT NULL REFERENCES products(sku),
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price_minor integer NOT NULL CHECK (unit_price_minor >= 0),
  PRIMARY KEY (order_id, sku)
);
```

`order_items` မှာ `(order_id, sku)` နှစ်ခုပေါင်းမှ unique ဖြစ်ရမယ်။ ဒါကြောင့် `COFFEE` တစ်မျိုးကို အခြား orders တွေမှာ သုံးနိုင်ပြီး order တစ်ခုတည်းမှာ quantity နဲ့ စုပြနိုင်ပါတယ်။ `created_at` က `timestamptz` ဖြစ်လို့ အချိန်တစ်မှတ်ကို သိမ်းတယ်။ ပြန်ပြတဲ့ timezone က session setting အလိုက် ကွာနိုင်ပါတယ်။ Lab output တူအောင် အောက်မှာ UTC သတ်မှတ်ပါမယ်။

## Fixture data ထည့်မယ်

**Fixture** က စမ်းသပ်မှုတိုင်း တူညီတဲ့ result ရအောင် ရည်ရွယ်ပြီး ကြိုသတ်မှတ်ထားတဲ့ data ပါ။ `A-103` နဲ့ customer `Nadi` ကို row မပြည့်တဲ့အခါ joins ဘယ်လို ပြုမူလဲ စမ်းနိုင်ဖို့ ထားပါတယ်။

```sql
SET TIME ZONE 'UTC';

INSERT INTO customers (email) VALUES
  ('mina@example.test'), ('kai@example.test'), ('nadi@example.test');

INSERT INTO products (sku, title, price_minor, stock) VALUES
  ('COFFEE', 'Coffee beans', 450, 5),
  ('FILTER', 'Paper filters', 250, 20);

INSERT INTO orders (public_id, customer_id, title, status, created_at)
SELECT v.public_id, c.id, v.title, v.status, v.created_at::timestamptz
FROM (VALUES
  ('A-101', 'mina@example.test', 'Coffee beans', 'Shipped', '2025-01-01 09:00:00+00'),
  ('A-102', 'mina@example.test', 'Paper filters', 'Delivered', '2025-01-02 09:00:00+00'),
  ('A-103', 'kai@example.test', 'Starter order', 'Pending', '2025-01-03 09:00:00+00')
) AS v(public_id, email, title, status, created_at)
JOIN customers AS c ON c.email = v.email;

INSERT INTO order_items (order_id, sku, quantity, unit_price_minor)
SELECT o.id, v.sku, v.quantity, v.price_minor
FROM (VALUES ('A-101', 'COFFEE', 2, 450), ('A-102', 'FILTER', 1, 250))
  AS v(public_id, sku, quantity, price_minor)
JOIN orders AS o ON o.public_id = v.public_id;

SELECT public_id, title, status FROM orders ORDER BY public_id;
```

Output မှာ `A-101 Shipped`၊ `A-102 Delivered` နဲ့ `A-103 Pending` ဆိုပြီး rows သုံးခု ရသင့်တယ်။ `\dt` နဲ့ table စာရင်း၊ `\d orders` နဲ့ columns၊ constraints တွေကို ကြည့်နိုင်ပါတယ်။ `duplicate key` တွေ့ရင် fixture ကို အရင်ထည့်ထားပြီးသား ဖြစ်နိုင်ပါတယ်။ နောက်အခန်းတွေအတွက် ဒီ database ကို ဆက်သုံးပါ။

**နားလည်မှုစစ်ဆေးချက်။** Product ရဲ့ လက်ရှိဈေး `450` ကနေ `550` ဖြစ်သွားရင် `A-101` ရဲ့ total ကို ဘယ် column နဲ့ တွက်မလဲ။ **အဖြေ။** `order_items.unit_price_minor × quantity` ကို သုံးလို့ `450 × 2 = 900` cents ပဲ ဖြစ်မယ်။ Product ရဲ့ လက်ရှိဈေးကိုတော့ order အသစ်တင်ချိန်မှာ သုံးပါမယ်။

[PostgreSQL 18 constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) · [Identity columns](https://www.postgresql.org/docs/18/ddl-identity-columns.html) · [psql reference](https://www.postgresql.org/docs/18/app-psql.html)
