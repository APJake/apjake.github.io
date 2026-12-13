---
title: "Technical SEO: robots, sitemap, canonical နဲ့ အမြန်နှုန်း"
---

## Technical SEO ဆိုတာ

Content ဘယ်လောက်ကောင်းကောင်း Google က **ဖတ်လို့မရရင်**၊ **ဘယ်ဟာ အဓိကလဲ မသိရင်**၊ ဒါမှမဟုတ် page က **နှေးလွန်းရင်** ranking မရပါဘူး။ Technical SEO ဆိုတာ site ရဲ့ "ပိုက်လိုင်း" တွေကို ပြင်တာပါ။

ဒီအခန်းမှာ ပြောမယ့်အရာများ:

1. `robots.txt` — ဘယ်နေရာ ဖတ်ခွင့်ရှိလဲ
2. `sitemap.xml` — page စာရင်း
3. `noindex` — index မလုပ်ပါနဲ့
4. Canonical — ဘယ် URL က အဓိကလဲ
5. Redirect နဲ့ status code
6. hreflang — ဘာသာစကား version များ
7. HTTPS နဲ့ mobile
8. Core Web Vitals — အမြန်နှုန်း
9. JavaScript site များ

## ၁။ robots.txt

`robots.txt` က site ရဲ့ root (`https://example.com/robots.txt`) မှာ ရှိတဲ့ text file ပါ။ Crawler တွေကို **ဘယ် path ကို ဖတ်ခွင့်ရှိလဲ** ပြောပါတယ်။

```text
# ဘယ် crawler မဆို
User-agent: *
# admin နဲ့ ဈေးဝယ်ခြင်း page တွေ မဖတ်ပါနဲ့
Disallow: /admin/
Disallow: /cart/
# ကျန်တာအကုန် ဖတ်လို့ရတယ်
Allow: /

Sitemap: https://example.com/sitemap.xml
```

### အရေးကြီးတဲ့ နားလည်မှု

> [!CAUTION]
> `robots.txt` က **crawl** ကို တားတာပါ။ **Index** ကို မတားပါဘူး။ `Disallow` လုပ်ထားတဲ့ page ကို တခြား site က link ချိတ်ထားရင် Google က page ကို မဖတ်ဘဲ URL ကို index ထဲ ထည့်နိုင်ပါတယ် ("No information is available for this page" ဆိုပြီး ပေါ်တတ်ပါတယ်)။ Page ကို Google ထဲ လုံးဝ မပေါ်စေချင်ရင် `noindex` ကို သုံးပါ (အောက်မှာ ကြည့်ပါ)။

- `robots.txt` က **လုံခြုံရေး မဟုတ်ပါဘူး**။ File က public ဖြစ်လို့ ဘယ်သူမဆို ဖတ်လို့ရပါတယ်။ လျှို့ဝှက်ချင်တဲ့ path ကို ဒီမှာ ရေးလိုက်ရင် "ဒီမှာ လျှို့ဝှက်ချက်ရှိတယ်" လို့ ကြေညာလိုက်သလို ဖြစ်ပါတယ်။ Password နဲ့ ကာကွယ်ပါ။
- CSS, JavaScript file တွေကို `Disallow` မလုပ်ပါနဲ့။ Google က page ကို render လုပ်ဖို့ လိုပါတယ်။
- **ဥပမာ:** `https://en.wikipedia.org/robots.txt` ကို ဖွင့်ကြည့်ပါ။ Site ကြီးတွေက crawler တစ်ခုချင်းအတွက် (ပြဿနာပေးတဲ့ bot တွေကို ပိတ်ဖို့) စည်းမျဉ်း အမျိုးမျိုး ရေးထားတာ တွေ့ရပါမယ်။

### AI crawler များ

AI ကုမ္ပဏီတွေရဲ့ crawler တွေကို `robots.txt` နဲ့ ခွင့်ပြု/ပိတ် လုပ်လို့ရပါတယ်။ ဥပမာ `Google-Extended` က Google ရဲ့ AI model training အတွက် သီးသန့် user agent ပါ။ ဒါကို ပိတ်တာက Google Search ranking ကို မထိခိုက်ပါဘူး။

