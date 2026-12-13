---
title: "On-page SEO: Page တစ်ခုကို ပြင်ဆင်ခြင်း"
---

## On-page SEO ဆိုတာ

**On-page SEO** ဆိုတာ page တစ်ခုချင်းရဲ့ HTML နဲ့ content ကို ပြင်ဆင်တာပါ။ ဒီအခန်းမှာ ကိုယ်တိုင် ထိန်းချုပ်နိုင်တဲ့ အရာတွေကို ပြောပါမယ်။

```html
<!doctype html>
<html lang="my">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>မုန့်ဟင်းခါး ချက်နည်း (လူ ၄ ယောက်စာ) | ရွှေမီးဖိုချောင်</title>
  <meta name="description" content="ငါးကြင်း၊ ငှက်ပျောအူနဲ့ ပဲမှုန့်ကို သုံးပြီး မုန့်ဟင်းခါး ဟင်းရည်ကို တစ်နာရီအတွင်း ချက်နည်း။ ပါဝင်ပစ္စည်း စာရင်းနဲ့ အဆင့်လိုက် ပုံတွေ ပါပါတယ်။">
  <link rel="canonical" href="https://example.com/recipes/mohinga/">
</head>
<body>
  <h1>မုန့်ဟင်းခါး ချက်နည်း</h1>
  ...
</body>
</html>
```

ဒီ example က စိတ်ကူးယဉ် ဟင်းချက် site "ရွှေမီးဖိုချောင်" ပါ။ `example.com` ဆိုတာ ဥပမာအတွက်ပဲ သီးသန့်ထားတဲ့ domain ပါ။ အစိတ်အပိုင်း တစ်ခုချင်း ကြည့်ရအောင်။

## ၁။ Title tag

`<title>` က **အရေးအကြီးဆုံး on-page element** ပါ။ Google ရလဒ်မှာ အပြာရောင် link အဖြစ်၊ browser tab မှာ၊ social media မှာ share တဲ့အခါ ပေါ်ပါတယ်။

### ကောင်းတဲ့ title ရဲ့ စည်းမျဉ်းများ

| စည်းမျဉ်း | ဘာကြောင့် |
|---|---|
| Page တိုင်း **မတူတဲ့** title ရှိရမယ် | Page အားလုံး "Home" ဆိုရင် Google က ခွဲမသိဘူး |
| **အဓိက topic ကို ရှေ့ဆုံး** ထားပါ | ရှည်ရင် နောက်ပိုင်း ဖြတ်ခံရတယ် |
| Brand ကို **နောက်ဆုံး** ထားပါ | `\|` ဒါမှမဟုတ် `-` နဲ့ ခွဲပါ |
| အင်္ဂလိပ် စာလုံး **၅၀–၆၀** ဝန်းကျင် | ပိုရှည်ရင် `...` နဲ့ ဖြတ်ခံရတတ်တယ် (pixel အကျယ်နဲ့ တိုင်းတာ) |
| **သဘာဝကျ**ရမယ် | Keyword စာရင်း မဟုတ်ဘူး၊ စာကြောင်းဖြစ်ရမယ် |

> [!NOTE]
> မြန်မာစာလုံးတွေက အင်္ဂလိပ်ထက် ပိုကျယ်တတ်လို့ ရလဒ်မှာ ပိုစောပြီး ဖြတ်ခံရနိုင်ပါတယ်။ အရေးကြီးဆုံး စကားလုံးကို ရှေ့မှာ ထားဖို့ ပိုအရေးကြီးပါတယ်။

### Real-world ဥပမာများ

Site ကြီးတွေရဲ့ title ပုံစံကို လေ့လာကြည့်ပါ။

