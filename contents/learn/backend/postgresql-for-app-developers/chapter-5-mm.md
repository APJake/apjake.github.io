---
title: "၅။ Migration နဲ့ App Version အဟောင်း၊ အသစ်ကို တွဲသုံးမယ်"
---

Order ကို mobile app ကနေ တင်လား၊ web ကနေ တင်လား backend မှာ မှတ်ထားချင်တယ်ဆိုပါစို့။ App Store ပေါ်က app အဟောင်းတွေ ချက်ချင်း မပျောက်သလို deploy လုပ်နေတုန်း server version အဟောင်းနဲ့ အသစ် ခဏတွဲနေနိုင်ပါတယ်။ အဟောင်းက order ထည့်လို့ရနေချိန် အသစ်က `source` field သုံးနိုင်အောင် database ကို အဆင့်လိုက် ပြောင်းပါမယ်။

**Migration** က schema သို့မဟုတ် data format ကို version တစ်ခုကနေ နောက်တစ်ခု ပြောင်းတဲ့ သိမ်းထားနိုင်သော script ပါ။ အောက်က lab မှာ SQL scripts သုံးဖိုင်ကို ကိုယ့် scratch folder မှာ သိမ်းပြီး terminal ကနေ run ပါမယ်။ Existing app database အစား အခန်း ၁–၄ ရဲ့ `order_tracker_lab` ကိုပဲ သုံးပါ။

## 001_expand.sql — column ထည့်ပြီး writers အဟောင်းကို ထောက်ပံ့မယ်

`001_expand.sql` ဖိုင်ထဲ အောက်က statement တွေ ထည့်ပါ။ Existing row ကို `NULL` ထားနိုင်သေးလို့ column ထည့်ပြီးမှ default သတ်မှတ်ထားတယ်။ နောက်က insert တစ်ခုမှာ `source` မပေးရင် `legacy` ဝင်မယ်။ `CHECK` က `mobile`၊ `web`၊ `legacy` values ကို သတ်မှတ်တယ်။ `NULL` အတွက် နောက်အဆင့်မှာ သီးသန့် constraint ထည့်ပါမယ်။

```sql
SET LOCAL lock_timeout = '3s';

ALTER TABLE orders ADD COLUMN source text;
ALTER TABLE orders ALTER COLUMN source SET DEFAULT 'legacy';
ALTER TABLE orders ADD CONSTRAINT orders_source_values
  CHECK (source IN ('legacy', 'mobile', 'web')) NOT VALID;
```

Terminal မှာ script သိမ်းထားတဲ့ folder ကနေ run ပါ။ `-1` က file တစ်ခုလုံး transaction တစ်ခုထဲ run စေတယ်။ `ON_ERROR_STOP` သုံးထားလို့ statement ပျက်ရင် တစ်ဖိုင်လုံး rollback လုပ်နိုင်ပါတယ်။ `SET LOCAL` က အဲဒီ transaction အတွင်းမှာပဲ lock စောင့်ချိန်ကို ကန့်သတ်ပေးတယ်။

```bash
psql -X -v ON_ERROR_STOP=1 -1 -d order_tracker_lab -f 001_expand.sql
```

`NOT VALID` က constraint ထည့်ချိန်မှာ ရှိပြီးသား rows တွေကို စစ်ဖို့ ခဏရွှေ့ထားတာပါ။ New inserts နဲ့ updates မှာတော့ rule သက်ရောက်ပါတယ်။ Existing order `A-101` ကို `SELECT source FROM orders WHERE public_id = 'A-101';` နဲ့ ဖတ်ရင် ဒီအဆင့်မှာ `NULL` ပါ။ `SELECT` မှာ column နာမည်ကို တိတိကျကျ သုံးထားတဲ့ app အဟောင်းရဲ့ JSON shape က ဒီ field ထည့်ရုံနဲ့ မပြောင်းပါဘူး။

## 002_backfill.sql — သိထားတဲ့ value နဲ့ records အဟောင်း ဖြည့်မယ်

**Backfill** က ရှိပြီးသား records ထဲ field အသစ်အတွက် သတ်မှတ်ထားတဲ့ value ပြန်ဖြည့်တာပါ။ အရင်က order ကို ဘယ် channel ကလာလဲ မမှတ်ထားလို့ `legacy` ဆိုတဲ့ value သုံးပါတယ်။ Test database သေးလို့ အောက်က update တစ်ကြိမ်နဲ့ ပြီးမယ်။

```sql
UPDATE orders SET source = 'legacy' WHERE source IS NULL;
```

```bash
psql -X -v ON_ERROR_STOP=1 -1 -d order_tracker_lab -f 002_backfill.sql
```

`SELECT count(*) FROM orders WHERE source IS NULL;` က `0` ရရမယ်။ Data အများကြီးရှိတဲ့ database မှာ primary key အလိုက် batch ခွဲပြီး transactions တိုတိုနဲ့ run ပါ။ လက်ရှိ app က ရေးထားပြီးသား `mobile` သို့မဟုတ် `web` ကို မဖုံးမိအောင် batch update မှာ `source IS NULL` condition ထည့်ထားနိုင်ပါတယ်။ တစ်ကြိမ်ပြီးတိုင်း rows ကျန်သေးလား စစ်ပြီး ဆက်လုပ်ပါ။

