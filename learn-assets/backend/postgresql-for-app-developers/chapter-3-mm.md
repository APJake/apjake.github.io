---
title: "၃။ Index နဲ့ EXPLAIN သုံးပြီး Order Feed ကို စစ်မယ်"
---

Customer တစ်ယောက်အတွက် နောက်ဆုံး orders ၂၀ ခု ပြဖို့ လိုတယ်ဆိုပါစို့။ Rows သုံးခုပဲရှိတဲ့ lab မှာ query မြန်နေပါလိမ့်မယ်။ Rows နှစ်သောင်းရှိလာရင် ဘယ် rows ဖတ်ရမလဲနဲ့ ဘယ်လိုစီရမလဲကို database က ရွေးရတယ်။ **Index** က row တွေကို သတ်မှတ်ထားတဲ့ columns အလိုက် ရှာနိုင်မယ့် data structure ပါ။ ဒီဥပမာမှာ customer ကို အရင်ရွေး၊ ပြီးရင် အသစ်ဆုံးကနေ စီချင်ပါတယ်။ အဲဒီအစဉ်နဲ့ကိုက်တဲ့ B-tree index တစ်ခု စမ်းပါမယ်။

## ဖတ်ရမယ့် query ကို အရင် သတ်မှတ်မယ်

အောက်က SQL ကို `order_tracker_lab` ရဲ့ `psql` session ထဲ run ပါ။ `BEGIN` နဲ့ စထားလို့ နောက်ဆုံး `ROLLBACK` လုပ်ရင် probe rows နဲ့ ဒီအခန်းက index ပြန်ဖယ်သွားမယ်။ အခန်း ၁ ရဲ့ data ကို ဆက်သုံးနိုင်ပါတယ်။

```sql
BEGIN;

INSERT INTO orders (public_id, customer_id, title, status, created_at)
SELECT 'BENCH-' || n, c.id, 'Synthetic order', 'Delivered',
       timestamptz '2025-02-01 00:00:00+00' + n * interval '1 second'
FROM generate_series(1, 20000) AS g(n)
JOIN customers AS c
  ON c.email = CASE WHEN n % 100 = 0 THEN 'mina@example.test'
                    ELSE 'kai@example.test' END;

ANALYZE orders;

EXPLAIN (ANALYZE, BUFFERS)
SELECT public_id, title, status
FROM orders
WHERE customer_id = (SELECT id FROM customers WHERE email = 'mina@example.test')
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

`generate_series` က `1` ကနေ `20000` အထိ numbers ထုတ်ပေးတယ်။ ရာဂဏန်းတစ်ခုစီမှာ Mina ကို ပေးထားလို့ သူ့ rows က data စုစုပေါင်းထဲ သိပ်မများပါဘူး။ `ANALYZE orders` က table ရဲ့ statistics တွေ စုစေတယ်။ Query planner က ဘယ်လိုဖတ်မလဲ ခန့်မှန်းရွေးတဲ့အခါ အဲဒီ statistics ကို သုံးတယ်။ ဒီနေရာမှာ `EXPLAIN (ANALYZE, BUFFERS)` က `SELECT` ကို တကယ် run ပြီး ဖြစ်ခဲ့တာကိုပါ ပြတာပါ။ Row ပြောင်းစေတဲ့ query ကို စမ်းမယ်ဆို `ANALYZE` ပါတဲ့ `EXPLAIN` က ပြောင်းလဲမှုကိုပါ တကယ်လုပ်တယ်ဆိုတာ မှတ်ထားပါ။

## Index ထည့်ပြီး query တူတူ ပြန်တိုင်းမယ်

```sql
CREATE INDEX orders_customer_feed_idx
ON orders (customer_id, created_at DESC, id DESC);

EXPLAIN (ANALYZE, BUFFERS)
SELECT public_id, title, status
FROM orders
WHERE customer_id = (SELECT id FROM customers WHERE email = 'mina@example.test')
ORDER BY created_at DESC, id DESC
LIMIT 20;