- **Wikipedia:** `Python (programming language) - Wikipedia` → topic ကို ရှေ့ဆုံး၊ brand နောက်ဆုံး။ အဓိပ္ပာယ်တူ စကားလုံး (Python မြွေ) နဲ့ ခွဲဖို့ ကွင်းထဲမှာ ရှင်းပြထားတယ်။
- **MDN:** `Array.prototype.map() - JavaScript | MDN` → topic၊ category၊ brand အဆင့်ဆင့်။
- **GOV.UK:** `Renew or replace your adult passport - GOV.UK` → လူတွေ လုပ်ချင်တဲ့ action ကို verb နဲ့ စတယ်။

သုံးခုလုံးမှာ ပုံစံ တူပါတယ်။ **"ဒီ page က ဘာလဲ" + "ဘယ် site လဲ"** ပါ။

### ဥပမာ: မကောင်း vs ကောင်း

| ❌ | ✅ |
|---|---|
| `Home` | `ရွှေမီးဖိုချောင် — မြန်မာ ဟင်းလျာ ချက်နည်းများ` |
| `Recipe 12` | `မုန့်ဟင်းခါး ချက်နည်း (လူ ၄ ယောက်စာ) \| ရွှေမီးဖိုချောင်` |
| `မုန့်ဟင်းခါး ချက်နည်း မုန့်ဟင်းခါး recipe mohinga မုန့်ဟင်းခါး အကောင်းဆုံး` | `မုန့်ဟင်းခါး ချက်နည်း (Mohinga recipe) \| ရွှေမီးဖိုချောင်` |

### Google က title ကို ပြန်ရေးနိုင်တယ်

Google က သင့် `<title>` ကို အမြဲ မသုံးပါဘူး။ Title က page content နဲ့ မကိုက်ရင်၊ ရှည်လွန်းရင်၊ ဒါမှမဟုတ် keyword တွေ ထပ်နေရင် Google က `<h1>` ဒါမှမဟုတ် page ထဲက တခြားစာကို သုံးပြီး ကိုယ်တိုင် ရေးပါတယ်။ Title နဲ့ `<h1>` ကို တစ်ထပ်တည်းနီးပါး ထားတာက ဒီပြဿနာကို ရှောင်နိုင်ပါတယ်။

## ၂။ Meta description

`<meta name="description">` က ရလဒ်မှာ title အောက်က စာ (**snippet**) အဖြစ် ပေါ်တတ်ပါတယ်။

- **Ranking ကို တိုက်ရိုက် မထိခိုက်ပါဘူး။** ဒါပေမဲ့ လူတွေ နှိပ်မနှိပ် (click-through rate) ကို အများကြီး ထိခိုက်ပါတယ်။
- Page က ဘာပေးလဲ ဆိုတာကို **စာကြောင်း ၁–၂ ကြောင်း** နဲ့ ရေးပါ။ အင်္ဂလိပ် စာလုံး ၁၅၀–၁၆၀ ဝန်းကျင်။
- Page တိုင်း မတူအောင် ရေးပါ။
- Google က ရှာတဲ့ query နဲ့ ပိုကိုက်တဲ့ စာကို page ထဲကနေ ယူပြတာလည်း ရှိပါတယ်။

**ဥပမာ:**

❌ `ဟင်းချက်နည်း website`

✅ `ငါးကြင်း၊ ငှက်ပျောအူနဲ့ ပဲမှုန့်ကို သုံးပြီး မုန့်ဟင်းခါး ဟင်းရည်ကို တစ်နာရီအတွင်း ချက်နည်း။ ပါဝင်ပစ္စည်း စာရင်းနဲ့ အဆင့်လိုက် ပုံတွေ ပါပါတယ်။`

ကောင်းတဲ့ description က **ဘာရမလဲ** (ချက်နည်း)၊ **ဘာထူးလဲ** (တစ်နာရီ၊ ပုံတွေ) ကို ပြောပါတယ်။

## ၃။ Heading များ (h1–h6)

Heading တွေက page ရဲ့ **အကြမ်းဖျင်း ဖွဲ့စည်းပုံ (outline)** ပါ။ စာအုပ်တစ်အုပ်ရဲ့ မာတိကာလိုပါပဲ။