## ၂။ sitemap.xml

**Sitemap** က site ထဲက index လုပ်စေချင်တဲ့ URL စာရင်းပါ။

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <lastmod>2026-12-01</lastmod>
  </url>
  <url>
    <loc>https://example.com/recipes/mohinga/</loc>
    <lastmod>2026-11-20</lastmod>
  </url>
</urlset>
```

### စည်းမျဉ်းများ

- **Canonical URL တွေပဲ** ထည့်ပါ။ Redirect ဖြစ်တဲ့ URL၊ `noindex` page၊ 404 page တွေ မထည့်ပါနဲ့။
- **Absolute URL** (`https://...` အပြည့်) သုံးပါ။
- File တစ်ခုမှာ URL **၅၀,၀၀၀** နဲ့ **50 MB** အထိ ထည့်လို့ရပါတယ်။ ပိုများရင် sitemap အများကြီး ခွဲပြီး **sitemap index** file နဲ့ စုပါ။
- **`lastmod`** ကို တကယ် content ပြောင်းတဲ့ ရက်စွဲပဲ ထည့်ပါ။ Google က `lastmod` မှန်မမှန် စစ်ပြီး အမြဲမမှန်ရင် လျစ်လျူရှုပါတယ်။
- `<priority>` နဲ့ `<changefreq>` ကို Google က **လျစ်လျူရှု**ပါတယ်။ ထည့်လည်း အကျိုးမရှိ၊ မထည့်လည်း ပြဿနာမရှိပါဘူး။
- `robots.txt` ထဲမှာ `Sitemap:` line ထည့်ပြီး Search Console မှာ submit လုပ်ပါ (အခန်း ၈)။

### Sitemap ကို အလိုအလျောက် ထုတ်ပါ

Sitemap ကို လက်နဲ့ ရေးရင် page အသစ်ထည့်တိုင်း မေ့တတ်ပါတယ်။ ခေတ်မီ framework အများစုမှာ build လုပ်တိုင်း sitemap ကို အလိုအလျောက် ထုတ်ပေးတဲ့ နည်း ရှိပါတယ်။

- **WordPress:** Version 5.5 ကစပြီး `/wp-sitemap.xml` ကို built-in ထုတ်ပေးပါတယ်။
- **Next.js:** `app/sitemap.ts` file ထဲမှာ URL စာရင်းကို return ပြန်ရင် `/sitemap.xml` ကို ထုတ်ပေးပါတယ်။
- **Hugo, Jekyll, Astro, Docusaurus** စတဲ့ static site generator တွေမှာလည်း built-in ဒါမှမဟုတ် plugin ရှိပါတယ်။

Page စာရင်းကို route တွေ ဆောက်တဲ့ data တစ်ခုတည်းကနေ ယူပါ။ ဒါမှ page အသစ်ထည့်ရင် sitemap ထဲမှာ အလိုလို ပါလာပါမယ်။

