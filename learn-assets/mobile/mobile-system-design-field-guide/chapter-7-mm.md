---
title: "၇။ Feature Boundaries နဲ့ Screen များကြား Reuse"
---

CityRide ရဲ့ `Saved Stops` tab မှာ မှတ်တိုင်တစ်ခုရွေးရင် Arrival Board ပေါ်မယ်။ Home မှာ favorite stop ရဲ့ board အကျဉ်းတင်ချင်တယ်။ Notification လည်း board ဆီဖွင့်ပေးရမယ်။ Arrival logic ကို Saved Stops tab ထဲ ရေးထားရင် Host အသစ် ထပ်တိုးတိုင်း ကော်ပီလုပ်ရတတ်ပါတယ်။ Board ကို feature အဖြစ် ခွဲပြီး `stopId` ကနေ ကိုယ်တိုင် data ရယူနိုင်အောင် ပြင်ပါမယ်။

## Feature က ဘယ်တန်ဖိုးတွေ လိုသလဲ

| Host | Feature ကို ပေးသည့်အရာ | Feature ထုတ်ပေးသည့်အရာ |
| --- | --- | --- |
| Saved Stops | `stopId = S42` နဲ့ full board presentation | `openRoute(routeId)` action |
| Home | `stopId = S42` နဲ့ compact presentation | `openFullBoard(stopId)` action |
| Deep link | Parsed `stopId` နှင့် route entry | Full board state သို့မဟုတ် not-found screen |

**Feature boundary** က feature တစ်ခုကို ဘာတွေနဲ့ စတင်နိုင်မလဲ၊ အပြင်ကို ဘာပေးမလဲဆိုတဲ့ နယ်နိမိတ်ပါ။ CityRide ထဲမှာ `Arrivals` က `Saved Stops` ရဲ့ ViewModel ကို import လုပ်စရာမလိုဘူး။ `Saved Stops` က stop ID ကို ရှာပေးမယ်။ `Arrivals` က ဘယ်ဖန်သားပြင်မှာ ပြမလဲ၊ ဘယ် ID အတွက် data ကို ပြမလဲ ဆိုတဲ့ input ကို လက်ခံမယ်။ Location permission လို context-specific action လိုလာခဲ့ရင် Host ကို action ပို့ပြီး ဆုံးဖြတ်စေပါ။

![Home၊ Saved Stops နဲ့ Deep link တို့က Stop ID ပေးပြီး Arrival feature ကို အသုံးပြုပုံ။](feature-ports.png)

## Self-loading နဲ့ Data Reuse

**Self-loading feature** ဆိုတာ Host လုပ်ရပ်ပေါ်မူတည်ပြီး app data ဆွဲတာကို ထပ်ရေးဖို့ မလိုဘဲ feature က လိုအပ်တဲ့ ID နဲ့ dependency ရတာနဲ့ data ရယူနိုင်တဲ့ ပုံစံပါ။ Home summary နဲ့ detail board နှစ်ခုလုံးမှာ `S42` snapshot တစ်ခုတည်းကို repository က ပေးနိုင်ပါတယ်။ UI state မျိုးစုံပဲ ဖြစ်မယ်။ Home က row သုံးကြောင်းပဲ ပြပြီး detail မှာ အကုန်ပြမယ်။ Limit ကို server call နှစ်ခု လုပ်ရတဲ့ အခြေအနေမျိုးမှာ query parameter လည်း key ထဲ ထည့်ရမယ်။ Sample မှာ feature နှစ်ခုလုံး တူတဲ့ query ဖြစ်ပါတယ်။

Host က data အကုန် ဆွဲပြီး `List<ArrivalRow>` ပေးတဲ့ပုံစံလည်း အချို့ UI အတွက် သင့်တော်ပါတယ်။ `ArrivalRow` တစ်ကြောင်းကတော့ input model နဲ့ callback ရရုံပါပဲ။ Board feature တစ်ခုလုံးအတွက် self-loading ရွေးရခြင်းက refresh၊ error၊ cache policy သုံးခုလုံးကို တစ်နေရာမှာ ထိန်းချင်လို့ပါ။ Level နှစ်ခုရဲ့ API ကို မရောပါနဲ့။