```html
<h1>မုန့်ဟင်းခါး ချက်နည်း</h1>
  <h2>ပါဝင်ပစ္စည်းများ</h2>
  <h2>ချက်နည်း အဆင့်ဆင့်</h2>
    <h3>အဆင့် ၁: ငါးပြုတ်ခြင်း</h3>
    <h3>အဆင့် ၂: ဟင်းရည်ကျိုခြင်း</h3>
  <h2>အမေးအဖြေ</h2>
```

- `<h1>` ကို page တစ်ခုမှာ **တစ်ခုပဲ** သုံးတာ ရှင်းပါတယ်။ Page ရဲ့ အဓိက ခေါင်းစဉ်ပါ။
- အဆင့် မကျော်ပါနဲ့ (`h2` ပြီး `h4` မသွားပါနဲ့)။
- စာလုံးကြီးအောင် heading မသုံးပါနဲ့။ ဒါက CSS ရဲ့ အလုပ်ပါ။
- Heading တွေကို ဖတ်ရုံနဲ့ page ကို နားလည်ရမယ်။

**Wikipedia** ကို ကြည့်ပါ။ Article တိုင်းမှာ "History", "Design", "See also" လို heading တွေ ပါပြီး ညာဘက်မှာ မာတိကာ (contents) အဖြစ် ပြန်ပြပါတယ်။ Google ကလည်း ဒီ heading တွေကို ကြည့်ပြီး page ရဲ့ အပိုင်းတစ်ခုချင်းကို နားလည်ပါတယ်။

## ၄။ URL

URL ကောင်းက လူရော Google ရော ဖတ်လို့ရပါတယ်။

| ❌ | ✅ |
|---|---|
| `example.com/index.php?id=4821&cat=7` | `example.com/recipes/mohinga/` |
| `example.com/Recipes/Mohinga_Recipe_FINAL2` | `example.com/recipes/mohinga/` |
| `example.com/2026/12/10/post-1/` | `example.com/blog/laphet-yay-history/` |

- **စာလုံးသေး** သုံးပါ၊ စကားလုံးတွေကို **`-` (hyphen)** နဲ့ ခွဲပါ (`_` မဟုတ်)။
- **တိုတို ရှင်းရှင်း** ထားပါ။
- **Folder ဖွဲ့စည်းပုံ** (`/recipes/`, `/blog/`) က site ရဲ့ အစိတ်အပိုင်းကို ပြပြီး Google ရလဒ်မှာ breadcrumb အဖြစ် ပေါ်တတ်ပါတယ်။
- URL ထဲမှာ မြန်မာစာ သုံးလို့ ရပါတယ်။ ဒါပေမဲ့ copy/paste လုပ်ရင် `%E1%80%99...` လို ရှည်ရှည်ကြီး ဖြစ်သွားတတ်လို့ ရောမစာလုံးကို ပိုသုံးကြပါတယ်။
- **URL ကို ပြောင်းရင် redirect ထားပါ။** (အခန်း ၄) ဟောင်းတဲ့ URL ကို link ချိတ်ထားသူတွေ၊ Google index ထဲက ဟောင်းတဲ့ URL တွေ မပျောက်သွားအောင်ပါ။

## ၅။ Content ကိုယ်တိုင်

Title, heading တွေ ဘယ်လောက်ကောင်းကောင်း content မကောင်းရင် အလကားပါ။

- **ပထမ စာပိုဒ်မှာ အဖြေပေးပါ။** "မုန့်ဟင်းခါး ချက်နည်း" ရှာတဲ့သူကို သမိုင်းကြောင်း ၃ ပိုဒ် မဖတ်ခိုင်းပါနဲ့။
- **ပြည့်ပြည့်စုံစုံ ဖြေပါ။** ရှာတဲ့သူ နောက်ထပ် မေးမယ့် မေးခွန်းတွေ (ဘယ်လောက်ကြာလဲ၊ ဘာနဲ့ အစားထိုးလို့ရလဲ) ကိုပါ ဖြေပါ။
- **ဖတ်ရလွယ်အောင်** စာပိုဒ်တိုတို၊ list, table, ပုံတွေ သုံးပါ။
- **စကားလုံး အရေအတွက်က အရေးမကြီးပါဘူး။** "စာလုံး ၂၀၀၀ ရေးရမယ်" ဆိုတဲ့ စည်းမျဉ်း မရှိပါဘူး။ မေးခွန်းကို ဖြေဖို့ လိုသလောက် ရေးပါ။

