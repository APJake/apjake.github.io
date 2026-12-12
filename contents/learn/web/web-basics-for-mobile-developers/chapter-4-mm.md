---
title: "၄။ Fetch နဲ့ Local API က Orders တွေ ဖတ်မယ်"
---

UI မှာ orders loading ပြနေတုန်း local server က JSON ပြန်လာမယ်။ Request အောင်ရင် cards ပေါ်မယ်။ Order မရှိရင် empty message ပေါ်မယ်။ Server အမှားအတွက် `Reload orders` ပြန်သုံးနိုင်တဲ့ message ပြမယ်။ အခန်း ၃ က fixture array ကို `fetch()` call နဲ့ အစားထိုးပြီး JavaScript က request အခြေအနေကို state အဖြစ် ထိန်းပါမယ်။

![Browser က GET orders ပို့ပြီး loading ပြတယ်။ HTTP response နဲ့ JSON စစ်ပြီး success၊ empty သို့ error UI ဆီ ခွဲသွားတယ်။](fetch-states.png)

## `server.mjs` နဲ့ local fixture API တည်ဆောက်ပါ

Node.js version ကို `node --version` နဲ့ စစ်ပါ။ Python server ဖွင့်ထားရင် `Ctrl+C` နဲ့ ရပ်ပါ။ Project root မှာ `server.mjs` ဖန်တီးပါ။ ဒီ file က page၊ CSS၊ JavaScript နဲ့ `/orders` response အားလုံးကို host နဲ့ port တူတူကနေ ပေးပါမယ်။ Request URL path ကို ဆုံးဖြတ်ပြီး သတ်မှတ်ထားတဲ့ files သုံးခုသာ ပြန်ပေးတယ်။

```javascript
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const address = "http://127.0.0.1:8000";
const staticFiles = new Map([
  ["/", ["index.html", "text/html"]],
  ["/styles.css", ["styles.css", "text/css"]],
  ["/app.js", ["app.js", "text/javascript"]],
]);
const orders = [
  { id: "A-102", title: "Paper filters", status: "Delivered" },
  { id: "A-101", title: "Coffee beans", status: "Shipped" },
];

function send(response, status, type, payload) {
  response.writeHead(status, {
    "Content-Type": `${type}; charset=utf-8`,
    "Cache-Control": "no-store",
  });
  response.end(payload);
}

const server = createServer(async (request, response) => {
  try {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      send(response, 405, "text/plain", "Method not allowed");
      return;
    }
    const url = new URL(request.url, address);
    if (url.pathname === "/orders") {
      const mode = url.searchParams.get("demo");
      await new Promise((resolve) => setTimeout(resolve, 350));
      if (mode === "error") {
        send(response, 503, "application/json", JSON.stringify({ error: "Demo unavailable" }));
      } else {
        send(response, 200, "application/json", JSON.stringify(mode === "empty" ? [] : orders));
      }
      return;
    }

    const asset = staticFiles.get(url.pathname);
    if (!asset) {
      send(response, 404, "text/plain", "Not found");
      return;
    }
    const [name, type] = asset;
    const content = await readFile(new URL(name, import.meta.url));
    send(response, 200, type, content);
  } catch (error) {
    console.error(error.message);
    send(response, 500, "text/plain", "Unable to serve this request");
  }
});

server.listen(8000, "127.0.0.1", () => console.log(`Order Tracker at ${address}`));
```

350ms စောင့်ထားတာက loading UI ကြည့်ရလွယ်ဖို့ demo delay ပါ။ Terminal မှာ `node server.mjs` run ပြီး အခြား terminal မှာ `curl` နဲ့ API ကို သီးသန့် စစ်ပါ။ `EADDRINUSE` ဆို အရင် server ရပ်မထားသေးလား ကြည့်ပါ။ Port ပြောင်းဖို့ လိုရင် `address` နဲ့ `server.listen` မှာ နှစ်နေရာလုံး တူတူ ပြောင်းပြီး browser URL နဲ့ curl port ကိုပါ ပြောင်းပါ။

```bash
node server.mjs
```

```bash
curl -i http://127.0.0.1:8000/orders
curl -i 'http://127.0.0.1:8000/orders?demo=error'
```

