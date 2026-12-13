---
title: "၃။ JavaScript Event ကနေ Order List ကို Update လုပ်မယ်"
---

`Reload orders` ကို နှိပ်လိုက်ရင် စာရင်းထဲ `A-102` နဲ့ `A-101` ကို ပြချင်ပါတယ်။ အရင်အခန်းမှာ HTML ထဲ `li` တွေ ကိုယ်တိုင် ရေးထားရတယ်။ ဒီအခန်းမှာ array ထဲက data ကို JavaScript က ဖတ်ပြီး `li` တွေ ဆောက်ပေးမယ်။ API မလိုသေးတဲ့ fixture နဲ့ event ကနေ UI ပြောင်းတဲ့ အဆင့်ကို အရင်ခွဲစမ်းနိုင်ပါတယ်။

## `app.js` ချိတ်ပါ

`index.html` ရဲ့ `<head>` ထဲ `styles.css` link အောက်မှာ အောက်က script tag ထည့်ပါ။ `defer` ကြောင့် browser က HTML ဖတ်ပြီး DOM ရမှ script ကို execute လုပ်တယ်။ ဒါကြောင့် script ထဲက `#reload` နဲ့ `#orders` ရှာတဲ့ code က သက်ဆိုင်ရာ elements တွေကို တွေ့နိုင်တယ်။

```html
<script src="app.js" defer></script>
```

Folder တူတူမှာ `app.js` ဖန်တီးပါ။

```javascript
const ordersElement = document.querySelector("#orders");
const statusElement = document.querySelector("#status");
const reloadButton = document.querySelector("#reload");

const sampleOrders = [
  { id: "A-102", title: "Paper filters", status: "Delivered" },
  { id: "A-101", title: "Coffee beans", status: "Shipped" },
];

function orderCard(order) {
  const card = document.createElement("li");
  card.className = "order-card";
  const title = document.createElement("h3");
  title.textContent = order.title;
  const detail = document.createElement("p");
  detail.textContent = `${order.id} · ${order.status}`;
  card.append(title, detail);
  return card;
}

function renderOrders(orders) {
  ordersElement.replaceChildren(...orders.map(orderCard));
  statusElement.textContent = `Orders shown: ${orders.length}`;
}

reloadButton.addEventListener("click", () => renderOrders(sampleOrders));
```

Page refresh ပြီး button နှိပ်ပါ။ `Paper filters` အရင်၊ `Coffee beans` နောက် ပြပြီး status က `Orders shown: 2` ဖြစ်သင့်တယ်။ Button ထပ်နှိပ်လည်း cards လေးခု မဖြစ်ပါဘူး။ `replaceChildren()` က list အဟောင်းကို အစားထိုးပြီး nodes အသစ် ထည့်ထားပါတယ်။

## Event နဲ့ data ကို ဘယ်လို ဖတ်မလဲ

- `querySelector("#orders")` က HTML ထဲ `id="orders"` ပါတဲ့ element ကို ရှာတယ်။ `#` က ID selector ပါ။
- `addEventListener("click", ...)` က click ဖြစ်တဲ့အခါ run မယ့် function တစ်ခု မှတ်ထားတယ်။ Flutter ရဲ့ `onPressed` နဲ့ သဘောတရား တူပါတယ်။
- `orders.map(orderCard)` က order တစ်ခုစီအတွက် `li` တစ်ခု ဖန်တီးတယ်။ `...` က nodes array ကို `replaceChildren` ဆီ arguments အဖြစ် တစ်ခုစီ ဖြန့်ပေးတယ်။
- `textContent` က value ကို text အဖြစ် ပြတယ်။ API က `<` သို့ `>` ပါတဲ့ title ပြန်ပေးလည်း markup အဖြစ် မဖတ်ပါဘူး။

Flutter မှာ state ပြောင်းရင် framework ကို UI ပြန်ဆောက်ဖို့ တောင်းဆိုနိုင်ပါတယ်။ ဒီ lab က vanilla JavaScript ဖြစ်လို့ `renderOrders()` က လက်ရှိ array ကို ဖတ်ပြီး DOM ကို ကိုယ်တိုင် update လုပ်ပါတယ်။ Data နဲ့ DOM nodes ခွဲစဉ်းစားရင် နောက်အခန်းမှာ API response နဲ့ fixture တို့ အစားထိုးတာ လွယ်ပါတယ်။

## မရရင် DevTools ဘာကြည့်မလဲ

Button နှိပ်လည်း မပြောင်းရင် Console ကိုဖွင့်ပါ။ `Cannot read properties of null` ဆို code ရှာနေတဲ့ element ID မှန်လား စစ်ပါ။ `Network` ထဲ `app.js` မတွေ့ရင် script tag ထည့်ပြီးပြီလား စစ်ပါ။ `app.js` က 404 ဆို project folder နဲ့ filename ကို စစ်ပါ။ Button သာ focus ရောက်ပြီး list မပြောင်းဘူးဆို `reloadButton.addEventListener` line ကို save လုပ်ထားလား ပြန်ကြည့်ပါ။

**နားလည်မှုစစ်ဆေးချက်။** Sample array ထဲ row တစ်ခု ပြောင်းပြီး browser မှာ title တန်းမြင်ရမလား။ **အဖြေ။** ဒီ version မှာ page refresh ပြီး `Reload orders` နှိပ်တဲ့အခါ function က updated array ကို DOM ဆီ ပြန်တင်ပါမယ်။ Data value တစ်ခု ပြောင်းတာနဲ့ DOM ကို JavaScript က အလိုအလျောက် sync မလုပ်ပါဘူး။

[Script element and defer](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script) · [DOM events](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) · [textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
