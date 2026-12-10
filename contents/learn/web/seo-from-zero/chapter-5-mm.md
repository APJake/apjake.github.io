---
title: "Structured Data နဲ့ Rich Results"
---

## Structured data ဆိုတာ

လူတစ်ယောက်က recipe page ကို ကြည့်ရင် "ဒါ ဟင်းချက်နည်း၊ ၁ နာရီကြာတယ်၊ လူ ၄ ယောက်စာ" ဆိုတာ ချက်ချင်း နားလည်ပါတယ်။ Computer အတွက်တော့ ဒါတွေက စာသားတွေ သက်သက်ပါ။

**Structured data** ဆိုတာ page ရဲ့ အချက်အလက်တွေကို computer ဖတ်လို့ရတဲ့ **စံပုံစံ** နဲ့ ထပ်ပြောပြတာပါ။ "ဒီ page က Recipe ဖြစ်တယ်၊ ချက်ချိန် ၁ နာရီ၊ ပါဝင်ပစ္စည်းတွေက ဒါတွေ" လိုမျိုးပေါ့။

စံ vocabulary ကို **schema.org** က သတ်မှတ်ပါတယ်။ Google, Microsoft (Bing), Yahoo, Yandex တို့ ပူးပေါင်းပြီး 2011 မှာ စတင်ခဲ့တာပါ။

## JSON-LD

Structured data ရေးနည်း ၃ မျိုး (JSON-LD, Microdata, RDFa) ရှိပေမဲ့ Google က **JSON-LD** ကို အကြံပြုပါတယ်။ HTML နဲ့ သီးခြား `<script>` tag ထဲမှာ ရေးလို့ ထိန်းသိမ်းရ အလွယ်ဆုံးပါ။

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Recipe",
  "name": "မုန့်ဟင်းခါး",
  "description": "ငါးကြင်းနဲ့ ငှက်ပျောအူ ဟင်းရည်နဲ့ စားတဲ့ မြန်မာ မနက်စာ။",
  "image": ["https://example.com/recipes/mohinga/bowl-16x9.jpg"],
  "author": { "@type": "Person", "name": "ဒေါ်ရွှေ" },
  "datePublished": "2026-11-20",
  "prepTime": "PT20M",
  "cookTime": "PT40M",
  "totalTime": "PT1H",
  "recipeYield": "4",
  "recipeCuisine": "Burmese",
  "recipeIngredient": [
    "ငါးကြင်း ၅၀၀ ဂရမ်",
    "ငှက်ပျောအူ ၁ ချောင်း",
    "ပဲမှုန့် ၃ ဇွန်း"
  ],
  "recipeInstructions": [
    { "@type": "HowToStep", "text": "ငါးကို ဆနွင်းနဲ့ ပြုတ်ပြီး အရိုးထုတ်ပါ။" },
    { "@type": "HowToStep", "text": "ကြက်သွန်၊ ဂျင်း၊ စပါးလင်ကို ဆီသတ်ပါ။" }
  ]
}
</script>
```

### Syntax အခြေခံ

- `"@context": "https://schema.org"` — vocabulary ဘယ်ကလဲ
- `"@type"` — ဘာအမျိုးအစားလဲ (`Recipe`, `Person`, `Article`, `Product`...)
- ကျန်တာတွေက အဲဒီ type ရဲ့ **property** တွေ
- Object ထဲမှာ object ထည့်လို့ရတယ် (`author` က `Person`)
- အချိန်ကို **ISO 8601** နဲ့ ရေးတယ်: `PT1H` = ၁ နာရီ၊ `PT20M` = ၂၀ မိနစ်
- ရက်စွဲကို `2026-11-20` ပုံစံ

## Rich results

Structured data ရဲ့ အဓိက အကျိုးကျေးဇူးက **rich result** ပါ။ ရလဒ်ကို ပုံ၊ rating ကြယ်၊ ဈေးနှုန်း စတာတွေနဲ့ ပိုလှအောင် ပြတာပါ။

| Schema type | Rich result မှာ ပြတာ | Real-world ဥပမာ |
|---|---|---|
| `Product` + `Offer` + `Review` | ဈေးနှုန်း၊ ရှိ/မရှိ၊ ကြယ် rating | Online shop တွေ |
| `Recipe` | ပုံ၊ ချက်ချိန်၊ rating | ဟင်းချက် site တွေ |
| `Article` / `NewsArticle` | ခေါင်းစဉ်၊ ပုံ၊ ရက်စွဲ (Top stories) | သတင်း site တွေ |
| `Event` | ရက်စွဲ၊ နေရာ၊ လက်မှတ် | ပွဲ၊ concert site တွေ |
| `JobPosting` | Google for Jobs မှာ ပေါ်တယ် | အလုပ်ခေါ် site တွေ |
| `LocalBusiness` | ဖွင့်ချိန်၊ လိပ်စာ | ဆိုင်တွေ (Business Profile နဲ့ တွဲ) |
| `BreadcrumbList` | URL နေရာမှာ `Home › Recipes › Mohinga` | Site အများစု |
| `Organization` | Logo၊ Knowledge Panel အချက်အလက် | ကုမ္ပဏီ site တွေ |
| `VideoObject` | Video thumbnail၊ ကြာချိန် | Video ပါတဲ့ page တွေ |
| `SoftwareApplication` | App rating၊ ဈေးနှုန်း | App/software page တွေ |

> [!IMPORTANT]
> **Structured data ထည့်တာနဲ့ rich result ရမယ်လို့ အာမခံချက် မရှိပါဘူး။** Google က page အရည်အသွေး၊ ရှာတဲ့ query နဲ့ device ကို ကြည့်ပြီး ဆုံးဖြတ်ပါတယ်။ ပြီးတော့ structured data က **ranking ကို တိုက်ရိုက် မမြှင့်ပါဘူး**။ ရလဒ်ကို ပိုလှစေပြီး click ပိုရစေတာပါ။

### Google က ရပ်လိုက်တဲ့ rich result များ

Google က search result page ကို ရိုးရှင်းအောင် rich result အမျိုးအစား တချို့ကို တဖြည်းဖြည်း ဖြုတ်နေပါတယ်။

- **HowTo** rich result — 2023 မှာ ဖြုတ်ခဲ့တယ်
- **FAQ** rich result — 2023 မှာ အစိုးရနဲ့ ကျန်းမာရေး site တွေကိုပဲ ကန့်သတ်ပြီး 2026 မှာ လုံးဝ ဖြုတ်လိုက်ပြီ
- 2025 မှာ Course info, Claim review, Estimated salary, Learning video, Special announcement, Vehicle listing, Book actions စတာတွေ ထပ်ဖြုတ်ခဲ့တယ်

ဒီ type တွေက schema.org vocabulary အနေနဲ့ မှန်ကန်တုန်းပါပဲ။ ထည့်ထားလည်း ပြဿနာ မရှိပါဘူး။ ဒါပေမဲ့ Google ရလဒ်မှာ ထူးခြားတဲ့ ပုံစံနဲ့ မပြတော့ပါဘူး။ **Rich result ရဖို့ ထည့်မယ်ဆိုရင် Google ရဲ့ [Search Gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) မှာ လက်ရှိ support လုပ်တာကို အရင် စစ်ပါ။**

## Rich result မဟုတ်ပေမဲ့ အသုံးဝင်တဲ့ structured data

Rich result မထွက်တဲ့ schema တွေကလည်း Google ကို **entity** (လူ၊ အဖွဲ့အစည်း၊ အရာဝတ္ထု) တွေကို နားလည်စေပါတယ်။

### Organization

ကုမ္ပဏီ ဒါမှမဟုတ် အဖွဲ့အစည်းရဲ့ homepage မှာ:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#org",
  "name": "ရွှေမီးဖိုချောင်",
  "alternateName": "Shwe Kitchen",
  "url": "https://example.com/",
  "logo": "https://example.com/logo-512.png",
  "sameAs": [
    "https://www.facebook.com/example",
    "https://www.youtube.com/@example"
  ]
}
```