## 003_enforce.sql — records အားလုံးကို စစ်ပြီး rule အပြည့် သတ်မှတ်မယ်

Backfill အပြီး `orders_source_values` ကို existing data အတွက် validate လုပ်ပါ။ `NOT NULL` ထည့်ပြီးရင် `source = NULL` လို့ သီးသန့် ထည့်လို့မရတော့ပါဘူး။ App အဟောင်းက column ကို ဘာမှ မထည့်ဘဲ insert လုပ်ရင် default `legacy` ဆက်ရမယ်။

```sql
SET LOCAL lock_timeout = '3s';

ALTER TABLE orders VALIDATE CONSTRAINT orders_source_values;
ALTER TABLE orders ALTER COLUMN source SET NOT NULL;
```

```bash
psql -X -v ON_ERROR_STOP=1 -1 -d order_tracker_lab -f 003_enforce.sql
```

Rollback plan မှာ app အဟောင်း ပြန်သုံးနိုင်သေးကြောင်း စစ်ပါ။ အန္တရာယ်မရှိတဲ့ additive column ကို ခဏထားရင် app deploy ပြန်လှည့်တဲ့အခါ data အသစ် မပျောက်ဘူး။ Column ဖယ်ဖို့ လိုလာရင် field ကို သုံးနေတဲ့ readers/writers ရှိမရှိ အရင်စစ်ပြီး နောက် migration သီးသန့် လုပ်ပါ။ Validation နဲ့ `ALTER TABLE` က production workload ကို သက်ရောက်နိုင်တယ်။ Staging မှာ lock waiting၊ long transactions၊ table size နဲ့ rollback plan ကို စစ်ပါ။

## နောက်ဆုံး လက်တွေ့စမ်းသပ်မှု

Local lab database မှာ old writer နဲ့ new writer ကို SQL နဲ့ သရုပ်ပြပါ။ အောက်က block က test rows နှစ်ခု ထည့်ပြီး result မြင်ရတယ်။ `ROLLBACK` ပြီးရင် ထည့်ထားတဲ့ rows ပြန်ပျောက်ပါမယ်။ Identity sequence က တန်ဖိုးတချို့ကို သုံးပြီးသားအဖြစ် မှတ်ထားနိုင်လို့ IDs တွေကြား နံပါတ်ကျော်သွားတာ ပုံမှန်ပါ။

```sql
BEGIN;

INSERT INTO orders (public_id, customer_id, title, status)
SELECT 'CHECK-OLD', id, 'From old writer', 'Pending'
FROM customers WHERE email = 'mina@example.test';

INSERT INTO orders (public_id, customer_id, title, status, source)
SELECT 'CHECK-NEW', id, 'From new writer', 'Pending', 'mobile'
FROM customers WHERE email = 'mina@example.test';

SELECT public_id, source FROM orders
WHERE public_id IN ('CHECK-OLD', 'CHECK-NEW')
ORDER BY public_id;

ROLLBACK;
```

- [ ] `CHECK-OLD` က `legacy`၊ `CHECK-NEW` က `mobile` ဖြစ်တယ်။
- [ ] `SELECT count(*) FROM orders WHERE source IS NULL;` က `0` ဖြစ်တယ်။
- [ ] Chapter 2 ရဲ့ `order_feed` JSON shape က `id`၊ `title`၊ `status` နဲ့ ဆက်ဖတ်လို့ရတယ်။
- [ ] Chapter 3 ရဲ့ index အစမ်းကို ပြန်လုပ်တဲ့အခါ plan က `LIMIT 20` အတွက် ဘာကွာလဲ ရှင်းပြနိုင်တယ်။
- [ ] Chapter 4 မှာ stock နောက်ဆုံးတစ်ခုကို session နှစ်ခု ခွဲလျှော့ရင် transaction တစ်ခုတည်း အောင်နိုင်ကြောင်း ရှင်းပြနိုင်တယ်။

**နားလည်မှုစစ်ဆေးချက်။** Old writer ကို ဆက်ထောက်ပံ့ချင်ရင် `source` default ကို ဘယ်အချိန်မှ ဖယ်သင့်လဲ။ **အဖြေ။** Writers အားလုံးက `source` ကို သေချာပေးနေပြီး app ကို version အဟောင်းဆီ ချက်ချင်းပြန်လှည့်ဖို့ မလိုတော့ကြောင်း စစ်ပြီးမှ migration သီးသန့်နဲ့ ဖယ်နိုင်ပါတယ်။

[Modifying tables](https://www.postgresql.org/docs/18/ddl-alter.html) · [ALTER TABLE and validation](https://www.postgresql.org/docs/18/sql-altertable.html) · [psql transaction options](https://www.postgresql.org/docs/18/app-psql.html)
