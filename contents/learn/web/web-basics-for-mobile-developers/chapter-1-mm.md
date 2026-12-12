---
title: "၁။ HTML နဲ့ Order Tracker Page တည်ဆောက်မယ်"
---

Mobile app ထဲမှာ `A-101 · Coffee beans · Shipped` လို့ မြင်ရတဲ့ order ကို browser မှာလည်း ဖတ်လို့ရစေချင်တယ်ဆိုပါစို့။ ပထမဆုံး page မှာ heading တစ်ခု၊ action button တစ်ခု နဲ့ order list တစ်ခု ပါမယ်။ နောက်အခန်းတွေမှာ screen အကျယ်လိုက် layout ပြောင်းမယ်။ နောက်ဆုံးမှာ sample API က data ကို ယူပြီး loading၊ အမှားနဲ့ empty result တို့ကို ပြပါမယ်။

| အခန်း | ရလဒ် |
| --- | --- |
| ၁ | Semantic HTML နဲ့ page ဖွင့်နိုင်မယ် |
| ၂ | CSS နဲ့ phone/desktop အကျယ်နှစ်မျိုး စမ်းမယ် |
| ၃ | JavaScript event နဲ့ DOM ကို update လုပ်မယ် |
| ၄ | Local HTTP API က JSON ဖတ်ပြီး loading၊ success၊ error ခွဲမယ် |
| ၅ | Filter ထည့်ပြီး responsive layout နဲ့ API flow စစ်မယ် |

## Folder ဖန်တီးပါ

Text editor၊ modern browser နဲ့ terminal လိုပါတယ်။ အခန်း ၁–၃ မှာ static files ကို local server နဲ့ ပေးဖို့ Python 3 သုံးမယ်။ အခန်း ၄ မှာ API ပါတဲ့ server အတွက် Node.js 22 သို့ နောက်ပိုင်း version လိုပါတယ်။ ပထမအခန်းမှာ Python နဲ့ browser ရှိရင် စလို့ရပါပြီ။

```bash
python3 --version
mkdir order-tracker-web
cd order-tracker-web
```

`order-tracker-web/` ထဲ `index.html` နာမည်နဲ့ သိမ်းပါ။ Browser က ဒီ document ကို ဖတ်ပြီး headings၊ paragraphs၊ lists နဲ့ buttons အဖြစ် တည်ဆောက်ပါတယ်။

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Order Tracker</title>
  </head>
  <body>
    <header class="page-header">
      <h1>Order Tracker</h1>
      <p>Check the latest status of your orders.</p>
    </header>
    <main>
      <section aria-labelledby="orders-title">
        <h2 id="orders-title">Recent orders</h2>
        <div class="controls">
          <button id="reload" type="button">Reload orders</button>
        </div>
        <p id="status" role="status">Showing a sample order.</p>
        <ul id="orders" class="order-grid">
          <li class="order-card">
            <h3>Coffee beans</h3>
            <p>A-101 · Shipped</p>
          </li>
        </ul>
      </section>
    </main>
  </body>
</html>
```

## Browser မှာ ဖွင့်ပါ

`index.html` ရှိတဲ့ project root မှာ အောက်က command ကို run ပါ။ Terminal window ကို ဖွင့်ထားပြီး browser မှာ `http://127.0.0.1:8000/` သွားပါ။ `127.0.0.1` က သင့် computer ကိုယ်တိုင်ပါ။ `8000` က local server ရဲ့ port ပါ။ `Order Tracker` heading၊ `Reload orders` button နဲ့ sample order တစ်ခု မြင်ရမယ်။ Button ကို နှိပ်တဲ့ behavior ကို အခန်း ၃ မှာ ရေးပါမယ်။

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

`Address already in use` ဆို `8001` လို port အလွတ်ကို command နဲ့ browser URL နှစ်ခုလုံးမှာ ပြောင်းသုံးပါ။ Directory listing သို့ `404` ပေါ်ရင် terminal ရဲ့ working directory ထဲ `index.html` ရှိလား စစ်ပါ။ `Ctrl+C` နဲ့ server ကို ရပ်နိုင်တယ်။ Windows မှာ `python3` မတွေ့ရင် Python installation ပေါ်မူတည်ပြီး `py -3` သို့ `python` သုံးနိုင်ပါတယ်။

## HTML က ဘာကို ပြောပေးသလဲ

**Element** က `<h1>Order Tracker</h1>` လို page အစိတ်အပိုင်းပါ။ **Attribute** က `id="orders"` လို element အတွက် ထပ်ပေးတဲ့ configuration ပါ။ `main` က page ရဲ့ အဓိက content ကို သတ်မှတ်တယ်။ `h1` → `h2` → `h3` က ခေါင်းစဉ် အဆင့်တွေပါ။ `ul` နဲ့ `li` ကြောင့် order cards တွေက list တစ်ခုရဲ့ items ဖြစ်ကြောင်း browser ကို ပြောပေးတယ်။ ဒီလို အဓိပ္ပါယ်ပါတဲ့ markup ကို **semantic HTML** လို့ ခေါ်ပါတယ်။

Flutter မှာ `Column` ထဲ children ထည့်သလို HTML မှာ element တစ်ခုထဲ နောက် elements တွေ ထည့်နိုင်တယ်။ Browser က nested elements တွေကို အဆင့်လိုက် သိမ်းထားတဲ့ tree ကို **DOM** (Document Object Model) လို့ခေါ်ပါတယ်။ အခန်း ၃ မှာ `id="orders"` နဲ့ list ကို DOM ထဲက ရှာပြီး update လုပ်ပါမယ်။ `class="order-grid"` ကတော့ CSS တပ်ဖို့ အခန်း ၂ မှာ အသုံးဝင်တယ်။ `id` တစ်ခုကို document ထဲမှာ တစ်နေရာပဲ ထားပါ။ `class` တူတာကို cards အများကြီးမှာ သုံးလို့ရပါတယ်။

`<button>` က mouse အပြင် keyboard ဖြင့်ပါ focus လုပ်ပြီး ဖွင့်လို့ရပါတယ်။ Browser မှာ `Tab` နှိပ်ပြီး button ဆီ focus ရောက်တာ စမ်းပါ။ `role="status"` က အဲဒီ paragraph စာသား အပြောင်းအလဲကို screen reader သိနိုင်စေတယ်။ `lang="en"` က ဒီ lab page ရဲ့ UI စာသား English ဖြစ်လို့ သတ်မှတ်ထားတာပါ။

**နားလည်မှုစစ်ဆေးချက်။** Order နှစ်ခု ထပ်ထည့်ရင် `<h1>` ထပ်ထည့်ရမလား။ **အဖြေ။** `ul` ထဲ `li` နှစ်ခု ထပ်ထည့်ပါ။ Page heading က `Order Tracker` အဖြစ် တစ်ခုပဲ ရှိပြီး order title တွေကို `h3` သုံးထားပါတယ်။

[MDN HTML structuring content](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content) · [Status role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role) · [Python http.server](https://docs.python.org/3/library/http.server.html)