ပထမ request က HTTP `200` နဲ့ order objects နှစ်ခု ပါတဲ့ JSON array ပြန်သင့်တယ်။ ဒုတိယက `503` ပြန်သင့်တယ်။ **JSON** က client နဲ့ server ကြား structured data ပို့ဖို့ string format ပါ။ `response.json()` က JSON body ကို JavaScript object သို့ array ပြောင်းပေးပါတယ်။

## `app.js` ကို API သုံးတဲ့ version နဲ့ အစားထိုးပါ

```javascript
const ordersElement = document.querySelector("#orders");
const statusElement = document.querySelector("#status");
const reloadButton = document.querySelector("#reload");
const state = { phase: "idle", orders: [] };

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

function render() {
  reloadButton.disabled = state.phase === "loading";
  ordersElement.replaceChildren(...state.orders.map(orderCard));

  if (state.phase === "loading") {
    statusElement.textContent = "Loading orders…";
  } else if (state.phase === "error") {
    statusElement.textContent = "Could not load orders. Try Reload orders.";
  } else if (state.orders.length === 0) {
    statusElement.textContent = "No orders yet.";
  } else {
    statusElement.textContent = `Orders shown: ${state.orders.length}`;
  }
}

function endpoint() {
  const demo = new URLSearchParams(location.search).get("demo");
  if (demo === "empty" || demo === "error") {
    return `/orders?demo=${demo}`;
  }
  return "/orders";
}

function isOrder(item) {
  return item !== null && typeof item === "object" &&
    ["id", "title", "status"].every((key) => typeof item[key] === "string");
}

async function loadOrders() {
  if (state.phase === "loading") return;
  state.phase = "loading";
  state.orders = [];
  render();

  try {
    const response = await fetch(endpoint());
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload) || !payload.every(isOrder)) {
      throw new Error("Unexpected order payload");
    }
    state.orders = payload;
    state.phase = "ready";
  } catch (error) {
    state.phase = "error";
    console.error("Order request failed:", error);
  } finally {
    render();
  }
}

reloadButton.addEventListener("click", loadOrders);
loadOrders();
```

`await fetch()` က HTTP `503` ပြန်လာရင်လည်း `Response` ရနိုင်ပါတယ်။ `response.ok` နဲ့ success status စစ်ပြီးမှ body ကို ဖတ်ပါ။ Network error၊ အဆင်မပြေတဲ့ HTTP status၊ မမှန်တဲ့ JSON structure သုံးမျိုးလုံး `catch` ဆီ ရောက်မယ်။ Loading မှာ button ကို disable လုပ်ထားတာကြောင့် request တစ်ခုဆဲမှာ ထပ်နှိပ်ပြီး state ထပ်ပြောင်းတာ လျော့ပါတယ်။ `finally` က အောင်မြင်သည်ဖြစ်စေ၊ အမှားဖြစ်သည်ဖြစ်စေ UI ပြန်ဆောက်ပေးပါတယ်။

Browser မှာ `/`၊ `/?demo=empty` နဲ့ `/?demo=error` တစ်ခုစီ ဖွင့်ပါ။ `demo=error` mode က server ကို အမှားပြန်ခိုင်းတာကြောင့် အဲဒီ URL မှာ reload ထပ်လုပ်လည်း အမှား ဆက်ဖြစ်မယ်။ `/` ဆီ ပြန်သွားရင် normal fixture ကို ပြန်ရပါတယ်။

**Origin** က URL ရဲ့ scheme၊ host နဲ့ port ပေါင်းထားတာပါ။ Page နဲ့ `/orders` က `http://127.0.0.1:8000` တူလို့ ဒီ demo က same-origin ဖြစ်ပါတယ်။ တခြား port က API နဲ့ ချိတ်ရင် browser မှာ cross-origin ဖြစ်ပြီး server policy နဲ့ ကိုက်ဖို့ လိုနိုင်ပါတယ်။ ဒီ lab ကို `file://` သို့ Python server ကနေ ဆက်မဖွင့်ဘဲ `node server.mjs` ရဲ့ URL ကို သုံးပါ။

**နားလည်မှုစစ်ဆေးချက်။** `200` နဲ့ `[]` ရတာကို error ပြသင့်လား။ **အဖြေ။** API က မှန်မှန်ကန်ကန် အလွတ် list ပြန်ပေးတာပါ။ `No orders yet.` ကို ပြပါ။ `503` ဖြစ်ရင်တော့ retry လုပ်လို့ရတဲ့ error UI ကို ပြပါ။

[Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [Origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin) · [Node.js HTTP](https://nodejs.org/api/http.html)
