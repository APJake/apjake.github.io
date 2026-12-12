---
title: "၂။ Joins နဲ့ Order List၊ Detail ကို ဖတ်မယ်"
---

Order Tracker ရဲ့ list screen မှာ `A-101` နဲ့ `Shipped` ပဲ လိုပါတယ်။ Detail screen ကတော့ `Coffee beans` နှစ်အိတ်၊ တစ်အိတ် `$4.50` ဆိုတာ ထပ်လိုတယ်။ ဒီနှစ်မျိုးအတွက် SQL query သီးသန့် ရေးပါမယ်။ UI က ဘာလိုချင်လဲဆိုတာ သိရင် ဘယ် table ကို ချိတ်ရမလဲ၊ row ဘယ်နှခု ပြန်လာသင့်လဲ ဆုံးဖြတ်ရ လွယ်ပါတယ်။

အခန်း ၁ က `order_tracker_lab` database ကို `psql` နဲ့ ဆက်ချိတ်ထားပါ။ SQL blocks တွေကို အစဉ်လိုက် run လို့ရပါတယ်။

## INNER JOIN နဲ့ တကယ်ရှိတဲ့ order items ဖတ်မယ်

`JOIN` က tables နှစ်ခုထဲက သတ်မှတ်ချက်ကိုက်တဲ့ rows တွေကို query result မှာ တွဲပေးတယ်။ `ON` က ဘယ် columns နဲ့ ကိုက်ရမလဲ သတ်မှတ်ပါတယ်။ အောက်က query မှာ order ချင်း `order_id` နဲ့ချိတ်ပြီး product ကို `sku` နဲ့ ဆက်ချိတ်ပါတယ်။

```sql
SELECT o.public_id, p.title, i.quantity, i.unit_price_minor,
       i.quantity::bigint * i.unit_price_minor AS line_total_minor
FROM orders AS o
JOIN order_items AS i ON i.order_id = o.id
JOIN products AS p ON p.sku = i.sku
WHERE o.public_id = 'A-101'
ORDER BY i.sku;
```

`A-101 | Coffee beans | 2 | 450 | 900` ဆိုတဲ့ row ရသင့်တယ်။ `AS` နဲ့ table နာမည်တိုပေးထားလို့ `o.id` နဲ့ `i.order_id` ကို ရှင်းရှင်း ခွဲဖတ်လို့ရတယ်။ `quantity::bigint` က မမြှောက်ခင် ပိုကြီးတဲ့ integer type ကို ပြောင်းပေးပါတယ်။ `A-103` ကို စမ်းရင် `0 rows` ရမယ်။ ဒီ query က line items ရှာနေတာမို့ အဲဒီရလဒ်တစ်ခုတည်းနဲ့ order ရှိမရှိ မဆုံးဖြတ်နိုင်သေးပါဘူး။

## LEFT JOIN နဲ့ item မရှိသေးတဲ့ order ကိုပါ ထားမယ်

List မှာ `A-103` ကို `0 items` အဖြစ် ပြချင်တယ်။ `LEFT JOIN` က ဘယ်ဘက် `orders` rows တွေကို ထိန်းထားပြီး item မကိုက်တဲ့နေရာမှာ ညာဘက် columns တွေကို `NULL` ဖြည့်ပေးတယ်။ `GROUP BY` က order တစ်ခုစီထဲက item rows တွေကို တစ်စုတည်း ရေတွက်နိုင်အောင် စုပါတယ်။

```sql
SELECT o.public_id,
       count(i.sku) AS line_count,
       coalesce(sum(i.quantity), 0) AS item_count,
       coalesce(sum(i.quantity::bigint * i.unit_price_minor), 0) AS total_minor
FROM orders AS o
LEFT JOIN order_items AS i ON i.order_id = o.id
GROUP BY o.id, o.public_id
ORDER BY o.public_id;
```

| Order | line_count | item_count | total_minor |
| --- | ---: | ---: | ---: |
| A-101 | 1 | 2 | 900 |
| A-102 | 1 | 1 | 250 |
| A-103 | 0 | 0 | 0 |

