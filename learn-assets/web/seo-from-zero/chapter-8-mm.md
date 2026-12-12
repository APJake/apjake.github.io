---
title: "Setup လုပ်နည်း: Search Console ကနေ တိုင်းတာခြင်းအထိ"
---

## ဒီအခန်းမှာ

Website တစ်ခုကို Google မှာ ပေါ်အောင် **အဆင့်လိုက် setup** လုပ်ပါမယ်။ ဥပမာအဖြစ် `example.com` ဆိုတဲ့ static site တစ်ခုကို သုံးပါမယ်။

```text
အဆင့် ၀: မစခင် စစ်ဆေးရန်
အဆင့် ၁: Google Search Console မှာ site ထည့်ခြင်း
အဆင့် ၂: Sitemap submit လုပ်ခြင်း
အဆင့် ၃: URL Inspection နဲ့ index တောင်းဆိုခြင်း
အဆင့် ၄: Bing Webmaster Tools
အဆင့် ၅: Analytics
အဆင့် ၆: Report များ ဖတ်ခြင်း
အဆင့် ၇: အချိန်ဇယားနဲ့ မျှော်လင့်ချက်
```

## အဆင့် ၀: မစခင် စစ်ဆေးရန်

Site ကို Google ဆီ မပို့ခင် ဒါတွေ ပြီးပြီလား စစ်ပါ။

- [ ] Site က **HTTPS** နဲ့ ဖွင့်လို့ရတယ်
- [ ] `https://example.com/robots.txt` ရှိတယ်၊ အရေးကြီးတဲ့ page တွေကို `Disallow` မလုပ်ထားဘူး
- [ ] `https://example.com/sitemap.xml` ရှိတယ်၊ URL တွေ မှန်တယ်
- [ ] Page တိုင်းမှာ title, description, canonical ရှိတယ်
- [ ] Development တုန်းက ထည့်ထားတဲ့ `noindex` ကို ဖြုတ်ပြီးပြီ (ဒါ အဖြစ်များဆုံး အမှားပါ!)
- [ ] `www` နဲ့ `www` မပါတာ၊ `http` နဲ့ `https` ကို တစ်ခုတည်းဆီ redirect လုပ်ထားတယ်

> [!CAUTION]
> Site အသစ် launch လုပ်ပြီး လပေါင်းများစွာ Google မှာ မပေါ်တဲ့ အကြောင်းရင်း အဖြစ်များဆုံးက **staging/test တုန်းက ထည့်ထားခဲ့တဲ့ `noindex` ဒါမှမဟုတ် `Disallow: /` ကို production မှာ မေ့ကျန်ခဲ့တာ** ပါ။ WordPress မှာ **Settings → Reading → "Discourage search engines from indexing this site"** ကို အမှန်ခြစ် ဖြုတ်ထားလား စစ်ပါ။

## အဆင့် ၁: Google Search Console

**Google Search Console** က Google က site owner တွေကို အခမဲ့ ပေးတဲ့ tool ပါ။ Google က site ကို ဘယ်လို မြင်လဲ ပြပါတယ်။