## ၆။ ပုံများနဲ့ alt text

Google က ပုံကို "မြင်" နိုင်ပေမဲ့ ပုံရဲ့ ဆိုလိုရင်းကို စာနဲ့ ပြောပြမှ ပိုနားလည်ပါတယ်။ **Alt text** က မျက်စိမမြင်သူတွေ သုံးတဲ့ screen reader အတွက်လည်း မရှိမဖြစ်ပါ။

```html
<!-- ❌ -->
<img src="IMG_4821.jpg">
<img src="mohinga.jpg" alt="မုန့်ဟင်းခါး မုန့်ဟင်းခါး ချက်နည်း recipe">

<!-- ✅ -->
<img src="mohinga-bowl.jpg"
     alt="ဘဲဥကြော်နဲ့ ပဲကြော် အုပ်ထားတဲ့ မုန့်ဟင်းခါး တစ်ပွဲ"
     width="1200" height="800">

<!-- အလှဆင်ပုံသက်သက် (အဓိပ္ပာယ်မရှိ) ဆိုရင် alt ကို အလွတ်ထားပါ -->
<img src="divider.svg" alt="">
```

- Alt text က **ပုံထဲမှာ ဘာရှိလဲ** ကို ဖော်ပြတာပါ။ Keyword စာရင်း မဟုတ်ပါဘူး။
- **File နာမည်** ကိုလည်း အဓိပ္ပာယ်ရှိအောင် ပေးပါ (`IMG_4821.jpg` ထက် `mohinga-bowl.jpg`)။
- `width`, `height` ထည့်ပါ။ ပုံ load ဖြစ်တဲ့အခါ layout မခုန်အောင်ပါ (အခန်း ၄ က CLS)။
- ပုံတွေကို **WebP, AVIF** လို format နဲ့ ချုံ့ထားပါ။ Page မြန်ဖို့ပါ။
- Link ထဲမှာ ပုံနဲ့ စာ နှစ်ခုလုံး ပါပြီး စာက အလုံအလောက် ဖော်ပြပြီးသားဆိုရင် ပုံကို `alt=""` ထားလို့ရပါတယ်။ Screen reader က နှစ်ခါ မဖတ်ရအောင်ပါ။

## ၇။ Internal link များ

**Internal link** ဆိုတာ ကိုယ့် site ထဲက page တစ်ခုကနေ တခြား page ကို ချိတ်တာပါ။

- Google ကို page အသစ်တွေ **ရှာတွေ့စေ**ပါတယ်။
- Page တွေကြားက **ဆက်နွယ်မှု** ကို ပြပါတယ်။
- ဘယ် page က **အရေးကြီး**လဲ ပြပါတယ် (link များများ ရတဲ့ page)။

### Anchor text

Link ရဲ့ နှိပ်ရတဲ့ စာ (**anchor text**) က ဦးတည်ရာ page အကြောင်း ပြောပြပါတယ်။

```html
<!-- ❌ -->
မုန့်ဟင်းခါး ချက်နည်းကို သိချင်ရင် <a href="/recipes/mohinga/">ဒီမှာ နှိပ်ပါ</a>။

<!-- ✅ -->
ဟင်းရည်ကို ပိုပျစ်ချင်ရင် <a href="/recipes/mohinga/">မုန့်ဟင်းခါး ချက်နည်း</a> မှာ ပဲမှုန့်အကြောင်း ကြည့်ပါ။
```

