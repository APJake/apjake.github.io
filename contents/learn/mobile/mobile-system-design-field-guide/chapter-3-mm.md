---
title: "၃။ Offline Board၊ Freshness နဲ့ Request Order"
---

08:10 မှာ နွယ်က `S42` board ကို ဖွင့်ထားတယ်။ 08:18 မှာ network ပြတ်သွားပြီး လက်ရှိ snapshot ထဲက “3 min” ကို ထပ်မြင်ရတယ်ဆိုပါစို့။ အဲဒီတန်ဖိုးကို live countdown လို ဆက်ပြရင် နွယ်က လွန်သွားပြီးသား ကားကို စောင့်မိနိုင်တယ်။ **Cache** က အရင်ရထားတဲ့ data ကို ပြန်ပေးနိုင်ပေမယ့် **freshness** က အဲဒီ data ကို လက်ရှိအခြေအနေအဖြစ် ယူဆလို့ရသေးလား ဆိုတာ သတ်မှတ်ပါတယ်။

![App က Repository မှ cached snapshot အရင်ရပြီး network ရလဒ်ဖြင့် update လုပ်ပုံ၊ request ပျက်လျှင် အဟောင်းကို ဆက်ပြပုံ။](board-sequence.png)

## Read policy ကို အရင်ဆုံး ဆုံးဖြတ်ပါ

Cache ရှိရင် ချက်ချင်းပြပြီး background request တစ်ခု လုပ်ပါ။ Prediction တစ်ခုစီရဲ့ `estimatedArrival` ကို absolute timestamp နဲ့ သိမ်းပါ။ `observedAt` က provider က prediction ကို ဘယ်အချိန်တွက်ခဲ့သလဲ ပြောပါတယ်။ `fetchedAt` က device က response ကို ဘယ်အချိန်ရရှိခဲ့သလဲ ပြောပါတယ်။ CityRide မှာ `observedAt` ကို device ရဲ့ လက်ရှိအချိန်နဲ့ တိုက်ပြီး feed ဟောင်းမဟောင်း ဆုံးဖြတ်ပါမယ်။ Sample production policy သတ်မှတ်ရာမှာ feed update cadence နဲ့ device clock လွဲနိုင်မှုကို သီးသန့်စဉ်းစားပါ။

| အခြေအနေ | Board က ပြမယ့်ရလဒ် |
| --- | --- |
| Cache မရှိ၊ request လည်နေ | Initial loading |
| Cache ရှိ၊ request လည်နေ | Cached rows နဲ့ `Updating` |
| Live prediction ရပြီး ၉၀ စက္ကန့်မကျော်သေး | `Live` label နှင့် အနီးစပ်ဆုံး ETA |
| Cache ထဲ prediction ဟောင်းနေ | `Last updated` အချိန်၊ prediction ကို live countdown မှ ဖယ် |
| Server က rows အလွတ်ဖြင့် အောင်မြင် | `No upcoming services` |
| Request ပျက်ပြီး cache မရှိ | `Could not load` နဲ့ `Retry` |

၉၀ စက္ကန့်က CityRide အတွက် စမ်းသပ်ရွေးထားတဲ့ threshold ပါ။ **TTL (time to live)** က data တစ်ခုကို freshness ရှိသေးတယ်လို့ သတ်မှတ်ပေးတဲ့ ကြာချိန် ဖြစ်ပါတယ်။ Cache ဖျက်ချိန်နဲ့ live label သက်တမ်းကို သီးသန့်ထားပါ။ ဥပမာ prediction ကို stale ဖြစ်နေတုန်း cache မှာ ထားနိုင်သေးတယ်။ UI က prediction မပြတော့ပေမယ့် route အမည်နဲ့ နောက်ဆုံး update အချိန်ကို ဖတ်နိုင်ပါတယ်။

## Request အဖြေ ပြန်ရောက်တဲ့အစီအစဉ်ကို စစ်ပါ

`S42` request A ထွက်ပြီး user က `S07` ကို ပြောင်းလိုက်တယ်။ `S07` request B က အရင် ပြီးသွားတယ်။ A ကို နောက်ကျမှရရင် `S07` screen ကို overwrite မလုပ်ဖို့ `stopId` နှင့် request generation ကို တိုက်စစ်ပါ။ **Generation** က request အသစ်တစ်ခုစီကို နံပါတ် တိုးပေးတာပါ။ `S42` ကို refresh နှစ်ခါ တောင်းရတဲ့အခါ second request အရင်ပြီးရင် UI မှာ ပိုသစ်တဲ့ result ကို ထိန်းထားနိုင်ပါတယ်။ Cache writer ကလည်း stop ID မှန်ဖို့နဲ့ snapshot အစဉ်ဟောင်းက အသစ်ကို ပြန်မဖုံးဖို့ စစ်ပါ။

Pull-to-refresh သုံးခါ ဆက်တိုက်လုပ်တာကို `S42` အတွက် in-flight request တစ်ခုပဲ စောင့်စေခြင်းက network load လျော့ပါတယ်။ **In-flight** ဆိုတာ server response မရသေးတဲ့ request ပါ။ လုံးဝ မပြီးတာ မရှိစေဖို့ timeout တစ်ခုရှိပါစေ။ `Retry` နှိပ်ချိန် request ရှိနေသေးရင် အဲဒီ result ကို စောင့်ပါ။

## Offline လုပ်ရပ်တိုင်း တူညီတဲ့ policy မလိုပါ

`Save stop` ကို ဒီ app မှာ device-local preference အဖြစ် သိမ်းမယ်။ Offline မှာ တန်းသိမ်းပြီး ပြန်ဖွင့်ရင် ရှိနေမယ်။ လက်မှတ်ဝယ်တဲ့ feature ကို နောက်ပိုင်းထည့်ရင် backend က confirmation မပေးခင် `Purchased` မပြပါနဲ့။ Remote write ကို offline queue ထဲသိမ်းဖို့ ဆုံးဖြတ်ရင် user ကို pending status ပြသရပြီး duplicate လုပ်ရပ်ကို backend က ထိန်းနိုင်ဖို့ လိုပါတယ်။

**မေးခွန်း။** Response ကို 08:18 မှာ ရလာပေမယ့် feed က 08:10 မှာတွက်ထားရင် live label ထည့်မလား။

**အဖြေ။** မထည့်ပါဘူး။ ဒေတာ freshness ရွေးဖို့ အသုံးပြုမယ့် timestamp က provider ရဲ့ `observedAt` ဖြစ်ပါတယ်။

[Flutter Offline-first Architecture](https://docs.flutter.dev/app-architecture/design-patterns/offline-first)