## Feature ကို တိုးချဲ့ကြည့်ပါ

Tourist mode ထည့်ရင် app navigation အသစ်ဆောက်စရာ မလိုဘဲ destination ကို Host ပိုင် router မှာ route အဖြစ် ထည့်ပါ။ `openRoute(routeId)` က local route ဖွင့်မလား၊ အခြား feature ဆီ လွှဲမလား ဆိုတာ caller က ဆုံးဖြတ်ပါ။ UI ပြောင်းလဲမှု ကြီးလာရင် ပုံစံအလိုက် View ခွဲနိုင်ပါတယ်။ Feature library ရဲ့ core model နဲ့ repository contract ကို အရင် ပြန်သုံးပါ။

Dependency တစ်ခု အပြန်အလှန် လိုနေပြီဆို app composition root က features ကြား wiring လုပ်ဖို့ ကြည့်ပါ။ `Arrivals → SavedStops → Arrivals` လို cycle ဖြစ်ရင် initialization order နဲ့ test setup ခက်လာပါမယ်။ Saved flag လို shared အချက်အလက်ကို narrow contract တစ်ခုကနေ ဖတ်ပြီး UI event ကနေ caller ဆီ ပြန်ပို့နိုင်ပါတယ်။

## Standalone Host တစ်ခုနဲ့ Feature Boundary ကို စစ်ပါ

Development build မှာ screenshot ဆွဲဖို့ screen အကုန် တက်လာဖို့ မစောင့်ဘဲ Board တစ်ခုတည်း ဖွင့်နိုင်တဲ့ preview host ထားပါ။ `S42`၊ fixture repository နဲ့ route action ကို log မှတ်ပေးတဲ့ callback ပဲ ပေးပါ။ Board က global current tab၊ signed-in user သို့မဟုတ် location ကို အလိုအလျောက် သွားဖတ်နေလို့ preview မှာ ပျက်ရင် input contract ထဲ ပေါ်ဖို့လိုတဲ့ dependency တစ်ခု ကျန်နေပါတယ်။ Dummy account တစ်ခု ဖန်တီးပေးပြီး ဖုံးလိုက်ရင် dependency ရင်းမြစ်ကို နောက် task မှာ ထပ်ရှာရပါမယ်။

ပထမစမ်းသပ်မှုမှာ Full Board ဖွင့်ပြီး Route 12 ကို နှိပ်ပါ။ Expected output က `openRoute(12)` တစ်ကြိမ် ထွက်တာပါ။ ဒုတိယစမ်းသပ်မှုမှာ Host ပြောင်းပြီး Compact Board ဖွင့်ပါ။ Display ကို ချုံ့ပေမယ့် timestamp policy တူရမယ်။ Test နှစ်ခုစလုံး အောင်ရင် feature ကို အခြား screen ထဲ သွင်းဖို့ ယုံကြည်နိုင်ပါတယ်။ Compact မှာ full board လို refresh button မလိုတော့တဲ့အခါ layout ကို ပြောင်းပါ။ Data ရယူပုံကို Host အလိုက် ခွဲရန် လိုမလိုကို query တကယ်ကွာမှ စဉ်းစားပါ။

**မေးခွန်း။** Home က `S42` summary ပြပြီး detail ကို ဖွင့်လိုက်တဲ့အခါ board ရဲ့ refresh spinner ကိုပါ shared လုပ်ရမလား။

**အဖြေ။** Snapshot က shared ဖြစ်တယ်။ Spinner က view တစ်ခုစီရဲ့ interaction ကို ဖော်ပြနိုင်ပါတယ်။ Network အလုပ်ကို repository မှာ deduplicate လုပ်နိုင်ပါတယ်။
