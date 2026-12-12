---
title: "၂။ CSS နဲ့ Phone၊ Desktop အကျယ်အလိုက် Layout ချိန်မယ်"
---

Phone မှာ order cards တွေကို အောက်ကို တစ်ခုပြီးတစ်ခု ဖတ်ချင်တယ်။ Laptop ဘက်မှာ cards နှစ်ခု ဘေးချင်းယှဉ်ပြဖို့ နေရာရှိတယ်။ Flutter မှာ constraints နဲ့ widget layout ရွေးသလို CSS မှာ grid column ဘယ်လောက်ကျယ်ရမလဲ သတ်မှတ်ပြီး browser က ရနိုင်တဲ့နေရာအလိုက် တွက်ခိုင်းပါမယ်။

![Order cards က narrow viewport မှာ တစ်တိုင်ဖြစ်ပြီး wide viewport မှာ available width အလိုက် နှစ်တိုင် ဖြစ်လာနိုင်တယ်။](responsive-grid.png)

## Stylesheet ချိတ်ပါ

`index.html` ထဲ `<title>` ပြီးရင် ဒီ line ထည့်ပါ။ Browser က `styles.css` ကို `index.html` နဲ့ folder တူတူမှာ ရှာမယ်။

```html
<link rel="stylesheet" href="styles.css">
```

Folder တူတူမှာ `styles.css` ဖန်တီးပါ။

```css
* {
  box-sizing: border-box;
}

body {
  max-width: 68rem;
  margin: 0 auto;
  padding: 1rem;
  color: #162b40;
  background: #f3f7fb;
  font: 1rem / 1.55 system-ui, sans-serif;
}

.page-header {
  margin-block-end: 1.5rem;
}

.controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

button,
select {
  min-block-size: 2.75rem;
  padding: 0.5rem 0.85rem;
  font: inherit;
}

:focus-visible {
  outline: 3px solid #155ca0;
  outline-offset: 3px;
}

.order-grid {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
  padding: 0;
}

.order-card {
  min-width: 0;
  padding: 1rem;
  border: 1px solid #c8d8e6;
  border-radius: 0.75rem;
  background: #fff;
  overflow-wrap: anywhere;
}

.order-card h3,
.order-card p {
  margin: 0;
}

.order-card p {
  margin-block-start: 0.4rem;
}
```

**Selector** က CSS rule ဘယ် element တွေအပေါ် သက်ရောက်မလဲ ရွေးပေးတယ်။ `.order-card` က class တူတဲ့ `li` အားလုံးကို ရွေးပြီး `.order-card p` က အဲဒီ cards ထဲက paragraphs ကို ရွေးတယ်။ `padding` က border အတွင်းဘက် နေရာလွတ်၊ `margin` က အပြင်ဘက် နေရာလွတ်ပါ။ `box-sizing: border-box` က element အကျယ် သတ်မှတ်တဲ့အခါ padding နဲ့ border ကို အဲဒီ အကျယ်ထဲ ထည့်တွက်ပေးတယ်။ `rem` က root font size ကို အခြေခံတဲ့ unit ပါ။ ဥပမာ root font size 16px ဖြစ်ရင် `1rem` က 16px ဖြစ်ပါတယ်။

## Grid တိုင်အရေအတွက် ဘယ်လို ဆုံးဖြတ်သလဲ

`Grid` က rows နဲ့ columns နဲ့ စီတဲ့ CSS layout ပါ။ `auto-fit` က available space အလိုက် columns ထည့်ပေးတယ်။ `minmax(min(100%, 17rem), 1fr)` က ပုံမှန် card ကို အနည်းဆုံး `17rem` နေရာပေးတယ်။ Container က အဲဒီထက်ကျဉ်းရင် `100%` အထိ လျှော့လို့ရတယ်။ `1fr` က ကျန်တဲ့ လွတ်နေရာထဲက တစ်ဝေစာပါ။ `gap` ကိုပါ ထည့်တွက်ရတာကြောင့် container အကျယ် 34rem ရုံနဲ့ 17rem cards နှစ်ခု အမြဲမဆံ့ပါဘူး။

Browser မှာ page refresh လုပ်ပြီး `A-101` card ရဲ့ `li` ကို copy လုပ်ကာ list ထဲ `A-102 · Paper filters · Delivered` အတွက် ဒုတိယ card ထည့်ပါ။ Browser DevTools မှာ viewport `360px` နဲ့ `1024px` ကို ချိန်ကြည့်ပါ။ ကျဉ်းချိန် cards အောက်ကို စီပြီး ကျယ်ချိန် ဘေးချင်းယှဉ်သင့်တယ်။ Diagram က layout ပုံစံကို သရုပ်ပြထားတာပါ။ မြင်ရတဲ့ app screenshot မဟုတ်ပါဘူး။

Styles မဝင်ရင် DevTools `Network` မှာ `styles.css` response ကို စစ်ပါ။ `404` ဖြစ်ရင် relative path နဲ့ filename စာလုံးအကြီးအသေး မှန်လား ကြည့်ပါ။ နေရာချထားပုံ ကွာရင် DevTools ထဲ `.order-grid` ကို select လုပ်ပြီး `display: grid` နဲ့ `grid-template-columns` သက်ရောက်လား စစ်ပါ။

**နားလည်မှုစစ်ဆေးချက်။** `max-width` က phone screen ကို `68rem` ဖြစ်အောင် အတင်း ချဲ့သလား။ **အဖြေ။** `max-width` က အပေါ်ဘက် ကန့်သတ်ချက်ပါ။ Phone မှာ available width အတိုင်း ကျဉ်းနိုင်ပြီး laptop မှာ page က `68rem` ထက် ပိုမကျယ်ပါဘူး။

[MDN Responsive web design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) · [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout) · [Box sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing)