- `alternateName` — တခြား နာမည်တွေ (အင်္ဂလိပ်နာမည်၊ အတိုကောက်)
- `sameAs` — တရားဝင် social profile တွေ။ Google က "ဒီ Facebook page နဲ့ ဒီ website က entity တစ်ခုတည်းပါ" လို့ ချိတ်ဆက်နိုင်ပါတယ်။
- `@id` — entity ကို ID ပေးထားတာပါ။ တခြား schema တွေကနေ `{"@id": "https://example.com/#org"}` နဲ့ ပြန်ညွှန်းလို့ရပါတယ်။

### Person

ကိုယ်ရေးကိုယ်တာ site (portfolio, blog) တွေအတွက်:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://example.com/#person",
  "name": "Mg Mg",
  "alternateName": ["MgMg Dev", "မောင်မောင်"],
  "jobTitle": "Web Developer",
  "url": "https://example.com/",
  "sameAs": [
    "https://github.com/example",
    "https://www.linkedin.com/in/example"
  ]
}
```

ဒါက လူတစ်ယောက်ကို နာမည် အမျိုးမျိုး (အင်္ဂလိပ်၊ မြန်မာ၊ handle) နဲ့ ရှာတဲ့အခါ အလုပ်ဖြစ်ပါတယ်။

### WebSite

Homepage မှာ site name ကို ပြောပြဖို့:

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "ရွှေမီးဖိုချောင်",
  "alternateName": ["Shwe Kitchen", "example.com"],
  "url": "https://example.com/"
}
```

Google ရလဒ်မှာ URL အပေါ်က **site name** ကို ရွေးတဲ့အခါ ဒါကို ကြည့်ပါတယ်။

### BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "ပင်မ", "item": "https://example.com/" },
    { "@type": "ListItem", "position": 2, "name": "ချက်နည်းများ", "item": "https://example.com/recipes/" },
    { "@type": "ListItem", "position": 3, "name": "မုန့်ဟင်းခါး" }
  ]
}
```

## စည်းမျဉ်းများ: မလုပ်ရတာ

Google ရဲ့ structured data guideline တွေကို ချိုးဖောက်ရင် **manual action** (လက်နဲ့ ပြစ်ဒဏ်) ခံရနိုင်ပြီး site တစ်ခုလုံးရဲ့ rich result တွေ ပျောက်သွားနိုင်ပါတယ်။

- ❌ **Page ပေါ်မှာ မမြင်ရတဲ့ အချက်အလက်** ကို structured data ထဲ မထည့်ပါနဲ့။ Rating ၄.၉ လို့ ရေးထားရင် page ပေါ်မှာလည်း review တွေ ပြရပါမယ်။
- ❌ **မမှန်တဲ့ အချက်အလက်** မထည့်ပါနဲ့ (review အတု၊ ဈေးနှုန်း အတု)။
- ❌ ကိုယ့်ဆိုင်ကို ကိုယ် review ပေးတာ (**self-serving review**) ကို `LocalBusiness` / `Organization` မှာ မထည့်ပါနဲ့။
- ❌ Page အကြောင်းအရာနဲ့ မဆိုင်တဲ့ type မသုံးပါနဲ့ (blog post ကို `Product` လို့ မခေါ်ပါနဲ့)။
- ✅ Required property အားလုံး ထည့်ပါ၊ recommended property တွေကို ဖြစ်နိုင်သလောက် ထည့်ပါ။

## စစ်ဆေးနည်း

1. **[Rich Results Test](https://search.google.com/test/rich-results)** — URL ဒါမှမဟုတ် code ထည့်ပြီး Google က ဘယ် rich result ကို support လုပ်လဲ၊ error ရှိလား စစ်ပါတယ်။
2. **[Schema Markup Validator](https://validator.schema.org/)** — schema.org ရဲ့ တရားဝင် validator။ Rich result မဟုတ်တဲ့ type (Person, WebSite) တွေကိုပါ စစ်ပါတယ်။
3. **Search Console → Enhancements** — site တစ်ခုလုံးရဲ့ structured data error တွေကို ပြပါတယ်။

## Social preview နဲ့ structured data ဘာကွာလဲ

| | Open Graph (`og:*`) | Structured data (JSON-LD) |
|---|---|---|
| ဘယ်သူ ဖတ်လဲ | Facebook, Telegram, Viber, LinkedIn, X | Google, Bing |
| ရည်ရွယ်ချက် | Link share တဲ့အခါ card ပြဖို့ | Search engine ကို content နားလည်စေဖို့ |
| ပုံစံ | `<meta property>` | `<script type="application/ld+json">` |
| နှစ်ခုလုံး ထည့်သင့်လား | ✅ | ✅ |

## အနှစ်ချုပ်

- Structured data = page ရဲ့ အချက်အလက်ကို **schema.org** vocabulary နဲ့ **JSON-LD** ပုံစံ ထပ်ပြောတာ။
- Rich result ရနိုင်ပေမဲ့ **အာမခံချက် မရှိ**၊ ranking ကို **တိုက်ရိုက် မမြှင့်**ဘူး။
- Google support လုပ်တဲ့ type တွေ ပြောင်းနေတတ်လို့ **Search Gallery** ကို စစ်ပါ။
- `Organization` / `Person` + `sameAs` + `alternateName` က brand နာမည် ရှာတဲ့အခါ ကူညီတယ်။
- Page ပေါ်မှာ **မမြင်ရတာ**၊ **မမှန်တာ** ကို မထည့်ပါနဲ့။

## လေ့ကျင့်ခန်း

1. ကြိုက်တဲ့ online shop ရဲ့ product page တစ်ခုကို Rich Results Test မှာ ထည့်စစ်ပါ။ ဘယ် schema type တွေ တွေ့လဲ။
2. Wikipedia article တစ်ခုရဲ့ page source မှာ `application/ld+json` ကို ရှာကြည့်ပါ။ ဘာ type လဲ။
3. စိတ်ကူးယဉ် ဆိုင်တစ်ဆိုင်အတွက် `LocalBusiness` JSON-LD (နာမည်၊ လိပ်စာ၊ ဖုန်း၊ ဖွင့်ချိန်) ကို ရေးပြီး Schema Markup Validator နဲ့ စစ်ပါ။

## ကိုးကား

- [Introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) — Google Search Central
- [Structured data search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) — Google Search Central
- [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) — Google Search Central
- [Simplifying the search results page (Nov 2025)](https://developers.google.com/search/blog/2025/11/update-on-our-efforts) — Google Search Central Blog
- [schema.org](https://schema.org/)
