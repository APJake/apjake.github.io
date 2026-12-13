---
title: "Checklist နဲ့ အထင်လွဲမှုများ"
---

## ဒီအခန်းမှာ

အခန်း ၁–၈ မှာ သင်ခဲ့တာတွေကို **လက်တွေ့ သုံးလို့ရတဲ့ checklist** အဖြစ် စုထားပါတယ်။ ပြီးတော့ SEO အကြောင်း အဖြစ်များတဲ့ **အထင်လွဲမှုတွေ** ကို ရှင်းပြပါမယ်။

## Site အသစ် launch checklist

### Technical (အခန်း ၄)

- [ ] HTTPS၊ `http` → `https` redirect
- [ ] `www` / `www` မပါ — တစ်ခုတည်းကို ရွေးပြီး ကျန်တာကို 301 redirect
- [ ] `robots.txt` ရှိတယ်၊ `Sitemap:` line ပါတယ်၊ အရေးကြီး page တွေ မပိတ်ထားဘူး
- [ ] `sitemap.xml` ကို build/deploy တိုင်း **အလိုအလျောက်** ထုတ်တယ်
- [ ] Sitemap ထဲမှာ canonical URL တွေပဲ ပါတယ် (redirect, noindex, 404 မပါ)
- [ ] Page တိုင်းမှာ self-referencing canonical
- [ ] Staging ကနေ ကျန်ခဲ့တဲ့ `noindex` မရှိဘူး
- [ ] မရှိတဲ့ page က `404` status ပြန်တယ် (soft 404 မဟုတ်)
- [ ] ဘာသာ version တွေ ရှိရင် hreflang (မြန်မာ = `my`) အပြန်အလှန်
- [ ] Phone မှာ ဖတ်ရလွယ်တယ်၊ viewport meta ပါတယ်
- [ ] PageSpeed Insights: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1
- [ ] အဓိက content က HTML ထဲမှာ ပါတယ် (View Page Source နဲ့ စစ်)
- [ ] Link တွေက `<a href>` နဲ့

### On-page (အခန်း ၂၊ ၃)

- [ ] Page တိုင်းမှာ မတူတဲ့ `<title>` (topic ရှေ့၊ brand နောက်)
- [ ] Page တိုင်းမှာ မတူတဲ့ meta description
- [ ] `<h1>` တစ်ခု၊ heading အဆင့် မှန်
- [ ] URL တိုတို၊ စာလုံးသေး၊ hyphen
- [ ] ပုံတိုင်းမှာ alt text ဒါမှမဟုတ် `alt=""`၊ width/height၊ ချုံ့ထား
- [ ] Internal link တွေ၊ orphan page မရှိ
- [ ] `<html lang>` မှန် (မြန်မာဆို `my`)၊ UTF-8၊ Myanmar Unicode
- [ ] Open Graph + share ပုံ (1200 × 630)

### Structured data (အခန်း ၅)

- [ ] Homepage မှာ `Organization` ဒါမှမဟုတ် `Person` + `sameAs` + `alternateName`
- [ ] Homepage မှာ `WebSite`
- [ ] Content type နဲ့ ကိုက်တဲ့ schema (Article, Product, Recipe, Event...)
- [ ] Rich Results Test နဲ့ Schema Markup Validator မှာ error မရှိ
- [ ] Page ပေါ်မှာ မမြင်ရတဲ့/မမှန်တဲ့ data မထည့်ထား

### Content (အခန်း ၆)

- [ ] Page တိုင်းက intent တစ်ခုကို ပြည့်ပြည့်စုံစုံ ဖြေတယ်
- [ ] ဘယ်သူ ရေးလဲ၊ About page၊ ဆက်သွယ်ရန်
- [ ] ရက်စွဲ၊ ကိုးကားချက်
- [ ] Keyword stuffing, hidden text မရှိ

### Setup (အခန်း ၇၊ ၈)

- [ ] Search Console (Domain property) verify ပြီး
- [ ] Sitemap submit ပြီး
- [ ] Bing Webmaster Tools
- [ ] Analytics
- [ ] Social profile တွေမှာ website link၊ နာမည် တစ်ညီတည်း
- [ ] ဆိုင်/လုပ်ငန်းဆို Google Business Profile, NAP တစ်ညီတည်း

## Page အသစ် publish checklist

Site ရှိပြီးသားမှာ page အသစ် တစ်ခု ထည့်တိုင်း:

- [ ] Keyword/intent ကို ရွေးပြီး တခြား page နဲ့ မထပ်ဘူး (cannibalization မဖြစ်)
- [ ] Title, description, h1, URL
- [ ] ပုံ alt text
- [ ] Site ထဲက သက်ဆိုင်တဲ့ page **၂–၃ ခု** ကနေ ဒီ page ကို link ချိတ်
- [ ] Structured data (လိုရင်)
- [ ] Sitemap ထဲ ပါလား (အလိုအလျောက်ဆို စစ်ရုံပဲ)
- [ ] အရေးကြီးရင် URL Inspection → Request indexing

## လစဉ် စစ်ဆေးရန်

- [ ] Search Console → Performance: clicks/impressions အပြောင်းအလဲ၊ CTR နည်းတဲ့ page
- [ ] Page indexing: index ဝင်သင့်ပြီး မဝင်တဲ့ page
- [ ] Core Web Vitals: "Poor" URL အသစ်
- [ ] Manual actions / Security issues: ဘာမှ မရှိဘူးလား
- [ ] ဟောင်းသွားတဲ့ content ကို update

## အထင်လွဲမှုများ

### ❌ "`<meta name="keywords">` ထည့်ရမယ်"

Google က `meta keywords` tag ကို **2009 ကတည်းက** ranking မှာ မသုံးတော့ကြောင်း တရားဝင် ကြေညာခဲ့ပါတယ်။ ထည့်ထားလည်း အကျိုးမရှိပါဘူး။ ပြိုင်ဘက်တွေကို ကိုယ့် keyword strategy ပြပေးလိုက်သလိုပဲ ဖြစ်ပါတယ်။

### ❌ "Sitemap ကို နေ့တိုင်း ပြန် submit လုပ်ရမယ်"

တစ်ခါ submit လုပ်ရုံပါပဲ။ URL တူနေသရွေ့ Google က အလိုလို ပြန်ဖတ်ပါတယ်။ ပြန်နှိပ်လည်း ပိုမြန်မလာပါဘူး။

### ❌ "Request indexing ကို ခဏခဏ နှိပ်ရင် ပိုမြန်တယ်"

မမြန်ပါဘူး။ တစ်ကြိမ် တောင်းဆိုရုံနဲ့ queue ထဲ ရောက်ပါပြီ။ ကန့်သတ်ချက်လည်း ရှိပါတယ်။

### ❌ "Page မှာ keyword ကို ၂–၃% ပါရမယ် (keyword density)"

Google က keyword density ကို ranking factor အဖြစ် မသုံးပါဘူး။ ခေတ်မီ search engine တွေက စကားလုံးတွေ ရေတွက်တာ မဟုတ်ဘဲ **အဓိပ္ပာယ်ကို နားလည်**ပါတယ်။ သဘာဝကျကျ ရေးပါ။

### ❌ "စာလုံး ၂၀၀၀ ကျော်မှ rank ရမယ်"

Word count က ranking factor မဟုတ်ပါဘူး။ "ရန်ကုန် အချိန် ဘယ်နှနာရီလဲ" ဆိုတဲ့ မေးခွန်းကို စာလုံး ၂၀၀၀ နဲ့ ဖြေရင် ပိုဆိုးပါတယ်။ **မေးခွန်းကို ဖြေဖို့ လိုသလောက်** ရေးပါ။

### ❌ "Domain နာမည်ထဲ keyword ပါရမယ်" (`best-tea-shop-yangon.com`)

Exact-match domain ရဲ့ အားသာချက်ကို Google က 2012 မှာ လျှော့ချခဲ့ပါတယ်။ မှတ်မိလွယ်တဲ့ **brand နာမည်** က ပိုကောင်းပါတယ်။ Wikipedia, Python, MDN — ဘယ်ဟာမှ keyword domain မဟုတ်ပါဘူး။

### ❌ "Structured data ထည့်ရင် ranking တက်မယ်"

Structured data က **rich result** ရဖို့ ကူညီပြီး Google ကို content နားလည်စေပါတယ်။ Ranking ကို တိုက်ရိုက် မမြှင့်ပါဘူး။ (အခန်း ၅)

### ❌ "Backlink များလေ ကောင်းလေ"

Link ၁၀၀၀ ဝယ်တာထက် ယုံကြည်ရတဲ့ site **တစ်ခု** က သဘာဝကျကျ ညွှန်းတာ ပိုတန်ဖိုးရှိပါတယ်။ Link ဝယ်တာက spam ပါ။ (အခန်း ၇)

### ❌ "Facebook like များရင် Google ranking တက်မယ်"

Social signal က Google ရဲ့ တိုက်ရိုက် ranking factor မဟုတ်ပါဘူး။ ဒါပေမဲ့ content ကို ဖြန့်ဝေပေးလို့ link ရလာစေနိုင်ပါတယ်။