`count(i.sku)` က `NULL` ကို မရေတွက်ပါဘူး။ ဒီနေရာမှာ `count(*)` သုံးရင် `A-103` အတွက် LEFT JOIN က ထိန်းထားတဲ့ row တစ်ခုပါ ရေတွက်သွားတယ်။ `sum` က ပေါင်းစရာ value မရှိရင် `NULL` ပြန်နိုင်လို့ `coalesce(..., 0)` နဲ့ UI အတွက် `0` ပြန်ပေးထားတယ်။ SKU တစ်မျိုးတည်းကို detail နဲ့ စစ်ချင်ရင် `i.sku` filter ကို `ON` ထဲ ထည့်ပြီး မကိုက်တဲ့ orders တွေ ဆက်ထားနိုင်ပါတယ်။ `WHERE i.sku = ...` လို့ query အဆုံးမှာ စစ်ရင် `NULL` ဖြစ်တဲ့ rows တွေပါ ပြုတ်သွားပါတယ်။

## Flutter model ဖတ်နိုင်တဲ့ JSON ထုတ်မယ်

Flutter Basics ရဲ့ order loader က string `id`၊ `title`၊ `status` ပါတဲ့ JSON array ဖတ်ပါတယ်။ SQL ထဲမှာ `public_id` ကို `id` အဖြစ် ပြန်ပေးပြီး အဲဒီ contract ကို ဆက်သုံးနိုင်တယ်။ Database အတွင်းသုံး numeric `id` ကိုတော့ အချိန်တူတဲ့ rows တွေ စီရာမှာ tie-breaker အဖြစ် သုံးထားတယ်။ **Tie-breaker** က ပထမ sort field တူတဲ့အခါ နောက်တစ်ဆင့် အစီအစဉ် ဆုံးဖြတ်တဲ့ value ပါ။

```sql
PREPARE order_feed(bigint) AS
SELECT coalesce(
  jsonb_agg(
    jsonb_build_object('id', o.public_id, 'title', o.title, 'status', o.status)
    ORDER BY o.created_at DESC, o.id DESC
  ), '[]'::jsonb
) AS response
FROM orders AS o
WHERE o.customer_id = $1;

EXECUTE order_feed(1);
EXECUTE order_feed(3);
DEALLOCATE order_feed;
```

Fresh fixture အတိုင်းဆို customer `1` အတွက် `A-102` အရင်၊ `A-101` နောက် ရမယ်။ Customer `3` အတွက် `[]` ရမယ်။ JSON object ထဲ key အစီအစဉ် ကွာနိုင်ပြီး parser က key နာမည်နဲ့ ဖတ်ပါတယ်။ `PREPARE` က `$1` နေရာမှာ `bigint` တန်ဖိုး ထည့်ပေးလို့ရတဲ့ SQL ကို session ထဲ သတ်မှတ်တယ်။ API code မှာလည်း driver ရဲ့ parameter binding ကို သုံးပါ။ Customer ID ကို HTTP client ပေးတဲ့ value ကနေ တိုက်ရိုက် ယုံမယ့်အစား authenticated session နဲ့ ဘယ် account ပိုင်လဲ backend မှာ တိုက်စစ်ပြီးမှ query ထဲပေးပါ။ ဒီ `psql` lab က response shape ကို စမ်းထားတာပါ။ API server ရဲ့ connection ကို နောက်ပိုင်း လက်တွေ့ ချိတ်နိုင်ပါတယ်။

**နားလည်မှုစစ်ဆေးချက်။** `A-103` က LEFT JOIN result မှာ ပါပေမယ့် detail query အတွက် zero rows ဘာကြောင့် ရလဲ။ **အဖြေ။** Detail query က ကိုက်ညီတဲ့ items တွေကို ရှာတယ်။ Summary query က order row ကို ထိန်းထားပြီး ကိုက်ညီတဲ့ item မရှိလည်း counts ကို `0` ထုတ်တယ်။

[Table expressions and joins](https://www.postgresql.org/docs/18/queries-table-expressions.html) · [Aggregate functions](https://www.postgresql.org/docs/18/functions-aggregate.html) · [PREPARE](https://www.postgresql.org/docs/18/sql-prepare.html)