ROLLBACK;
ANALYZE orders;
```

ဒီ index ကို **multicolumn index** လို့ခေါ်တယ်။ `customer_id` က lookup ကို အရင်ကျဉ်းစေတယ်။ အဲဒီ customer ရဲ့ entries ထဲမှာ `created_at` နဲ့ `id` အစဉ် အသစ်ဆုံးဘက်ကနေ ဖတ်နိုင်တော့ `LIMIT 20` အတွက် အကျိုးရှိနိုင်တယ်။ `public_id` ရဲ့ unique index က order code တစ်ခုရှာဖို့ အသုံးဝင်ပြီး ဒီ customer feed ရဲ့ filter နဲ့ ordering ကိုတော့ `orders_customer_feed_idx` က ရည်ရွယ်ထားတယ်။

| Plan မှာ ကြည့်ရမယ့်အရာ | ဖတ်ပုံ |
| --- | --- |
| `Seq Scan` | Table rows တွေကို အစဉ်လိုက် ဖတ်ပြီး condition ကို စစ်နေတာ |
| `Index Scan ... orders_customer_feed_idx` | သတ်မှတ်ထားတဲ့ index ကနေ ကိုက်ညီတဲ့ rows ကို ရှာနေတာ |
| `Sort` | Rows ဖတ်ပြီးမှ query လိုချင်တဲ့ အစဉ်အတိုင်း ထပ်စီနေတာ |
| `actual rows` နဲ့ `Buffers` | Node တစ်ခုစီက ပြန်ထုတ်တဲ့ rows နဲ့ ချိတ်ဖတ်ခဲ့တဲ့ buffer အမျိုးအစားတွေ |

Expected result က query နှစ်ခုလုံး row ၂၀ ပြန်ပေးတာပါ။ ပုံမှန်အားဖြင့် index မရှိသေးရင် `orders` အတွက် scan နဲ့ `Sort`၊ index ထည့်ပြီးရင် `orders_customer_feed_idx` ကို အသုံးပြုနိုင်မယ်။ Machine တစ်လုံးနဲ့တစ်လုံး elapsed time မတူလို့ milliseconds အတိအကျကို ဦးတည်ချက်အဖြစ် မယူပါနဲ့။ `Seq Scan` ဆက်တွေ့ရင် အခန်း ၁ က rows သုံးခုပဲ ရှိနေသေးသလား၊ `ANALYZE` run ခဲ့သလား၊ `ORDER BY` အစဉ် မှန်လား ပြန်စစ်ပါ။ သေးတဲ့ table အတွက် table scan ကို planner က စရိတ်သက်သာမယ်လို့ ရွေးနိုင်ပါတယ်။

Index တစ်ခု ထပ်ထည့်တိုင်း disk space ယူပြီး `INSERT`၊ `UPDATE` နဲ့ `DELETE` မှာ index ကိုပါ ထိန်းရပါတယ်။ ဒီအခန်းမှာ စမ်းပြီးဆုံးရင် `ROLLBACK` ပြန်လုပ်ထားလို့ index မရှိတော့တာ ပုံမှန်ပါ။ တကယ့် rollout မှာ ကိုယ်မြန်စေချင်တဲ့ query နဲ့ sample plan ကို migration review မှာ ပြနိုင်ပါတယ်။

**နားလည်မှုစစ်ဆေးချက်။** Feed က `customer_id` တစ်ယောက်ထဲ filter လုပ်တယ်။ B-tree index ကို `created_at` နဲ့ စရင် ဘာကွာနိုင်လဲ။ **အဖြေ။** အချိန်အလိုက် ဖတ်နိုင်ပေမယ့် customer တစ်ယောက်ရဲ့ entries ကို အစမှာ ကျဉ်းမချနိုင်လို့ တခြား customers ရဲ့ entries တွေကိုပါ စစ်ရနိုင်ပါတယ်။ ဒီ query နဲ့ ကိုက်တာကို နှစ်မျိုးလုံး `EXPLAIN` နဲ့ နှိုင်းယှဉ်နိုင်ပါတယ်။

[Multicolumn indexes](https://www.postgresql.org/docs/18/indexes-multicolumn.html) · [Indexes and ORDER BY](https://www.postgresql.org/docs/18/indexes-ordering.html) · [Using EXPLAIN](https://www.postgresql.org/docs/18/using-explain.html)
