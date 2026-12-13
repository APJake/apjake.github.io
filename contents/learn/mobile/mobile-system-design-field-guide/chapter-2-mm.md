---
title: "၂။ Screen၊ State နဲ့ Data Ownership"
---

Arrival board မှာ `Refresh` နှိပ်လိုက်တော့ Route 12 ရဲ့ prediction ပြောင်းသွားတယ်။ တစ်ချိန်တည်းမှာ နောက် tab က မှတ်တိုင်အမည်နဲ့ bookmark ပြနေတယ်။ အချက်အလက်အားလုံးကို screen တစ်ခုစီက copy လုပ်သိမ်းထားရင် bookmark ပြောင်းတဲ့အခါ screen တစ်ဖက်မှာ ဟောင်းကျန်နိုင်တယ်။ Ownership ရွေးတဲ့အခါ “ဒီတန်ဖိုးကို ဘယ်နေရာက ပြောင်းခွင့်ရှိလဲ” လို့ အရင်မေးပါ။

![Arrival board ရဲ့ View၊ Board Controller၊ Repository နဲ့ data sources တို့ ဆက်သွယ်ပုံ။](state-ownership.png)

## State တစ်ခုစီမှာ Owner ရွေးပါ

| တန်ဖိုး | Owner | ဘာကြောင့် လိုအပ်သလဲ |
| --- | --- | --- |
| Search field မှာ ရိုက်နေတဲ့စာ | Search screen | Back နဲ့ထွက်ရင် draft ပျောက်လို့ရတယ်။ |
| `S42` မှာ refresh လုပ်နေသလား | Board Controller (`S42` screen instance) | Button နဲ့ spinner တူညီတဲ့ state ကို ဖတ်ရမယ်။ |
| Saved stop IDs | Saved Stops Repository | Search နဲ့ Saved Stops နှစ်မျိုးလုံးက အပြောင်းအလဲကို မြင်ရမယ်။ |
| Arrival snapshot နဲ့ timestamp | Arrival Repository | Network နဲ့ local storage ကြား ရွေးချယ်တဲ့ policy ကို စုစည်းထားနိုင်တယ်။ |
| Screen တစ်ခု ဘာကိုပြနေသလဲ | Router | Link သို့မဟုတ် in-app action ကနေ တူညီတဲ့ route တည်ဆောက်နိုင်ရမယ်။ |

**View** က state ဖတ်ပြီး widget တွေ ရေးပြပေးတယ်။ **Controller** သို့မဟုတ် **ViewModel** က `refresh()` လို event ကို လက်ခံပြီး UI state အသစ် ထုတ်ပေးတယ်။ **Repository** က data ရယူပုံ၊ source ရွေးပုံနဲ့ ပြန်အသုံးချပုံကို ထိန်းပေးတယ်။ **Data source** က HTTP request သို့မဟုတ် database read လို လက်တွေ့လုပ်ဆောင်မှုကို တာဝန်ယူတယ်။ ဒါတွေကို မတူတဲ့ နာမည်နဲ့ ရေးထားတဲ့ project လည်း ရှိနိုင်ပါတယ်။ Call တစ်ခုစီ ဘယ်ဘက်ကို သွားမလဲဆိုတာ တူတူနားလည်ဖို့ အရေးကြီးပါတယ်။

## Refresh တစ်ချက်ကို လိုက်ကြည့်ပါ

1. `ArrivalBoardView` က `Refresh` button နှိပ်တာကို `BoardController.refresh()` ဆီ ပေးတယ်။
2. Controller က `isRefreshing = true` နဲ့ လက်ရှိ board ကို ဆက်ပြတယ်။ User က refresh လုပ်နေတုန်း row တွေကို ဆက်ဖတ်နိုင်တယ်။
3. Repository က `S42` ကို network ကနေ တောင်းပြီး ရလာတဲ့ response ကို app သုံးတဲ့ model ပြောင်းတယ်။ Server response ပုံစံကို တိုက်ရိုက် ကိုယ်စားပြုတဲ့ object ကို **DTO** လို့ ခေါ်တယ်။ ဥပမာ `route_no` field ကို model ထဲမှာ `routeNumber` အဖြစ် ပြောင်းနိုင်တယ်။
4. အောင်မြင်ရင် Repository က snapshot အသစ်ပြန်ပေးတယ်။ Controller က refresh state ရှင်းပြီး View က rows နဲ့ timestamp အသစ် ပြတယ်။
5. Network request ပျက်ရင် Controller က available snapshot နဲ့ status message ကို state ထဲ ထည့်တယ်။ Error mapping ကို API response စာသားအတိုင်း မပြဘဲ user လုပ်နိုင်မယ့် `Try again` နဲ့ ချိတ်ပါ။

State ကို `isLoading`၊ `hasError` နှစ်ခုတည်းနဲ့ ဖော်ပြရင် stale board ရှိနေစဉ် refresh ပျက်တဲ့ case ကို မခွဲနိုင်ဘူး။ **UI state** ကို `InitialLoading`၊ `Ready`၊ `Unavailable` ဆိုပြီး အရင်ခွဲပါ။ `Ready` ထဲမှာ `arrivals`၊ `source`၊ `updatedAt`၊ `isRefreshing` နဲ့ refresh outcome ပါနိုင်တယ်။ `Ready` ဖြစ်ပြီး rows အလွတ်ဆို empty message သီးသန့် ရွေးနိုင်တယ်။

## Architecture တစ်ခုထက် ကြာကြာအသုံးခံတဲ့ စည်းကမ်း

ရိုးရှင်းတဲ့ status badge ကို View က row data ကြည့်ပြီး ပုံဖော်လို့ရတယ်။ `scheduled` နဲ့ `live` အချိန်ထဲက တစ်ခုကို ဘယ်အချိန်ရွေးမလဲ ဆိုတဲ့ rule ကို screen နှစ်ခု အသုံးပြုလာပြီဆို shared model သို့မဟုတ် domain function ခွဲထားပါ။ **Domain rule** က UI ပြောင်းသွားလည်း အဓိပ္ပါယ်တူနေမယ့် စည်းကမ်းပါ။ Project မှာ screens နည်းနေတုန်း ရိုးရှင်းတဲ့ layers က စရလွယ်ပါတယ်။ Rule တစ်ခု အကြိမ်ကြိမ်ပေါ်လာတဲ့အချိန်မှာ ownership လွှဲပါ။

**မေးခွန်း။** `S42` ကနေ `S07` ပြောင်းပြီးမှ `S42` request ပြန်လာရင် ဘာလုပ်မလဲ။

**အဖြေ။** လက်ရှိ `stopId` နဲ့ request ရဲ့ `stopId` တူကြောင်း စစ်ပြီးမှ screen state ရေးပါ။ Repository ရဲ့ cache ကို `stopId` အလိုက် သီးသန့် update လုပ်နိုင်ပါတယ်။

[Flutter App Architecture Guide](https://docs.flutter.dev/app-architecture/guide)
