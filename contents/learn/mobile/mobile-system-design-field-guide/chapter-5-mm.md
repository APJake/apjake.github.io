---
title: "၅။ Behavior၊ Integration နဲ့ Device Tests"
---

QA က “Refresh error ဖြစ်ရင် အရင် board ပျောက်တယ်” လို့ တင်ထားတယ်။ Repository ကို fake တစ်ခုလုံး အစားထိုးပြီး test လုပ်ရင် View က error ပြတဲ့ပုံ စမ်းလို့ရတယ်။ Repository ထဲက actual fallback code အလုပ်လုပ်မလုပ်ကို သိချင်ရင် clock နဲ့ network adapter ကို အစားထိုးပြီး repository အစစ်ကို ဖြတ်စမ်းပါမယ်။ **Test boundary** က ဘယ်အပိုင်းထိ အစစ်သုံးမယ်၊ ဘယ်နေရာကနေ အစားထိုးမယ်ဆိုတဲ့ နယ်နိမိတ်ပါ။

## အသုံးဝင်တဲ့ Tests ကို ရွေးပါ

| Level | စမ်းသည့် behavior | အစားထိုးသည့်အပိုင်း |
| --- | --- | --- |
| Unit | Prediction သက်တမ်း ၉၀ စက္ကန့် boundary | Clock တန်ဖိုးကို input အဖြစ် ပေး |
| Feature integration | Cache online update နှင့် timeout fallback | Clock၊ HTTP source နှင့် storage adapter |
| Widget / Component | Ready state မှာ timestamp နဲ့ retry action ပြမှု | Controller ဆီက UI state |
| Device / end-to-end | Link ကနေ cold start လုပ်၊ board ဖွင့်၊ back လုပ် | Test backend နှင့် သတ်မှတ်ထားသော fixture data |

**Fake** ဆိုတာ memory cache လို အပြုအမူသေးသေး ပါတဲ့ test implementation ပါ။ **Stub** က သတ်မှတ်ထားတဲ့ response ကို ပြန်ပေးတာပါ။ **Spy** က ဘာခေါ်သွားသလဲ မှတ်ထားပြီး test က စစ်နိုင်တယ်။ `Refresh` ကို ထပ်နှိပ်လို့ request နှစ်ခါ မထွက်သင့်တဲ့ behavior ကို စမ်းရင် spy နဲ့ request count စစ်နိုင်ပါတယ်။ Test တိုင်းမှာ method အတွင်းပိုင်း call order အားလုံး ချုပ်ထားရင် refactor လုပ်တဲ့အခါ result တူနေသေးသော်လည်း test ပျက်တတ်တယ်။ Observable data နဲ့ outcomes ကို အရင်စစ်ပါ။

## Fixture တစ်ခုကနေ အလွှာများစွာ စမ်းကြည့်ပါ

**Fixture** က test ထဲမှာ ကြိုတင်ပြင်ထားတဲ့ input ပါ။ `S42` အတွက် `Route 12` prediction ကို 08:10:00 တွင် တွက်ခဲ့တယ်လို့ သတ်မှတ်ပါ။ `Route 7` မှာ schedule ပဲ ရှိတယ်လို့ သတ်မှတ်ပါ။ ဒီ fixture တစ်ခုတည်းနဲ့ စာသားမြင်ရမှု၊ timestamp နဲ့ cache behavior ကို ချိတ်နိုင်ပါတယ်။

1. `S42` board ကို 08:10:00 မှာ ဖွင့်ပါ။ Source က data ကို ပေးနိုင်လို့ Route 12 မှာ `Live` ပေါ်ပြီး Route 7 မှာ `Scheduled` ပေါ်ရမယ်။
2. Snapshot ရပြီးနောက် clock ကို 08:11:30 သို့ ရွှေ့ပါ။ သတ်မှတ်ထားတဲ့ policy အရ ၉၀ စက္ကန့်တိတိကို fresh အဖြစ် ယူပါ။ 08:11:31 ရောက်ရင် stale ဖြစ်ရမယ်။
3. Network adapter ကို timeout ပြန်အောင်ထားပြီး refresh လုပ်ပါ။ Cached board မပျောက်သင့်ပါဘူး။ Timestamp မပြောင်းသင့်ပါဘူး။
4. Cache ကို အလွတ်နဲ့ ပြန်စပါ။ Timeout အတူတူဖြစ်ပေမယ့် အခု `Could not load` နဲ့ `Retry` ပေါ်ရမယ်။
5. `Retry` မှာ success ရအောင် response ပြောင်းပါ။ Error UI ကနေ board ပြန်ရလာကြောင်း စစ်ပါ။

**Contract test** က data ရင်းမြစ်နှစ်ဘက် သဘောတူထားတဲ့ ပုံစံကို စစ်တာပါ။ ဥပမာ API က `observed_at` မပါရင် decoder ဘာလုပ်မလဲ၊ empty array နဲ့ malformed payload ကို ခွဲနိုင်လား စမ်းပါ။ Unit test မှာ fake model ကို တိုက်ရိုက် ပေးထားရင် JSON field နာမည်လွဲတာ မမိနိုင်ပါဘူး။ Adapter test မှာ JSON fixture ကို ဖြတ်လိုက်မှ data shape မှားတာ စစ်မိပါတယ်။

## Flaky Tests ကို ပြင်ပါ

**Flaky test** က code မပြောင်းဘဲ တစ်ခါအောင် တစ်ခါကျတဲ့ test ပါ။ `500 ms` စောင့်ပြီး screen ရောက်မယ်လို့ ခန့်မှန်းတာအစား test အတွင်းမှာ request ကို ပြီးအောင် ထိန်းပြီး state ပြောင်းလာတာကို စောင့်ပါ။ နာရီကို manual ပေးပါ။ Real network နဲ့စမ်းဖို့လိုတဲ့ smoke test ကို သီးခြားသတ်မှတ်ပြီး setup နဲ့ timeout ကို ဖော်ပြပါ။ Test တွေကို စိတ်ချရစေဖို့ case တစ်ခုစီက cache ကို ကိုယ်တိုင် ပြင်ပြီး test အဟောင်းရဲ့ data ပေါ် မမှီခိုပါစေနဲ့။

**မေးခွန်း။** Test က timeout ဖြစ်တဲ့အချိန် `200` မရတာကိုပဲ စစ်ရင် လုံလောက်လား။

**အဖြေ။** User အတွက် အသုံးဝင်တဲ့ ရလဒ်ကိုပါ စစ်ပါ။ Cache ရှိရင် rows ရှိနေမယ်၊ timestamp ဟောင်းကို ပြမယ်၊ `Retry` မြင်ရမယ်။ Cache မရှိရင် error screen သီးသန့် ပြရမယ်။

[Flutter Testing Overview](https://docs.flutter.dev/testing/overview)
