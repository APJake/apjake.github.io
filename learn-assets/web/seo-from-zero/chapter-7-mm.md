---
title: "Off-page SEO: Link, Brand နဲ့ Local"
---

## Off-page SEO ဆိုတာ

**Off-page SEO** ဆိုတာ ကိုယ့် site **အပြင်ဘက်** မှာ ဖြစ်နေတဲ့ signal တွေပါ။ တခြား site တွေက ကိုယ့်ကို link ချိတ်တာ၊ လူတွေက ကိုယ့် brand နာမည်နဲ့ ရှာတာ၊ Google Maps မှာ ကိုယ့်ဆိုင် ပေါ်တာ စတာတွေပါ။

## ၁။ Backlink

**Backlink** (inbound link) ဆိုတာ တခြား site တစ်ခုကနေ ကိုယ့် site ကို ချိတ်ထားတဲ့ link ပါ။

### ဘာကြောင့် အရေးကြီးလဲ

Google ရဲ့ မူလ algorithm **PageRank** (1998) ရဲ့ အယူအဆက ရိုးရှင်းပါတယ်။ **Link တစ်ခုက မဲ တစ်မဲ လိုပါပဲ**။ Page ကောင်းတွေက ညွှန်းထားတဲ့ page က ကောင်းတဲ့ page ဖြစ်နိုင်ခြေ များပါတယ်။

ဒီနေ့ Google က signal ရာချီ သုံးပေမဲ့ link တွေက အရေးကြီးတုန်းပါ။ ဒါပေမဲ့ **အရေအတွက် ထက် အရည်အသွေး** က အများကြီး ပိုအရေးကြီးပါတယ်။

| ✅ Link ကောင်း | ❌ Link မကောင်း |
|---|---|
| Topic တူ site ကနေ (ဟင်းချက် blog ကနေ ဟင်းချက် site) | မဆိုင်တဲ့ site ကနေ (casino site ကနေ ဟင်းချက် site) |
| စာထဲမှာ သဘာဝကျကျ ညွှန်းထားတာ | Footer ထဲမှာ link ၁၀၀ ခု စုထားတာ |
| ယုံကြည်ရတဲ့ site (သတင်း၊ တက္ကသိုလ်၊ အစိုးရ) | Link farm, PBN (private blog network) |
| ဖတ်သူ နှိပ်ချင်လို့ ထည့်ထားတာ | ပိုက်ဆံပေး ဝယ်ထားတာ |

### Link attribute များ

```html
<!-- ပုံမှန် link: ranking signal ပေးတယ် -->
<a href="https://example.com/">ရွှေမီးဖိုချောင်</a>

<!-- ပိုက်ဆံပေးထားတဲ့/ကြော်ငြာ link -->
<a href="https://example.com/" rel="sponsored">...</a>

<!-- User တွေ ရေးတဲ့ link (comment, forum) -->
<a href="https://example.com/" rel="ugc">...</a>

<!-- "ဒီ link ကို အာမခံမပေးဘူး" -->
<a href="https://example.com/" rel="nofollow">...</a>
```

> [!WARNING]
> Link ဝယ်တာ၊ "link ချင်းလဲမယ်" လို့ ညှိတာ၊ link ပါတဲ့ guest post တွေကို အစုလိုက် ရေးတာ — ဒါတွေက Google ရဲ့ **link spam** policy ကို ချိုးဖောက်ပါတယ်။ ပိုက်ဆံပေး link ဆိုရင် `rel="sponsored"` ထည့်ရပါမယ်။

### Link ကောင်းကောင်း ဘယ်လို ရမလဲ

အကောင်းဆုံးနည်းက **link ချိတ်ချင်စရာ content** ကို ရေးတာပါ။ ဒါကို **"link earning"** လို့ ခေါ်ပါတယ်။

1. **ကိုယ်ပိုင် data/သုတေသန:** "ရန်ကုန်မြို့ နယ်အလိုက် အိမ်ငှားခ ၂၀၂၆" လို ဇယား/ခွဲခြမ်းစိတ်ဖြာချက်က သတင်း site တွေ ကိုးကားကြပါတယ်။
2. **အသုံးဝင်တဲ့ tool:** Unicode/Zawgyi converter, ငွေလဲနှုန်း calculator လို tool တွေကို လူတွေ ညွှန်းကြပါတယ်။
3. **အပြည့်စုံဆုံး guide:** မြန်မာလို မရှိသေးတဲ့ topic ကို အပြည့်စုံ ရေးထားရင် ကျောင်းသားတွေ၊ blog တွေ ညွှန်းကြပါတယ်။
4. **Community ထဲ ပါဝင်ပါ:** Open source project, meetup, conference မှာ ပါဝင်ရင် အဲဒီ site တွေက ကိုယ့်ကို ချိတ်ကြပါတယ်။
5. **Link မပါတဲ့ ဖော်ပြချက် ရှာပါ:** သတင်းထဲမှာ ကိုယ့် brand နာမည် ပါပေမဲ့ link မပါရင် ယဉ်ကျေးစွာ link ထည့်ပေးဖို့ တောင်းဆိုနိုင်ပါတယ်။