**Wikipedia** က internal linking ရဲ့ အကောင်းဆုံး ဥပမာပါ။ Article တစ်ခုထဲမှာ အရေးကြီးတဲ့ စကားလုံးတိုင်းနီးပါးက သက်ဆိုင်ရာ article ကို link ချိတ်ထားပါတယ်။ Anchor text ကလည်း article နာမည်ပါပဲ။ ဒါကြောင့် Wikipedia page တွေက Google မှာ အလွယ်တကူ ရှာတွေ့ခံရပါတယ်။

> [!WARNING]
> Link မရှိတဲ့ page (**orphan page**) ကို Google ရှာတွေ့ဖို့ ခက်ပါတယ်။ Sitemap ထဲမှာ ပါရင်တောင် link မရှိရင် "အရေးမကြီးတဲ့ page" လို့ Google က ယူဆတတ်ပါတယ်။

## ၈။ Open Graph: Social share card

Facebook, Telegram, Viber, X (Twitter), LinkedIn မှာ link ကို share တဲ့အခါ ပေါ်တဲ့ ပုံနဲ့ စာကို **Open Graph** tag တွေက ထိန်းပါတယ်။ Google ranking နဲ့ တိုက်ရိုက် မဆိုင်ပေမဲ့ link ကို နှိပ်မနှိပ် အများကြီး ထိခိုက်ပါတယ်။ မြန်မာနိုင်ငံမှာ Facebook နဲ့ Telegram ကနေ link share တာ များတဲ့အတွက် အထူး အရေးကြီးပါတယ်။

```html
<meta property="og:title" content="မုန့်ဟင်းခါး ချက်နည်း (လူ ၄ ယောက်စာ)">
<meta property="og:description" content="တစ်နာရီအတွင်း ချက်လို့ရတဲ့ မုန့်ဟင်းခါး ဟင်းရည်။">
<meta property="og:image" content="https://example.com/recipes/mohinga/share.jpg">
<meta property="og:url" content="https://example.com/recipes/mohinga/">
<meta property="og:type" content="article">
<meta property="og:site_name" content="ရွှေမီးဖိုချောင်">
<meta property="og:locale" content="my_MM">
<meta name="twitter:card" content="summary_large_image">
```

- `og:image` ကို **1200 × 630 pixel** ထားတာ platform အများစုမှာ ကောင်းကောင်း ပေါ်ပါတယ်။
- ပုံ URL က **absolute URL** (`https://...` နဲ့ စ) ဖြစ်ရပါမယ်။
- Facebook က ပုံကို cache လုပ်ထားတတ်ပါတယ်။ ပုံပြောင်းပြီးရင် [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) မှာ "Scrape Again" နှိပ်ပါ။

## On-page checklist

Page တစ်ခု publish မလုပ်ခင် စစ်ပါ။

- [ ] Title က မတူဘူး၊ topic ရှေ့မှာ၊ brand နောက်မှာ၊ တိုတိုရှင်းရှင်း
- [ ] Meta description က page က ဘာပေးလဲ ပြောတယ်
- [ ] `<h1>` တစ်ခု၊ heading အဆင့်ဆင့် မှန်တယ်
- [ ] URL က တိုတို၊ စာလုံးသေး၊ hyphen နဲ့
- [ ] ပထမ စာပိုဒ်မှာ အဖြေ ပါတယ်
- [ ] ပုံတိုင်းမှာ alt text (ဒါမှမဟုတ် အလှဆင်ပုံဆို `alt=""`)၊ width/height
- [ ] Site ထဲက သက်ဆိုင်တဲ့ page တွေကို link ချိတ်ထားတယ်၊ တခြား page တွေကလည်း ဒီ page ကို ချိတ်ထားတယ်
- [ ] Open Graph tag တွေ၊ share ပုံ ရှိတယ်
- [ ] `<html lang="...">` မှန်တယ်

## ကိုးကား

- [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) — Google Search Central
- [Control your snippets](https://developers.google.com/search/docs/appearance/snippet) — Google Search Central
- [Image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) — Google Search Central
- [Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) — Google Search Central
- [The Open Graph protocol](https://ogp.me/)