```ts
// Next.js app/sitemap.ts ရဲ့ ဥပမာ (example.com)
import type { MetadataRoute } from "next";
import { getAllRecipes } from "@/lib/recipes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const recipes = await getAllRecipes();
  return [
    { url: "https://example.com/", lastModified: new Date() },
    ...recipes.map((r) => ({
      url: `https://example.com/recipes/${r.slug}/`,
      lastModified: r.updatedAt,
    })),
  ];
}
```

> [!NOTE]
> Sitemap ပြောင်းတိုင်း Search Console မှာ ပြန် submit လုပ်ဖို့ မလိုပါဘူး။ URL တူနေသရွေ့ Google က အချိန်အခါအလိုက် ပြန်ဖတ်ပါတယ်။ Google ရဲ့ "sitemap ping" ဆိုတဲ့ နည်းဟောင်းကိုလည်း 2023 မှာ ရပ်လိုက်ပါပြီ။

## ၃။ noindex

Page ကို Google ရလဒ်ထဲ **မပေါ်စေချင်ရင်**:

```html
<meta name="robots" content="noindex">
```

ဒါမှမဟုတ် HTML မဟုတ်တဲ့ file (PDF စသည်) အတွက် HTTP header နဲ့:

```text
X-Robots-Tag: noindex
```

သုံးသင့်တဲ့ နေရာတွေ: login page, search result page (site ထဲက), ကျေးဇူးတင်ကြောင်း page ("Thank you for your order"), test page, admin page။

> [!WARNING]
> `noindex` page ကို `robots.txt` မှာ `Disallow` **မလုပ်ပါနဲ့**။ Google က page ကို ဖတ်ခွင့်မရရင် `noindex` tag ကို မမြင်ရလို့ URL က index ထဲ ကျန်နေနိုင်ပါတယ်။

**Robots meta ရဲ့ တခြား value များ:**

| Value | အဓိပ္ပာယ် |
|---|---|
| `noindex` | ရလဒ်ထဲ မထည့်ပါနဲ့ |
| `nofollow` | ဒီ page ထဲက link တွေကို မလိုက်ပါနဲ့ |
| `nosnippet` | Snippet (စာတို) မပြပါနဲ့။ AI Overviews မှာလည်း content ကို မသုံးတော့ပါဘူး |
| `max-snippet:50` | Snippet ကို စာလုံး ၅၀ အထိပဲ ပြပါ |
| `max-image-preview:large` | ပုံ preview ကြီးကြီး ပြလို့ရတယ် |

## ၄။ Canonical

URL **မတူပေမဲ့ content တူတဲ့** page တွေ အမြဲ ဖြစ်တတ်ပါတယ်။

```text
https://example.com/recipes/mohinga/
https://example.com/recipes/mohinga          ← "/" မပါ
https://www.example.com/recipes/mohinga/     ← www ပါ
http://example.com/recipes/mohinga/          ← http
https://example.com/recipes/mohinga/?utm_source=facebook   ← tracking
```

Google အတွက် ဒါတွေက page ၅ ခု ဖြစ်နေပါတယ်။ **Canonical** tag က "အဓိက version က ဒါပါ" လို့ ပြောပါတယ်။

```html
<link rel="canonical" href="https://example.com/recipes/mohinga/">
```

- Page တိုင်းမှာ ကိုယ့်ကိုယ်ကိုယ် ညွှန်းတဲ့ (**self-referencing**) canonical ထည့်တာ ကောင်းပါတယ်။
- Absolute URL သုံးပါ။
- Canonical က **အကြံပြုချက်** ပါ၊ အမိန့် မဟုတ်ပါဘူး။ Google က internal link, sitemap, redirect တွေနဲ့ ကိုက်မကိုက် ကြည့်ပြီး ဆုံးဖြတ်ပါတယ်။ ဒါကြောင့် signal အားလုံး တစ်ညီတည်း ဖြစ်အောင် လုပ်ပါ (internal link တွေကလည်း canonical URL ကို ချိတ်၊ sitemap မှာလည်း canonical URL)။

**Real-world ဥပမာ:** Online shop တွေမှာ product တစ်ခုကို category အမျိုးမျိုးကနေ ရောက်လို့ရပါတယ်။ `/shoes/running/model-x/` နဲ့ `/sale/model-x/` လိုမျိုးပါ။ Canonical နဲ့ တစ်ခုကို အဓိကထားပြီး ကျန်တာက အဲဒီကို ညွှန်းပါတယ်။

## ၅။ Redirect နဲ့ status code

| Code | အဓိပ္ပာယ် | SEO မှာ |
|---|---|---|
| `200` | OK | ပုံမှန် |
| `301` | အပြီးတိုင် ပြောင်းသွားပြီ | Ranking signal တွေကို URL အသစ်ဆီ လွှဲပေးတယ်။ URL ပြောင်းရင် ဒါကို သုံးပါ |
| `302` / `307` | ယာယီ ပြောင်းထားတယ် | URL ဟောင်းကို index ထဲမှာ ဆက်ထားတယ် |
| `404` | မရှိဘူး | ပုံမှန်ပါ၊ ပြဿနာ မဟုတ်ဘူး။ Page ကို ဖျက်ရင် 404 ပြန်တာ မှန်ပါတယ် |
| `410` | အပြီးတိုင် ဖျက်လိုက်ပြီ | 404 ထက် နည်းနည်း ပိုမြန်မြန် index ထဲကနေ ဖယ်တယ် |
| `500`, `503` | Server error | ခဏခဏ ဖြစ်ရင် Google က crawl လုပ်တာ လျှော့တယ် |

### Static site (GitHub Pages စသည်) မှာ redirect

Server ကို ကိုယ်တိုင် မထိန်းနိုင်တဲ့ static hosting တွေမှာ `301` မထုတ်နိုင်တတ်ပါဘူး။ အဲဒီအခါ page ဟောင်းမှာ:

```html
<meta http-equiv="refresh" content="0; url=https://example.com/new-page/">
<link rel="canonical" href="https://example.com/new-page/">
```

Google က 0 စက္ကန့် meta refresh ကို 301 လိုမျိုး နားလည်ပါတယ်။

### Soft 404

Page မရှိဘဲ "ရှာမတွေ့ပါ" လို့ ပြပေမဲ့ status code က `200` ပြန်နေတာကို **soft 404** လို့ ခေါ်ပါတယ်။ Search Console က သတိပေးပါလိမ့်မယ်။ မရှိတဲ့ page ဆို `404` ပြန်ပါ။

## ၆။ hreflang: ဘာသာစကား version များ

Page တစ်ခုကို မြန်မာ၊ အင်္ဂလိပ်၊ ထိုင်း စတဲ့ ဘာသာ အမျိုးမျိုးနဲ့ ရေးထားရင် **hreflang** က Google ကို "ဒါတွေက ဘာသာပြန်တွေပါ၊ ရှာတဲ့သူရဲ့ ဘာသာနဲ့ ကိုက်တာကို ပြပါ" လို့ ပြောပါတယ်။

```html
<!-- page ၃ ခုလုံးမှာ ဒီ block အတူတူ ထည့်ရမယ် -->
<link rel="alternate" hreflang="en" href="https://example.com/recipes/mohinga/">
<link rel="alternate" hreflang="my" href="https://example.com/my/recipes/mohinga/">
<link rel="alternate" hreflang="th" href="https://example.com/th/recipes/mohinga/">
<link rel="alternate" hreflang="x-default" href="https://example.com/recipes/mohinga/">
```

- **မြန်မာဘာသာ code က `my`** ပါ (ISO 639-1)။ `mm` က နိုင်ငံ code (ပြီးတော့ အဟောင်း) ဖြစ်လို့ မှားတတ်ပါတယ်။ နိုင်ငံပါ ထည့်ချင်ရင် `my-MM`။
- Page တိုင်းက **ကိုယ့်ကိုယ်ကိုယ် အပါအဝင်** version အားလုံးကို ညွှန်းရပါမယ်။ A က B ကို ညွှန်းပြီး B က A ကို ပြန်မညွှန်းရင် Google က လျစ်လျူရှုပါတယ်။
- `x-default` က ဘာသာ မကိုက်တဲ့သူအတွက် default page ပါ။
- Sitemap ထဲမှာလည်း `xhtml:link` နဲ့ ထည့်လို့ရပါတယ်။
- ဘာသာ version တစ်ခုချင်းမှာ ကိုယ်ပိုင် canonical (ကိုယ့် URL ကိုယ်) ရှိရပါမယ်။ မြန်မာ page ရဲ့ canonical ကို အင်္ဂလိပ် page ညွှန်းထားရင် မြန်မာ page က index မဝင်ပါဘူး။

**Real-world ဥပမာ:** Wikipedia မှာ ဘာသာ တစ်ခုချင်းက subdomain သီးသန့် (`en.wikipedia.org`, `my.wikipedia.org`) ပါ။ Article တစ်ခုရဲ့ ဘာသာ version တွေကို "Languages" menu နဲ့ ချိတ်ထားပါတယ်။ မြန်မာ Wikipedia က `my` ကို သုံးတာ သတိပြုပါ။

## ၇။ HTTPS နဲ့ mobile

- **HTTPS** က Google ranking signal တစ်ခုပါ။ Browser တွေကလည်း HTTP site ကို "Not secure" လို့ ပြပါတယ်။ Let's Encrypt, Cloudflare, GitHub Pages, Netlify, Vercel စတာတွေက HTTPS ကို အခမဲ့ ပေးပါတယ်။
- **Mobile-first indexing:** Google က site တွေကို **phone version** နဲ့ ကြည့်ပြီး index လုပ်ပါတယ်။ Phone မှာ content ပျောက်နေရင် Google အတွက်လည်း ပျောက်နေတာပါပဲ။
- `<meta name="viewport" content="width=device-width, initial-scale=1">` ထည့်ပါ။
- စာလုံး ဖတ်ရလောက်အောင် ကြီးရမယ်၊ ခလုတ်တွေ လက်နဲ့ နှိပ်ရလွယ်ရမယ်၊ ဘေးတိုက် scroll မလိုရဘူး။

မြန်မာနိုင်ငံမှာ internet သုံးသူ အများစုက phone နဲ့ သုံးကြတာမို့ ဒါက အထူး အရေးကြီးပါတယ်။

## ၈။ Core Web Vitals: အမြန်နှုန်းနဲ့ အသုံးပြုရလွယ်မှု

Google က user experience ကို တိုင်းတာတဲ့ metric ၃ ခုကို **Core Web Vitals** လို့ ခေါ်ပါတယ်။

| Metric | တိုင်းတာတာ | ကောင်း | ပြင်ရမယ် | ညံ့တယ် |
|---|---|---|---|---|
| **LCP** (Largest Contentful Paint) | အဓိက content (ပုံကြီး၊ ခေါင်းစဉ်) ပေါ်လာဖို့ ကြာချိန် | ≤ 2.5 s | ≤ 4 s | > 4 s |
| **INP** (Interaction to Next Paint) | နှိပ်လိုက်ရင် page တုံ့ပြန်ဖို့ ကြာချိန် | ≤ 200 ms | ≤ 500 ms | > 500 ms |
| **CLS** (Cumulative Layout Shift) | Load ဖြစ်နေတုန်း layout ခုန်တာ | ≤ 0.1 | ≤ 0.25 | > 0.25 |

INP က 2024 မတ်လမှာ FID (First Input Delay) ကို အစားထိုးခဲ့ပါတယ်။ Google က user တွေရဲ့ **75%** က "ကောင်း" အဆင့်မှာ ရှိရင် page ကို pass ဖြစ်တယ်လို့ သတ်မှတ်ပါတယ်။

### ဘယ်လို ပြင်မလဲ

**LCP ပြင်ရန်:**
- ပုံတွေကို ချုံ့ပါ (WebP/AVIF)၊ မှန်ကန်တဲ့ အရွယ်အစားနဲ့ ပေးပါ။
- အဓိက ပုံကို `loading="lazy"` **မထားပါနဲ့**၊ `fetchpriority="high"` ထားပါ။
- CDN သုံးပါ၊ server response မြန်အောင် လုပ်ပါ။

**INP ပြင်ရန်:**
- JavaScript အလေးကြီးတွေကို လျှော့ပါ၊ အလုပ်ရှည်တွေကို ခွဲလုပ်ပါ။
- Third-party script (ကြော်ငြာ၊ chat widget, tracker) တွေ နည်းအောင် ထားပါ။

**CLS ပြင်ရန်:**
- ပုံ၊ video, ကြော်ငြာ နေရာတွေမှာ `width`/`height` ဒါမှမဟုတ် `aspect-ratio` ထားပါ။
- Font load ဖြစ်တဲ့အခါ စာ မခုန်အောင် `font-display: swap` နဲ့ fallback font အရွယ် ညှိပါ။
- Content အပေါ်မှာ banner ရုတ်တရက် မထိုးထည့်ပါနဲ့။

### တိုင်းတာတဲ့ tool များ

- **PageSpeed Insights** (`pagespeed.web.dev`) — URL ထည့်ရုံပဲ။ User အစစ် data (field data) နဲ့ lab data နှစ်ခုလုံး ပြပါတယ်။
- **Chrome DevTools → Lighthouse** tab
- **Search Console → Core Web Vitals** report — site တစ်ခုလုံးအတွက်

> [!TIP]
> Core Web Vitals က ranking signal တစ်ခု ဖြစ်ပေမဲ့ **content ထက် အရေးမကြီးပါဘူး**။ အဖြေကောင်းပေးတဲ့ နှေးတဲ့ page က အဖြေမကောင်းတဲ့ မြန်တဲ့ page ကို နိုင်တတ်ပါတယ်။ ဒါပေမဲ့ content ချင်း တူရင် မြန်တဲ့ဘက်က နိုင်ပါတယ်။ ပြီးတော့ နှေးတဲ့ site ကနေ user တွေ ထွက်ပြေးကြပါတယ်။

## ၉။ JavaScript site များ

React, Vue, Angular လို framework တွေနဲ့ ဆောက်တဲ့ site တွေအတွက်:

| Rendering ပုံစံ | Google အတွက် | ဥပမာ |
|---|---|---|
| **Client-side rendering (CSR)** | HTML က အလွတ်နီးပါး၊ JS run မှ content ပေါ်တယ်။ အန္တရာယ် အများဆုံး | Create React App, Vite SPA |
| **Server-side rendering (SSR)** | Request တိုင်း server က HTML အပြည့် ပို့တယ် | Next.js, Nuxt, Remix |
| **Static site generation (SSG)** | Build လုပ်တုန်း HTML အပြည့် ထုတ်ထားတယ်။ အမြန်ဆုံး၊ အလုံခြုံဆုံး | Astro, Hugo, Next.js static export |

SEO အတွက် **SSR ဒါမှမဟုတ် SSG** ကို ရွေးပါ။ စစ်ဆေးနည်း: browser မှာ page ကို right-click → **View Page Source** (DevTools မဟုတ်)။ အဓိက content နဲ့ link တွေ HTML ထဲမှာ မြင်ရရင် အဆင်ပြေပါတယ်။

**Link တွေကို `<a href>` နဲ့ ရေးပါ။** Googlebot က `<a href="/menu/">` ကိုပဲ link အဖြစ် လိုက်ပါတယ်။ `<div onclick="goTo('/menu')">` ကို မလိုက်ပါဘူး။

## အနှစ်ချုပ်

| Tool | အလုပ် | သတိ |
|---|---|---|
| `robots.txt` | Crawl ကို ခွင့်ပြု/တား | Index ကို မတားဘူး၊ လုံခြုံရေး မဟုတ်ဘူး |
| `sitemap.xml` | URL စာရင်း ပေး | Canonical URL တွေပဲ၊ အလိုအလျောက် ထုတ်ပါ |
| `noindex` | Index ကို တား | Robots.txt နဲ့ မပိတ်ပါနဲ့ |
| Canonical | အဓိက URL ကို ညွှန်း | Signal အားလုံး တစ်ညီတည်း ဖြစ်ပါစေ |
| `301` | URL ပြောင်း | ယာယီဆို 302 |
| hreflang | ဘာသာ version ချိတ် | မြန်မာက `my`၊ အပြန်အလှန် ညွှန်းရမယ် |
| Core Web Vitals | မြန်နှုန်း | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 |

## လေ့ကျင့်ခန်း

1. `https://www.python.org/robots.txt` နဲ့ `https://en.wikipedia.org/robots.txt` ကို နှိုင်းယှဉ်ပါ။ ဘာကြောင့် ကွာနေတာလဲ။
2. ကြိုက်တဲ့ site တစ်ခုကို PageSpeed Insights မှာ စစ်ပါ။ LCP, INP, CLS ဘယ်လောက်လဲ။ Phone နဲ့ desktop ဘာကွာလဲ။
3. ကြိုက်တဲ့ article page တစ်ခုမှာ View Page Source ဖွင့်ပြီး `canonical`၊ `hreflang`၊ `robots` ကို ရှာကြည့်ပါ။

## ကိုးကား

- [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) — Google Search Central
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) — Google Search Central
- [Block indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) — Google Search Central
- [Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) — Google Search Central
- [Localized versions of your page (hreflang)](https://developers.google.com/search/docs/specialty/international/localized-versions) — Google Search Central
- [Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds) — web.dev
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — Google Search Central