**Real-world ဥပမာ:** **python.org** က backlink အများဆုံး site တွေထဲ ပါပါတယ်။ Link ဝယ်လို့ မဟုတ်ပါဘူး။ Python ကို သုံးတဲ့ tutorial, စာအုပ်၊ တက္ကသိုလ် သင်ခန်းစာ သန်းချီက download page နဲ့ documentation ကို ညွှန်းရလို့ပါ။ **အသုံးဝင်ရင် link က အလိုလို လာပါတယ်။**

## ၂။ Brand နဲ့ entity

ကိုယ့် brand နာမည်ကို ရှာတဲ့သူ (**branded search**) တွေ ပိုများလာရင် Google က အဲဒီ brand ကို ပိုသိလာပါတယ်။

### Knowledge Panel

Wikipedia လို site တွေမှာ အချက်အလက် ရှိတဲ့ လူ၊ ကုမ္ပဏီ၊ နေရာတွေအတွက် Google က ညာဘက် (phone မှာ အပေါ်) မှာ **Knowledge Panel** ပြပါတယ်။ ဒါက Google ရဲ့ **Knowledge Graph** (entity တွေရဲ့ database) ကနေ လာတာပါ။

Knowledge Graph ထဲ ရောက်ဖို့ တိုက်ရိုက် submit လုပ်လို့ မရပါဘူး။ ဒါပေမဲ့:

- ကိုယ့် site မှာ `Organization` ဒါမှမဟုတ် `Person` structured data နဲ့ `sameAs` ထည့်ပါ (အခန်း ၅)။
- Social profile တွေ (Facebook, LinkedIn, GitHub, YouTube) မှာ **နာမည်၊ logo၊ ဖော်ပြချက် တစ်ညီတည်း** ထားပါ။
- Profile တွေကနေ website ကို ပြန်ချိတ်ပါ။
- Knowledge Panel ပေါ်လာရင် "Claim this knowledge panel" နဲ့ ကိုယ်ပိုင်အဖြစ် verify လုပ်ပြီး ပြင်ဆင်ချက် အကြံပြုလို့ရပါတယ်။

### နာမည် တစ်ညီတည်း ဖြစ်ပါစေ

မြန်မာနာမည်တွေက ရောမစာလုံးနဲ့ ရေးရင် ပုံစံ အမျိုးမျိုး ဖြစ်တတ်ပါတယ် ("Aung", "Aong"၊ "Kyaw", "Kyawt")။ **အဓိက ပုံစံ တစ်ခုကို ရွေးပြီး နေရာတိုင်းမှာ အဲဒါကိုပဲ သုံးပါ။** တခြား ပုံစံတွေနဲ့ မြန်မာစာ နာမည်ကို `alternateName` မှာ ထည့်ပါ။

## ၃။ Local SEO

ဆိုင်၊ စားသောက်ဆိုင်၊ ဆေးခန်း၊ ဝန်ဆောင်မှု လုပ်ငန်းလို **နေရာ တစ်ခုမှာ ရှိတဲ့** လုပ်ငန်းတွေအတွက် **local SEO** က အရေးအကြီးဆုံးပါ။

"လက်ဖက်ရည်ဆိုင် အနီး" လို့ ရှာရင် Google Maps နဲ့ ဆိုင် ၃ ဆိုင်ပါတဲ့ **Local Pack** ပေါ်လာပါတယ်။ အဲဒီမှာ ပေါ်ဖို့:

### Google Business Profile

