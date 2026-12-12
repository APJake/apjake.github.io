---
title: "၄။ Stock နဲ့ Order ကို Transaction တစ်ခုထဲမှာ ပြောင်းမယ်"
---

Coffee beans တစ်အိတ်ပဲ ကျန်ချိန်မှာ phones နှစ်လုံးက တစ်ပြိုင်နက် order တင်တယ်ဆိုပါစို့။ နှစ်ခုလုံးက stock ကို အရင်ဖတ်ပြီး `1` ရတယ်။ ပြီးမှ သီးသန့် update လုပ်ရင် ကုန်ပစ္စည်းတစ်အိတ်ကို order နှစ်ခု လက်ခံမိနိုင်ပါတယ်။ Stock စစ်တာနဲ့ လျှော့တာကို SQL statement တစ်ခုထဲ ထည့်ပြီး order row နဲ့ item row ပြောင်းတာကို transaction တစ်ခုလုံးအဖြစ် အတည်ပြုပါမယ်။

![Session A က နောက်ဆုံး stock တစ်ခုကို လျှော့ပြီး commit လုပ်တယ်။ Session B က row ကို စောင့်ပြီး stock သုညဖြစ်သွားတာကြောင့် UPDATE 0 ရတယ်။](stock-race.png)

## Order အသစ် တင်တဲ့ လုပ်ဆောင်ချက်

**Transaction** က ဆက်စပ်တဲ့ SQL operations တွေကို တစ်စုတည်း အတည်ပြုဖို့ သုံးတာပါ။ `BEGIN` နဲ့ စပြီး `COMMIT` နဲ့ အတည်ပြုပါတယ်။ Error ဖြစ်ရင် `ROLLBACK` နဲ့ transaction မစခင်က တန်ဖိုးတွေ ပြန်ရပါတယ်။ အောက်က `DO` block က lab ထဲမှာ flow တစ်ခုလုံး run ဖို့ပါ။ Backend service ရေးတဲ့အခါ driver ရဲ့ transaction API နဲ့ bind parameters သုံးပြီး တူတဲ့ logic ရေးနိုင်ပါတယ်။

အခန်း ၁–၃ ပြီးတဲ့ `order_tracker_lab` ကို `psql` နဲ့ ချိတ်ပြီး block ကို run ပါ။ Chapter 3 ရဲ့ `ROLLBACK` ပြီးထားကြောင်း စစ်ပါ။

```sql
BEGIN;

DO $$
DECLARE
  price_at_purchase integer;
  new_order_id bigint;
BEGIN
  UPDATE products
  SET stock = stock - 1
  WHERE sku = 'COFFEE' AND stock >= 1
  RETURNING price_minor INTO price_at_purchase;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Coffee beans is out of stock';
  END IF;

  INSERT INTO orders (public_id, customer_id, title, status)
  SELECT 'A-201', id, 'Coffee beans', 'Pending'
  FROM customers WHERE email = 'mina@example.test'
  RETURNING id INTO new_order_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Customer is missing';
  END IF;

  INSERT INTO order_items (order_id, sku, quantity, unit_price_minor)
  VALUES (new_order_id, 'COFFEE', 1, price_at_purchase);
END;
$$;

COMMIT;

SELECT stock FROM products WHERE sku = 'COFFEE';
SELECT o.public_id, o.status, i.quantity, i.unit_price_minor
FROM orders AS o JOIN order_items AS i ON i.order_id = o.id
WHERE o.public_id = 'A-201';
```

အောင်မြင်ရင် `stock = 4` နဲ့ `A-201 | Pending | 1 | 450` ရမယ်။ `RETURNING` က update ဖြစ်တဲ့ row ထဲက price ကို ပြန်ပေးပါတယ်။ Insert မှာ duplicate `public_id` လို error ဖြစ်ရင် transaction အောင်မြင်တော့မှာ မဟုတ်ပါဘူး။ `psql` ထဲ error ပြီး prompt မှာ `!` တွေ့ရင် `ROLLBACK;` ရိုက်ပြီးမှ ဆက်စမ်းပါ။ Service ထဲမှာ stock 0၊ request replay နဲ့ database မရနိုင်တာကို response အမျိုးအစား ခွဲနိုင်ပါတယ်။ Request ပြန်ဝင်ရင် unique public ID က row ထပ်ဝင်တာ တားပေးတယ်။ Client ကို အရင် result ပြန်ပေးချင်ရင် အဲဒီ request ကို မူလ order နဲ့ တူကြောင်း server က စစ်ဖို့ လိုပါသေးတယ်။

## psql sessions နှစ်ခုနဲ့ နောက်ဆုံးတစ်အိတ်ကို စမ်းမယ်

Terminal နှစ်ခုမှာ `psql -X -d order_tracker_lab` နဲ့ database တစ်ခုတည်း ချိတ်ပါ။ ဒီ lab ကို ပထမဆုံး စမ်းရင် **Session A** မှာ fixture တစ်ခု ဖန်တီးပါ။ စမ်းပြီးသားဆို `LAST-BAG` ကို အခြား orders မှာ မသုံးထားတဲ့ disposable fixture ဖြစ်ကြောင်း စစ်ပြီး lab database ထဲမှာပဲ stock ကို `1` ပြန်ထားပါ။

```sql
INSERT INTO products (sku, title, price_minor, stock)
VALUES ('LAST-BAG', 'Last coffee bag', 450, 1);
```

**Session A** မှာ အောက်က block run ပြီး ခဏထားပါ။ Commit မလုပ်သေးပါနဲ့။

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;
UPDATE products SET stock = stock - 1
WHERE sku = 'LAST-BAG' AND stock >= 1
RETURNING stock;
```

**Session B** မှာ အောက်က block run ပါ။ Terminal မှာ query result ချက်ချင်း ပေါ်မလာပါဘူး။ ပထမ session က row lock ကို ကိုင်ထားလို့ ဒုတိယ session က စောင့်နေတာပါ။

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;
UPDATE products SET stock = stock - 1
WHERE sku = 'LAST-BAG' AND stock >= 1
RETURNING stock;
```

**Session A** ဆီ ပြန်သွားပြီး `COMMIT;` ရိုက်ပါ။ Session B မှာ `UPDATE 0` ပေါ်လာရမယ်။ **Read Committed** isolation မှာ update က စောင့်ခဲ့ရတဲ့ row ရဲ့ နောက်ဆုံး committed version ကို ပြန်စစ်တယ်။ Stock `0` ဖြစ်သွားတော့ `stock >= 1` မကိုက်တော့ပါဘူး။ **Session B** မှာ `ROLLBACK;` လုပ်ပြီး `SELECT stock FROM products WHERE sku = 'LAST-BAG';` နဲ့ `0` စစ်ပါ။

**နားလည်မှုစစ်ဆေးချက်။** Session A က `COMMIT` လုပ်မယ့်အစား `ROLLBACK` လုပ်ရင် Session B မှာ ဘာဖြစ်မလဲ။ **အဖြေ။** A ရဲ့ stock update ပျောက်ပြီး B က `stock = 1` ကို တွေ့နိုင်တယ်။ B က လျှော့တဲ့ operation ကို အတည်ပြုချင်ရင် B ဘက်က `COMMIT` သီးသန့် လုပ်ရမယ်။

[Transactions](https://www.postgresql.org/docs/18/tutorial-transactions.html) · [Read Committed isolation](https://www.postgresql.org/docs/18/transaction-iso.html) · [UPDATE and RETURNING](https://www.postgresql.org/docs/18/sql-update.html)