### ❌ "Google Ads ပေးရင် organic ranking တက်မယ်"

Google Ads နဲ့ organic ranking က **လုံးဝ သီးခြား** system ပါ။ Ads ပေးတာက organic ranking ကို မထိခိုက်ပါဘူး။

### ❌ "AI ရလဒ်တွေအတွက် SEO အသစ် (GEO/AEO) လုပ်ရမယ်"

Google ရဲ့ လမ်းညွှန်ချက်အရ AI Overviews / AI Mode မှာ ပေါ်ဖို့ **ထူးခြားတဲ့ optimization မလိုပါဘူး**။ အခြေခံ SEO ကောင်းကောင်းနဲ့ အရည်အသွေးကောင်းတဲ့ content က AI ရလဒ်တွေအတွက်လည်း အလုပ်ဖြစ်ပါတယ်။ "AI အတွက် အထူး file" ဆိုပြီး ရောင်းတဲ့ ဝန်ဆောင်မှုတွေကို သတိထားပါ။

### ❌ "SEO က တစ်ခါလုပ်ရင် ပြီးပြီ"

Content ဟောင်းသွားတယ်၊ ပြိုင်ဘက် အသစ်တွေ လာတယ်၊ Google update လုပ်တယ်၊ site မှာ bug အသစ်တွေ ဖြစ်တယ်။ SEO က **ဥယျာဉ်စိုက်တာ** နဲ့ တူပါတယ်။ ပုံမှန် ရေလောင်း၊ ပေါင်းနုတ်ရပါတယ်။

### ❌ "SEO agency က Google #1 ကို အာမခံတယ်"

Google ကိုယ်တိုင်က **ဘယ်သူ့ကိုမှ ranking အာမခံမပေးပါဘူး**။ ဒီလို အာမခံချက် ပေးတဲ့သူတွေက spam နည်းလမ်း (link ဝယ်တာ စသည်) သုံးတတ်ပြီး site ကို ပြစ်ဒဏ် ခံရစေနိုင်ပါတယ်။ Google ရဲ့ ["Do you need an SEO?"](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) page မှာ ရှောင်ရမယ့် သတိပေးချက်တွေ ဖတ်ကြည့်ပါ။

## နောက်ထပ် လေ့လာရန်

ဒီ series ပြီးသွားရင် ဆက်လေ့လာဖို့:

| Resource | ဘာလဲ |
|---|---|
| [Google Search Central](https://developers.google.com/search) | Google ရဲ့ တရားဝင် documentation, blog။ အမှန်ကန်ဆုံး source |
| [Google Search Central YouTube](https://www.youtube.com/@GoogleSearchCentral) | Google ဝန်ထမ်းတွေရဲ့ video ရှင်းပြချက် |
| [web.dev](https://web.dev/) | Performance, Core Web Vitals, accessibility |
| [schema.org](https://schema.org/) | Structured data vocabulary အပြည့်အစုံ |
| [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) | Bing ရဲ့ လမ်းညွှန်ချက် |
| [MDN Web Docs](https://developer.mozilla.org/) | HTML, meta tag တွေရဲ့ reference |

## နောက်ဆုံး အကြံပြုချက်

SEO ကို ရှုပ်ထွေးစေတဲ့ အကြံဉာဏ်တွေ အများကြီး ရှိပေမဲ့ အနှစ်ချုပ်က ရိုးရှင်းပါတယ်။

1. **လူတွေ ရှာနေတဲ့ မေးခွန်းကို** (အခန်း ၂)
2. **အကောင်းဆုံး ဖြေပေးတဲ့ content ရေးပါ** (အခန်း ၆)
3. **Google ဖတ်လို့ရ၊ နားလည်လို့ရအောင် လုပ်ပါ** (အခန်း ၃၊ ၄၊ ၅)
4. **တိုင်းတာပြီး တဖြည်းဖြည်း ပြင်ပါ** (အခန်း ၈)

Google ရဲ့ ရည်ရွယ်ချက်နဲ့ ကိုယ့်ရည်ရွယ်ချက် တစ်ထပ်တည်း ဖြစ်တဲ့အခါ ("ရှာတဲ့သူကို ကူညီဖို့") SEO က အလိုလို ကောင်းလာပါတယ်။

## ကိုးကား

- [Google does not use the keywords meta tag in web ranking (2009)](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag) — Google Search Central Blog
- [Do you need an SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) — Google Search Central
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) — Google Search Central
- [Search Engine Optimization (SEO) Starter Guide — myths](https://developers.google.com/search/docs/fundamentals/seo-starter-guide#things-we-believe-you-shouldnt-focus-on) — Google Search Central
