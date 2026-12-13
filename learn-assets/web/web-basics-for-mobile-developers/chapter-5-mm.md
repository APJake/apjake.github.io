---
title: "၅။ Status Filter ထည့်ပြီး Browser မှာ Project စစ်မယ်"
---

Customer က order တော်တော်များများထဲက ပို့ပြီးသား order တွေပဲ ဖတ်ချင်တယ်ဆိုပါစို့။ `Delivered` ကို ရွေးရင် `A-102` ပဲ ကျန်မယ်။ `All` ပြန်ရွေးရင် `A-101` ပြန်ပေါ်မယ်။ API response တစ်ခါရပြီးမှ browser မှာပဲ filter လုပ်ပါမယ်။ User က filter ရွေးတာနဲ့ data အသစ် fetch လုပ်မယ့် `Reload orders` တို့က behavior သီးသန့်ပါ။

## Label ပါတဲ့ filter ထည့်ပါ

`index.html` ထဲ `.controls` ဖြင့် သတ်မှတ်ထားတဲ့ `div` အတွင်း `Reload orders` button အောက်မှာ အောက်က label နဲ့ select ကို ထည့်ပါ။ `<label for="status-filter">` က `id="status-filter"` ရှိတဲ့ control ဆီ ချိတ်ပေးတယ်။ Screen reader သုံးသူက control ရဲ့ အမည်ကို သိနိုင်ပြီး `Tab` နဲ့ ရောက်လို့ရပါတယ်။

```html
<label for="status-filter">Order status</label>
<select id="status-filter">
  <option value="all">All</option>
  <option value="Delivered">Delivered</option>
  <option value="Shipped">Shipped</option>
  <option value="Pending">Pending</option>
</select>
```

`app.js` ရဲ့ `reloadButton` declaration အောက်မှာ ဒီ line ထည့်ပါ။

```javascript
const statusFilter = document.querySelector("#status-filter");
```

ပြီးရင် အခန်း ၄ က `render()` function ကို အောက်က version နဲ့ အစားထိုးပါ။ ရွေးထားတဲ့ value အလိုက် `visibleOrders` တွက်တယ်။ Server က ရခဲ့တဲ့ `state.orders` ကို ဆက်သိမ်းထားလို့ filter ပြန်ဖြုတ်ရင် list အပြည့် ရတယ်။

```javascript
function render() {
  reloadButton.disabled = state.phase === "loading";
  const selected = statusFilter.value;
  const visibleOrders = selected === "all"
    ? state.orders
    : state.orders.filter((order) => order.status === selected);
  ordersElement.replaceChildren(...visibleOrders.map(orderCard));

  if (state.phase === "loading") {
    statusElement.textContent = "Loading orders…";
  } else if (state.phase === "error") {
    statusElement.textContent = "Could not load orders. Try Reload orders.";
  } else if (state.orders.length === 0) {
    statusElement.textContent = "No orders yet.";
  } else if (visibleOrders.length === 0) {
    statusElement.textContent = "No orders match this filter.";
  } else {
    statusElement.textContent = `Orders shown: ${visibleOrders.length}`;
  }
}
```

ဖိုင်အဆုံးမှာ `loadOrders();` မခေါ်ခင် ဒီ line ထည့်ပါ။ `change` event မှာ network မခေါ်ဘဲ display ကိုပဲ ပြန်စီသင့်ပါတယ်။

```javascript
statusFilter.addEventListener("change", render);
```

## Browser check ကို အဆင့်လိုက် လုပ်ပါ

`node server.mjs` ဖွင့်ပြီး `http://127.0.0.1:8000/` မှာ normal lab ကို သုံးပါ။ Browser DevTools `Network` panel ကို ဖွင့်ထားပြီး အောက်က states တစ်ခုစီ စမ်းပါ။ `Reload orders` က `/orders` request ထပ်ပို့ရမယ်။ Filter ကို `Delivered` ပြောင်းရင် request ထပ်မထွက်ဘဲ `A-102` ပဲ မြင်ရမယ်။

| စမ်းရမယ့်အခြေအနေ | မျှော်လင့်ထားတဲ့ရလဒ် |
| --- | --- |
| `All` | `A-102` နဲ့ `A-101` ပါပြီး `Orders shown: 2` ပြ |
| `Delivered` | Card တစ်ခုပဲ ကျန်ပြီး `Orders shown: 1` ပြ |
| `Pending` | `No orders match this filter.` ပြ |
| `/?demo=empty` | `No orders yet.` ပြ |
| `/?demo=error` | Error message ပေါ်ပြီး `Reload orders` ပြန်နှိပ်နိုင် |
| `360px` နဲ့ `1024px` viewport | Page ကို ဘေးတိုက် scroll လုပ်စရာမလိုဘဲ cards က screen ပေါ် ဆံ့ |

`Pending` ရွေးတာနဲ့ `No orders yet.` ပေါ်နေတယ်ဆိုရင် server list length နဲ့ filtered list length ကို ခွဲစစ်ထားလား ကြည့်ပါ။ `No orders match this filter.` ဆိုတာ user ရဲ့ filter ကြောင့် အလွတ်ပြတာဖြစ်လို့ `All` ပြန်ရွေးတဲ့ action က အကျိုးရှိနိုင်ပါတယ်။ API က `[]` ပေးတာကတော့ မူလ data မရှိတာပါ။

## နောက်ဆုံး လက်တွေ့ project

Endpoint ကို ခေါ်တဲ့ page URL၊ JSON response နဲ့ UI state တစ်ခုစီကို တစ်ခါထပ် စစ်ပါ။ DevTools မှာ browser width `360px` ထားပြီး keyboard ဖြင့် `Reload orders` နဲ့ `Order status` ကို focus လုပ်ပါ။ Focus outline ပေါ်သင့်တယ်။ `Arrow` keys နဲ့ select value ပြောင်းပြီး status message တုံ့ပြန်တာ စစ်ပါ။ Wide viewport ပြန်ပြောင်းကာ နောက်ဆုံး order list လက်ရှိ filter မှန်နေသေးတာ စစ်ပါ။

- [ ] `index.html`၊ `styles.css`၊ `app.js` နဲ့ `server.mjs` ကို project root တစ်ခုတည်းမှာ ထားပြီး page ဖွင့်နိုင်တယ်။
- [ ] API `200`၊ `[]` နဲ့ `503` ကို UI မှာ ခွဲပြနိုင်တယ်။
- [ ] Status filter က API request မပို့ဘဲ list ကို update လုပ်တယ်။
- [ ] Status စာသား၊ labels နဲ့ keyboard focus ကို အသုံးပြုလို့ရတယ်။
- [ ] Browser `Network` ထဲ `/orders` request နဲ့ page အကျယ် ပြောင်းလဲမှုကို စစ်နိုင်တယ်။

**နားလည်မှုစစ်ဆေးချက်။** Filter ကို `Pending` ထားပြီး Reload နှိပ်ရင် dataset မှာ pending order မပါတဲ့အခါ ဘာပြန်ပေါ်မလဲ။ **အဖြေ။** Request စချိန် Loading ပြပြီး data ပြန်ရချိန် `No orders match this filter.` ပြန်ပေါ်မယ်။ `select` ရဲ့ value ကို DOM ထဲမှာ ဆက်ထားပြီး ပြန်ရတဲ့ orders ကို အဲဒီ value နဲ့ ထပ်စစ်လို့ပါ။

[HTML select](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select) · [Array.filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) · [Chrome DevTools Network](https://developer.chrome.com/docs/devtools/network)
