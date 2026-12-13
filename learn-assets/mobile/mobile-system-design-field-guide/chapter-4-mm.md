---
title: "၄။ Dependencies ကို App ဝင်ပေါက်မှာ တပ်ဆင်ခြင်း"
---

နေ့ခင်း demo မှာ `S42` board ကို ပြဖို့ live feed စောင့်နေရပြီး test တစ်ခု run တိုင်း အချိန်က မတူဘူး။ UI ရဲ့ အထဲမှာ HTTP client၊ database နဲ့ `now()` ကို တန်းဆောက်ထားရင် ဖုန်းလိုင်းပြတ်တာ၊ နာရီရွေ့တာတို့ကို စမ်းရခက်တယ်။ Board ရဲ့ logic ကို မပြောင်းဘဲ demo data နဲ့ တကယ်ပေးတဲ့ feed ကြား လဲနိုင်ဖို့ dependency တွေကို အပြင်ကပေးပါမယ်။

## Dependency Injection ကို Code အဆင့်နဲ့ နားလည်ပါ

**Dependency** က function သို့မဟုတ် object တစ်ခု အလုပ်လုပ်ဖို့ မှီခိုရတဲ့ အရာပါ။ `ArrivalRepository` အတွက် arrival source၊ cache store နဲ့ clock သုံးခုဖြစ်ပါတယ်။ **Dependency injection (DI)** က အဲဒီအရာတွေကို အတွင်းမှာ ဆောက်ယူမယ့်အစား caller က ပေးတဲ့ပုံစံပါ။ Constructor သို့မဟုတ် function parameter တွေကနေ ပေးလို့ရပါတယ်။ CityRide မှာ framework မထည့်ခင် pseudocode နဲ့ wiring ကြည့်ပါ။

```text
Production:
  repository = ArrivalRepository(HttpArrivals, DiskBoardCache, SystemClock)
  controller = BoardController(stopId: "S42", repository: repository)

Test:
  repository = ArrivalRepository(ScriptedArrivals, MemoryBoardCache, ManualClock)
  controller = BoardController(stopId: "S42", repository: repository)
```

`ScriptedArrivals` က test က သတ်မှတ်ပေးထားတဲ့ rows သို့မဟုတ် timeout ကို ပြန်ပေးမယ်။ **Manual clock** က test ကနေ နာရီတန်ဖိုး သတ်မှတ်နိုင်တဲ့ clock ပါ။ 08:10 ကို အစအဖြစ်ထားပြီး စက္ကန့် ၉၁ ရွှေ့ပေးရင် sleep မရှိဘဲ freshness boundary ကို စစ်နိုင်ပါတယ်။

![App root က production dependencies တပ်ဆင်ပြီး test root က တူညီသော Repository အတွက် fake dependencies ပေးပုံ။](dependency-wiring.png)

## Composition root နဲ့ Lifetime

**Composition root** ဆိုတာ ရွေးထားတဲ့ implementations တွေကို app စတင်ရာမှာ စုစည်းတပ်ဆင်တဲ့ နေရာပါ။ CityRide မှာ App bootstrap က HTTP client၊ disk store နဲ့ repositories တည်ဆောက်မယ်။ `S42` route ဖွင့်တဲ့အခါ router ရဲ့ screen factory က `BoardController(S42, repo)` ကို တပ်မယ်။ Browser deep link နဲ့ဝင်လာလည်း တူညီတဲ့ factory ကို သုံးပါ။ Feature အများကြီးရှိလာရင် App root က shared resources ပေးပြီး feature factory တစ်ခုစီက screen-level dependencies တပ်နိုင်ပါတယ်။

| Lifetime | ဥပမာ | ဘယ်အချိန် ရှင်းမလဲ |
| --- | --- | --- |
| App scope | HTTP client | App container ပိတ်တဲ့အခါ resource ကို close လုပ်ပါ။ |
| Account scope | နောက်ပိုင်း account အလိုက် sync လုပ်မည့် Saved Stops | Sign-out ဖြစ်ရင် instance အသစ်နဲ့ account-specific cache policy သုံးပါ။ |
| Screen scope | `BoardController(S42)` | Screen dispose ဖြစ်ရင် listeners ကို ဖြုတ်ပါ။ |
| Request scope | Refresh generation နှင့် timeout | Request ပြီးသွားတာ သို့မဟုတ် ဖျက်လိုက်တာနဲ့ အကျုံးဝင်မှုဆုံးပါမယ်။ |

**Scope** က object တစ်ခုကို ဘယ်အပိုင်းက ဘယ်လောက်ကြာ ပြန်သုံးမလဲဆိုတာပါ။ Controller ကို global တစ်ခုတည်းထားရင် board နှစ်ခု screen ပေါ် တပြိုင်နက်ဖွင့်တဲ့အခါ `stopId` တန်ဖိုး အပြန်အလှန် ဖုံးနိုင်တယ်။ Screen တစ်ခုစီအတွက် controller သီးသန့် ဆောက်ပြီး repository ကို reuse လုပ်ပါ။

## ဘယ်အပိုင်းမှာ Interface ခွဲမလဲ

Database သို့မဟုတ် network လို boundary ကို လဲဖို့လိုတဲ့အခါ contract သတ်မှတ်တာက အကူအညီရတယ်။ `ArrivalsSource.fetch(stopId)` ရဲ့ behavior ကို `success`၊ `timeout` နဲ့ `unavailable` လို့ အကန့်အသတ် ရေးထားရင် production implementation နဲ့ test fake နှစ်ခုလုံး လိုက်နာနိုင်ပါတယ်။ `minutesBetween(a, b)` လို input ပေးရုံနဲ့ ရလဒ်တွက်လို့ရတဲ့ function ကို တန်း test လုပ်လို့ရတယ်။ အဲဒီ function အတွက် interface မလိုသေးပါဘူး။

**Service locator** က caller က global registry ဆီ သွားယူတဲ့ပုံစံပါ။ `BoardController()` ဆိုတဲ့ constructor တစ်ခုတည်းကို ကြည့်ပြီး ဘာတွေလိုသလဲ သိဖို့ခက်မယ်။ Feature စုံလာလို့ DI framework ကိုသုံးရင်လည်း screen က ဘာလိုလဲ၊ lifecycle ဘယ်သူပိုင်လဲဆိုတာ constructor သို့မဟုတ် တပ်ဆင်တဲ့ boundary မှာ ဖတ်လို့ရပါစေ။

## ကိုယ်တိုင် စစ်ကြည့်ပါ

`S42` အတွက် timeout ပြန်ပေးတဲ့ source diagram တစ်ခုရေးပါ။ Memory cache ထဲမှာ snapshot တစ်ခု ထည့်ပြီး 08:10 ကနေ 08:12 ကို manual clock ရွှေ့ပါ။ Expected result က rows အဟောင်းနဲ့ `Last updated 08:10` ပေါ်ပြီး live badge ပျောက်တာပါ။ Fake မှာ ထည့်ထားတဲ့ row တစ်ခုကို output မှာ မမြင်ရရင် `stopId` key နဲ့ snapshot အချိန်ကို စစ်ပါ။

**မေးခွန်း။** Screen နှစ်ခုက repository တူတူသုံးလို့ refresh spinner လည်း တူရမလား။

**အဖြေ။** Spinner က screen interaction state ဖြစ်လို့ controller တစ်ခုစီပိုင်ပါတယ်။ Shared cache ကို UI နှစ်ခုလုံး ဖတ်နိုင်ပါတယ်။

[Flutter Dependency Injection Guide](https://docs.flutter.dev/app-architecture/case-study/dependency-injection)