1. [business.google.com](https://business.google.com/) မှာ ဆိုင်ကို ထည့်ပါ ဒါမှမဟုတ် ရှိပြီးသားကို claim လုပ်ပါ။
2. **Verify** လုပ်ပါ (ဖုန်း၊ email, video, စာတိုက် စသည်ဖြင့် Google က ရွေးပေးတဲ့ နည်း)။
3. အချက်အလက် **အပြည့်အစုံ** ဖြည့်ပါ။ Category, ဖွင့်ချိန်၊ ဖုန်း၊ website, ဓာတ်ပုံ၊ menu။
4. **Review** တွေကို ပြန်ဖြေပါ (ကောင်းတာရော ဆိုးတာရော)။
5. ပိတ်ရက်၊ အထူး ဖွင့်ချိန်တွေကို update လုပ်ပါ။

### NAP consistency

**NAP** = **N**ame, **A**ddress, **P**hone။ ဆိုင်နာမည်၊ လိပ်စာ၊ ဖုန်းနံပါတ်ကို website, Google Business Profile, Facebook page, directory တွေ အားလုံးမှာ **တစ်ထပ်တည်း** ရေးပါ။

| ❌ မညီ | ✅ ညီ |
|---|---|
| Website: "ရွှေလက်ဖက်ရည်၊ အမှတ် ၁၂" | နေရာတိုင်း: "ရွှေလက်ဖက်ရည်၊ အမှတ် ၁၂၊ ဗိုလ်တထောင်လမ်း၊ ဗိုလ်တထောင်မြို့နယ်၊ ရန်ကုန်" |
| Facebook: "Shwe Tea Shop, No.12 BTH" | |
| Maps: "Shwe Laphet Yay" | |

### Website မှာ

- `LocalBusiness` structured data ထည့်ပါ (နာမည်၊ လိပ်စာ၊ ဖုန်း၊ ဖွင့်ချိန်၊ geo coordinates)။
- **Contact/လမ်းညွှန် page** မှာ လိပ်စာ အပြည့်၊ Google Maps embed, ဖုန်းကို `tel:` link နဲ့ ထားပါ။
- ဆိုင်ခွဲ အများကြီး ရှိရင် ဆိုင်ခွဲ တစ်ခုချင်းအတွက် **သီးသန့် page** (မတူတဲ့ content နဲ့) လုပ်ပါ။

## ၄။ Social media

Facebook like, share အရေအတွက်က Google ranking ကို **တိုက်ရိုက် မထိခိုက်ပါဘူး**။ ဒါပေမဲ့:

- Content ကို လူမြင်အောင် ဖြန့်ပေးတယ်။ မြင်တဲ့သူတွေထဲက တချို့က blog, သတင်း site တွေမှာ link ချိတ်ပေးတယ်။
- Brand နာမည်ကို လူသိများစေတယ် → branded search တက်တယ်။
- Social profile တွေက ကိုယ်တိုင် Google ရလဒ်မှာ ပေါ်တယ် (brand နာမည် ရှာရင် website, Facebook, LinkedIn page တွေ အစီအစဉ်လိုက်)။

မြန်မာနိုင်ငံမှာ Facebook က အဓိက ဆက်သွယ်ရေး platform ဖြစ်လို့ **Facebook page မှာ website link ထည့်ထားပြီး website မှာလည်း Facebook page ကို ပြန်ချိတ်ထားတာ** ကောင်းပါတယ်။

## အနှစ်ချုပ်

- **Backlink** က အရေးကြီးတုန်း၊ ဒါပေမဲ့ **အရည်အသွေး > အရေအတွက်**။ Link ဝယ်တာ spam ပါ။
- အကောင်းဆုံး link strategy = **link ချိတ်ချင်စရာ content** (data, tool, guide)။
- **Brand/entity:** နာမည် တစ်ညီတည်း၊ `sameAs`၊ social profile တွေ ချိတ်ဆက်ထား။
- **Local SEO:** Google Business Profile ကို အပြည့်ဖြည့်၊ **NAP** တစ်ညီတည်း၊ review တွေ ပြန်ဖြေ။
- Social signal က တိုက်ရိုက် ranking factor မဟုတ်ပေမဲ့ brand နဲ့ link ကို ကူညီတယ်။

## လေ့ကျင့်ခန်း

1. ကြိုက်တဲ့ ကုမ္ပဏီ ဒါမှမဟုတ် အဖွဲ့အစည်း နာမည်ကို Google မှာ ရှာပါ။ Knowledge Panel ပေါ်လား။ ဘယ်ကနေ အချက်အလက် ယူထားလဲ (Wikipedia link ပါလား)။
2. သင့်အနီးက ဆိုင်တစ်ဆိုင်ကို Google Maps မှာ ရှာပါ။ Business Profile ပြည့်စုံလား။ ဘာ လိုနေလဲ။
3. "ဘယ်လို content မျိုးဆိုရင် သင် link ချိတ်ပေးချင်လဲ" — စာရင်း ၅ ခု ရေးပါ။

## ကိုးကား

- [Link spam](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) — Google Search Central
- [Qualify your outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) — Google Search Central
- [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization) — Google Search Central
- [Tips to improve your local ranking on Google](https://support.google.com/business/answer/7091) — Google Business Profile Help
- [About knowledge panels](https://support.google.com/knowledgepanel/answer/9163198) — Google Help