1. [search.google.com/search-console](https://search.google.com/search-console) ကို Google account နဲ့ ဖွင့်ပါ။
2. **Add property** နှိပ်ပါ။ Property type နှစ်မျိုး ရှိပါတယ်။

| Type | ပါဝင်တာ | Verify နည်း |
|---|---|---|
| **Domain** (`example.com`) | `http`, `https`, `www`, subdomain အားလုံး | DNS TXT record ပဲ ရတယ် |
| **URL prefix** (`https://example.com/`) | အဲဒီ prefix နဲ့ စတဲ့ URL တွေပဲ | HTML file, HTML tag, Google Analytics, Tag Manager, DNS |

**Domain property ကို အကြံပြုပါတယ်။** Site တစ်ခုလုံးကို တစ်နေရာတည်းမှာ မြင်ရလို့ပါ။

### DNS နဲ့ verify လုပ်နည်း

1. Search Console က TXT record တစ်ခု ပေးပါမယ်: `google-site-verification=abc123...`
2. Domain ဝယ်ခဲ့တဲ့ နေရာ (Namecheap, GoDaddy, Cloudflare စသည်) ရဲ့ **DNS settings** ကို ဖွင့်ပါ။
3. **TXT record** အသစ် ထည့်ပါ။ Host/Name: `@`၊ Value: Google ပေးတဲ့ စာ။
4. Search Console မှာ **Verify** နှိပ်ပါ။ DNS ပြောင်းတာ ချက်ချင်း မသက်ရောက်ရင် မိနစ်ပိုင်း ဒါမှမဟုတ် နာရီပိုင်း စောင့်ပြီး ပြန်နှိပ်ပါ။

### HTML tag နဲ့ verify လုပ်နည်း (URL prefix)

DNS ကို မထိန်းနိုင်ရင် homepage ရဲ့ `<head>` ထဲမှာ:

```html
<meta name="google-site-verification" content="abc123...">
```

ဒီ tag ကို **ဖျက်မပစ်ပါနဲ့**။ ဖျက်လိုက်ရင် verify ပြန်ပျက်သွားပါတယ်။

> [!TIP]
> Verify မလုပ်ခင် data မရှိပါဘူး။ Verify လုပ်ပြီးမှ data စုဆောင်းတာ စပါတယ်။ Report တွေ ပြည့်ပြည့်စုံစုံ ပေါ်ဖို့ ရက်အနည်းငယ် ကြာပါတယ်။ ဒါကြောင့် site launch မလုပ်ခင်ကတည်းက (ဒါမှမဟုတ် အမြန်ဆုံး) verify လုပ်ထားပါ။

## အဆင့် ၂: Sitemap submit လုပ်ခြင်း

1. Search Console ဘယ်ဘက် menu → **Indexing → Sitemaps**
2. "Add a new sitemap" မှာ `sitemap.xml` ရိုက်ပြီး **Submit**
3. Status က **Success** ဖြစ်ရမယ်။ "Discovered URLs" မှာ URL အရေအတွက် ပေါ်လာပါမယ်။

| Status | အဓိပ္ပာယ် | လုပ်ရမှာ |
|---|---|---|
| Success | ဖတ်ပြီးပြီ | ဘာမှ မလုပ်ရ |
| Couldn't fetch | ဖတ်လို့ မရဘူး | URL မှန်လား၊ robots.txt က ပိတ်ထားလား၊ ခဏစောင့်ပြီး ပြန်စစ် |
| Has errors | XML format မှားနေတယ် | Error ကို နှိပ်ကြည့်ပြီး ပြင် |

**တစ်ခါပဲ submit လုပ်ဖို့ လိုပါတယ်။** Sitemap URL မပြောင်းသရွေ့ Google က ပုံမှန် ပြန်ဖတ်ပါတယ်။ Page အသစ် ထည့်တိုင်း ပြန် submit လုပ်ဖို့ မလိုပါဘူး။ Sitemap URL ပြောင်းသွားရင် (ဥပမာ domain ပြောင်းရင်) အသစ်ကို submit လုပ်ပါ။

## အဆင့် ၃: URL Inspection

**URL Inspection** tool က URL တစ်ခုချင်းကို Google က ဘယ်လို မြင်လဲ ပြပါတယ်။

1. Search Console အပေါ်ဆုံး search bar မှာ URL အပြည့် ထည့်ပါ: `https://example.com/recipes/mohinga/`
2. ရလဒ်:
   - **"URL is on Google"** ✅ — index ထဲ ရှိပြီ
   - **"URL is not on Google"** — index မဝင်သေး၊ အကြောင်းရင်း ပြပါမယ်
3. **Test live URL** — လက်ရှိ page ကို Google ချက်ချင်း ဖတ်ကြည့်ပြီး render ဖြစ်တဲ့ screenshot နဲ့ HTML ကို ပြပါတယ်။ JavaScript site တွေအတွက် content မြင်ရလား စစ်ဖို့ အသုံးဝင်ပါတယ်။
4. **Request indexing** — Google ကို "ဒီ page ကို မြန်မြန် ဖတ်ပေးပါ" လို့ တောင်းဆိုတာပါ။

> [!NOTE]
> **Request indexing** က တစ်ရက်ကို အကြိမ်ရေ ကန့်သတ်ချက် ရှိပါတယ်။ Page အသစ် အရေးကြီးတဲ့ တစ်ခု နှစ်ခု ဒါမှမဟုတ် ပြင်ပြီးသား page အတွက်ပဲ သုံးပါ။ ခဏခဏ နှိပ်လည်း ပိုမြန်မလာပါဘူး။ Index ဝင်မှာလည်း အာမခံချက် မရှိပါဘူး။ Page ထောင်ချီအတွက်ဆိုရင် sitemap ကို အားကိုးပါ။

## အဆင့် ၄: Bing Webmaster Tools

Bing ရလဒ်တွေကို Microsoft Edge, Windows search နဲ့ DuckDuckGo လို Bing ရဲ့ index ကို အစိတ်အပိုင်းအားဖြင့် သုံးတဲ့ service တွေမှာလည်း မြင်ရပါတယ်။ Setup က ၅ မိနစ်ပဲ ကြာပါတယ်။

1. [bing.com/webmasters](https://www.bing.com/webmasters) ကို ဖွင့်ပါ။
2. **"Import from Google Search Console"** ကို ရွေးပါ။ Google account နဲ့ ချိတ်ရင် site နဲ့ sitemap ကို အလိုလို ကူးယူပါတယ်။ Verify ပြန်လုပ်ဖို့ မလိုပါဘူး။

### IndexNow

**IndexNow** ဆိုတာ Bing, Yandex စတဲ့ search engine တွေက support လုပ်တဲ့ protocol ပါ။ Page အသစ်/ပြင်ပြီး page ကို ချက်ချင်း အကြောင်းကြားနိုင်ပါတယ်။ Google က IndexNow ကို **မသုံးပါဘူး**။ Cloudflare, WordPress plugin တချို့မှာ built-in ပါလို့ ဖွင့်ထားရုံပါပဲ။

## အဆင့် ၅: Analytics

Search Console က **Google ရလဒ်ထဲက** အချက်အလက် (ဘယ်နှခါ ပေါ်လဲ၊ ဘယ်နှခါ နှိပ်လဲ) ကို ပြပါတယ်။ **Site ထဲမှာ user တွေ ဘာလုပ်လဲ** ဆိုတာကိုတော့ analytics tool က ပြပါတယ်။

| Tool | ဈေး | မှတ်ချက် |
|---|---|---|
| **Google Analytics 4 (GA4)** | အခမဲ့ | အသုံးများဆုံး၊ Search Console နဲ့ ချိတ်လို့ရ |
| **Plausible, Fathom** | လစဉ်ကြေး | Cookie မလို၊ privacy-friendly |
| **Umami, Matomo** | Self-host ဆို အခမဲ့ | Open source |
| **Cloudflare Web Analytics** | အခမဲ့ | Cloudflare သုံးရင် အလွယ်ဆုံး |

GA4 သုံးရင် **Admin → Product links → Search Console links** မှာ ချိတ်ပါ။ GA4 ထဲမှာ Search Console data ကိုပါ မြင်ရပါမယ်။

> [!IMPORTANT]
> Analytics tool တွေက cookie နဲ့ ကိုယ်ရေးအချက်အလက် စုဆောင်းတတ်ပါတယ်။ ဥရောပ (GDPR) လို ဒေသက user တွေ ရှိရင် cookie consent banner နဲ့ privacy policy လိုအပ်ပါတယ်။

## အဆင့် ၆: Report များ ဖတ်ခြင်း

### Performance report

Search Console → **Performance → Search results**။ အရေးကြီးဆုံး report ပါ။

| Metric | အဓိပ္ပာယ် |
|---|---|
| **Impressions** | ရလဒ်ထဲမှာ ကိုယ့် page ပေါ်ခဲ့တဲ့ အကြိမ်ရေ |
| **Clicks** | နှိပ်ခဲ့တဲ့ အကြိမ်ရေ |
| **CTR** (Click-through rate) | Clicks ÷ Impressions |
| **Average position** | ရလဒ်ထဲမှာ ပျမ်းမျှ အဆင့် (1 = ထိပ်ဆုံး) |

**Tab တွေ:** Queries (ဘာစကားလုံးနဲ့ ရှာလဲ)၊ Pages၊ Countries၊ Devices၊ Search appearance၊ Dates။

**အသုံးဝင်တဲ့ ပုံစံတွေ:**

- **Impression များပြီး CTR နည်းတဲ့ page** → Title နဲ့ description ကို ပြင်ပါ။ ရလဒ်မှာ ပေါ်နေပေမဲ့ နှိပ်ချင်စရာ မကောင်းလို့ပါ။
- **Position 8–20 မှာ ရှိတဲ့ query** → နည်းနည်း ပြင်ရင် ပထမ စာမျက်နှာ ရောက်နိုင်တယ်။ Content ကို ပိုပြည့်စုံအောင် လုပ်ပါ။
- **မမျှော်လင့်တဲ့ query** → လူတွေ ဒီလို ရှာနေတာ မသိခဲ့ဘူး။ အဲဒီအတွက် content အသစ် ရေးပါ။

### Page indexing report

Search Console → **Indexing → Pages**။ Index ဝင်/မဝင် URL တွေနဲ့ အကြောင်းရင်းကို ပြပါတယ်။

| အကြောင်းရင်း | အဓိပ္ပာယ် | စိုးရိမ်ရလား |
|---|---|---|
| Excluded by 'noindex' tag | ကိုယ်တိုင် noindex ထည့်ထား | ရည်ရွယ်ချက်ရှိရှိဆို ❌ မစိုးရိမ်ရ |
| Page with redirect | Redirect ဖြစ်တဲ့ URL | ❌ ပုံမှန် |
| Alternate page with proper canonical tag | Canonical က တခြား URL ကို ညွှန်းထား | ❌ ပုံမှန် |
| Not found (404) | Page မရှိ | ဖျက်ထားတာဆို ❌။ ရှိသင့်တာဆို ✅ ပြင် |
| Duplicate, Google chose different canonical than user | Google က ကိုယ့် canonical နဲ့ မတူတာ ရွေးတယ် | ⚠️ Signal တွေ တစ်ညီတည်း ဖြစ်အောင် စစ် |
| Crawled – currently not indexed | ဖတ်ပြီး index မလုပ်သေး | ⚠️ Content ကို ပိုကောင်းအောင်/ပိုထူးခြားအောင် လုပ် |
| Discovered – currently not indexed | ရှိမှန်းသိ၊ မဖတ်ရသေး | ⚠️ Internal link ထပ်ထည့်၊ စောင့် |
| Server error (5xx) | Server ပြဿနာ | ✅ ချက်ချင်း ပြင် |

> [!TIP]
> Page အားလုံး index ဝင်ဖို့ မလိုပါဘူး။ "Not indexed" ဆိုတာ အမြဲ ပြဿနာ မဟုတ်ပါဘူး။ **Index ဝင်သင့်တဲ့ page** တွေ ဝင်မဝင်ကိုပဲ စစ်ပါ။

### တခြား report များ

- **Core Web Vitals** — phone နဲ့ desktop မှာ မြန်နှုန်း (အခန်း ၄)
- **HTTPS** — HTTPS မဟုတ်တဲ့ URL တွေ
- **Enhancements** — structured data error (အခန်း ၅)
- **Manual actions** — ပြစ်ဒဏ် (အခန်း ၆)
- **Links** — ဘယ် site တွေက ချိတ်ထားလဲ၊ internal link ဘယ်လောက်ရှိလဲ (အခန်း ၇)

## အဆင့် ၇: အချိန်ဇယားနဲ့ မျှော်လင့်ချက်

SEO က **စိတ်ရှည်ရတဲ့ အလုပ်** ပါ။ ပုံမှန် site အသစ် တစ်ခုအတွက် ခန့်မှန်း အချိန်ဇယား:

| အချိန် | ဖြစ်တတ်တာ |
|---|---|
| ရက်အနည်းငယ် – ၂ ပတ် | Homepage နဲ့ အရေးကြီး page တချို့ index ဝင် |
| ၁ – ၃ လ | Brand နာမည်နဲ့ ရှာရင် ပေါ်လာ၊ long-tail query တချို့မှာ ပေါ်စ |
| ၃ – ၆ လ | Content များလာရင် traffic စ တက် |
| ၆ – ၁၂ လ+ | ပြိုင်ဆိုင်မှု များတဲ့ keyword တွေမှာ အဆင့် တက်နိုင် |

ဒါက ခန့်မှန်းချက်ပါ။ Topic, ပြိုင်ဘက်, content အရည်အသွေးနဲ့ link ပေါ်မူတည်ပြီး အများကြီး ကွာနိုင်ပါတယ်။

### ပြောင်းလဲမှု လုပ်ပြီးရင်

- Title/description ပြောင်းရင် Google က page ကို ပြန်ဖတ်မှ ရလဒ်မှာ ပြောင်းပါမယ်။ **ရက်အနည်းငယ်ကနေ ပတ်အနည်းငယ်** ကြာနိုင်ပါတယ်။ အရေးကြီးတဲ့ page ဆို URL Inspection → Request indexing နဲ့ မြန်အောင် လုပ်နိုင်ပါတယ်။
- ပြောင်းလဲမှု တစ်ခုရဲ့ ရလဒ်ကို တိုင်းတာဖို့ **အနည်းဆုံး ၄ ပတ်** စောင့်ပြီး Performance report မှာ "Compare" နဲ့ မတိုင်ခင်/ပြီးနောက် နှိုင်းယှဉ်ပါ။
- တစ်ခါမှာ ပြောင်းလဲမှု အများကြီး မလုပ်ပါနဲ့။ ဘာကြောင့် ကောင်းလာ/ဆိုးလာလဲ မသိရတော့လို့ပါ။

## အနှစ်ချုပ် checklist

- [ ] Launch မလုပ်ခင် `noindex` / `Disallow: /` မကျန်ခဲ့ဘူးလား စစ်
- [ ] Search Console မှာ **Domain property** ထည့်ပြီး DNS နဲ့ verify
- [ ] Sitemap ကို **တစ်ခါ** submit
- [ ] Homepage နဲ့ အရေးကြီး page တွေကို URL Inspection → Request indexing
- [ ] Bing Webmaster Tools ကို Search Console ကနေ import
- [ ] Analytics ထည့် (Search Console နဲ့ ချိတ်)
- [ ] **လစဉ်** Performance နဲ့ Page indexing report ကို ကြည့်

## ကိုးကား

- [Search Console Help: Add a website property](https://support.google.com/webmasters/answer/34592) — Google
- [Verify your site ownership](https://support.google.com/webmasters/answer/9008080) — Google
- [Manage your sitemaps using the Sitemaps report](https://support.google.com/webmasters/answer/7451001) — Google
- [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) — Google
- [Page indexing report](https://support.google.com/webmasters/answer/7440203) — Google
- [Performance report (Search results)](https://support.google.com/webmasters/answer/7576553) — Google
- [Bing Webmaster Tools](https://www.bing.com/webmasters/about) — Microsoft
- [IndexNow](https://www.indexnow.org/)
