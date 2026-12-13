---
title: "၁။ App icon နှိပ်လိုက်ရင် Android ဘာလုပ်သလဲ"
---

ဖုန်းကို ပြန်ဖွင့်ပြီး `SystemLab` app icon ကို ပထမဆုံး နှိပ်လိုက်တယ်ဆိုပါစို့။ ခဏလေးအကြာမှာ `Home` screen ပေါ်လာတယ်။ Home ခလုတ်နှိပ်ပြီး ချက်ချင်း icon ပြန်နှိပ်ရင် ပိုမြန်နိုင်ပါတယ်။ အကြောင်းက ဒုတိယအကြိမ်မှာ Android ဆီမှာ အရင် process နဲ့ screen တချို့ ရှိနေပြီးသား ဖြစ်နိုင်လို့ပါ။ ဒီ guide တစ်လျှောက် အဲဒီအခြေအနေတွေကို App နှစ်မျက်နှာနဲ့ Logcat မှာ စစ်ကြည့်မယ်။

| အခန်း | ပြီးရင် လုပ်နိုင်မယ့်အရာ |
| --- | --- |
| ၁ | Launcher ကနေ ပထမ frame ပေါ်တဲ့အထိ အဆင့်တွေ ခွဲဖတ်မယ် |
| ၂ | Components နဲ့ Intents သုံးတဲ့ Kotlin lab ကို build လုပ်မယ် |
| ၃ | Home၊ Back နဲ့ rotation ကို lifecycle logs နဲ့ ခွဲကြည့်မယ် |
| ၄ | Task၊ Back Stack နဲ့ Activity instance တွေ ဆက်စပ်ပုံ စမ်းမယ် |
| ၅ | Process death ကို လက်တွေ့ စမ်းပြီး state ပြန်ရတာ စစ်မယ် |

## အစိတ်အပိုင်း သုံးခုကို အရင်ခွဲမယ်

**App package** ဆိုတာ install လုပ်ထားတဲ့ app ရဲ့ code၊ resources နဲ့ manifest အစုပါ။ Lab ရဲ့ application ID က `com.example.systemlab` ပါ။ **Process** က Android က RAM ထဲမှာ code run ဖို့ ဖွင့်ပေးထားတဲ့ environment ပါ။ Process ရဲ့ ID ကို **PID** လို့ခေါ်တယ်။ **Activity** က user မြင်ပြီး အပြန်အလှန် သုံးနိုင်တဲ့ UI entry point ပါ။ Lab မှာ `MainActivity` နဲ့ `DetailsActivity` ရှိပြီး ပုံမှန်အားဖြင့် process တစ်ခုတည်းထဲ နှစ်ခုလုံး run ဖြစ်ပါတယ်။ Activity နှစ်ခုဆို PID နှစ်ခုလို့ မတွက်ရပါဘူး။

## Launcher က Activity ကို ဘယ်လို ရောက်သလဲ

![Launcher က Intent ဖြင့် Activity စတင်ခိုင်းတယ်။ Android system က task နဲ့ process ရှိမရှိ စစ်ပြီး app က UI frame ဆွဲတယ်။ Cold start မှာ process အသစ် လိုတယ်။](launch-sequence.png)

1. **Launcher က launch request ပို့တယ်။** `AndroidManifest.xml` မှာ `MAIN` action နဲ့ `LAUNCHER` category ပါတဲ့ Activity ကို launcher entry အဖြစ် သိနိုင်ပါတယ်။ **Intent** က Android component တစ်ခုကို လုပ်ဆောင်ချက်တစ်ခု ခိုင်းဖို့ သုံးတဲ့ message ပါ။
2. **Android system က task နဲ့ process ကို စီမံတယ်။** **Task** က user လုပ်လက်စ flow တစ်ခုနဲ့ ဆက်စပ်တဲ့ Activity stack ပါ။ Android က သက်ဆိုင်ရာ task ရှိရင် ရှေ့ပြန်တင်နိုင်တယ်။ App process လိုရင် system က process စတင်ပေးတယ်။ AOSP မှာ Android app processes အတွက် ကြိုတင်ပြင်ထားတဲ့ runtime ဖြစ်တဲ့ **Zygote** ကို အသုံးပြုပါတယ်။
3. **App process ထဲမှာ startup နဲ့ rendering လုပ်တယ်။** Process အသစ်မှာ app initialization လုပ်တယ်။ Activity အသစ် လိုရင် `onCreate()` ကနေ UI စဆောက်ပြီး Activity visible ဖြစ်လာပါတယ်။ ပထမ frame ပေါ်တာက user တုံ့ပြန်မှု ချက်ချင်း အဆင်သင့်ဖြစ်ပြီလို့ အမြဲ မဆိုလိုပါဘူး။ Data ဆွဲနေရင် loading indicator ကို အရင်မြင်နိုင်ပါတယ်။

## Cold၊ warm၊ hot start ကို ဘယ်လို ခွဲမလဲ

| အခြေအနေ | ဥပမာ | လေ့လာရာမှာ စစ်ဖို့ |
| --- | --- | --- |
| Cold start | Process မရှိတဲ့အချိန် app ကို ဖွင့်မယ် | PID အသစ်နဲ့ Activity `onCreate` |
| Warm start | Process ရှိပြီး UI တစ်စိတ်တစ်ပိုင်း ပြန်ဆောက်ရတယ် | PID တူနိုင်ပေမယ့် Activity `onCreate` ပြန်တွေ့နိုင်တယ် |
| Hot start | Process နဲ့ Activity ရှိပြီး အရင် screen ကို ရှေ့ပြန်တင်တယ် | PID နဲ့ Activity instance တူနေတတ်တယ် |

ဒီအမျိုးအစားတွေကို နားလည်ရင် Home ပြန်ရောက်တာနဲ့ `onCreate()` အမြဲပြန်ခေါ်မယ်လို့ မယူဆတော့ဘူး။ Network request ကို Activity `onCreate()` မှာ ချိတ်ထားရင် data ပြန်ယူမယ့် policy ကို သီးသန့် သတ်မှတ်ရပါမယ်။ လက်ရှိ state ကို သိမ်းမယ့်နေရာအကြောင်း အခန်း ၃ နဲ့ ၅ မှာ ဆက်လေ့လာမယ်။

## Lab အတွက် ပြင်ထားရန်

Android Studio၊ Android SDK Platform-Tools (`adb`) နဲ့ API 30 သို့မဟုတ် နောက်ပိုင်း emulator/device တစ်ခု လိုပါတယ်။ Insets code ကို API 30+ မှာ သုံးထားလို့ lab ရဲ့ `minSdk` ကို `30` ရွေးပါ။ Android 12 နဲ့ နောက်ပိုင်း root Back behavior ကို စမ်းဖို့ API 35 emulator သုံးလို့ရပါတယ်။ Laptop terminal မှာ အောက်က command run ပါ။ Emulator ဖွင့်ထားပြီး device status `device` ပေါ်ရပါမယ်။

```bash
adb devices
```

`adb` command မတွေ့ရင် SDK Manager မှာ Android SDK Platform-Tools ထည့်ပြီး `platform-tools` လမ်းကြောင်းကို `PATH` ထဲ ထည့်ပါ။ `unauthorized` ဆို lab phone မှာ USB debugging prompt ကို အတည်ပြုပါ။ Devices များနေရင် lab emulator တစ်ခုတည်း ချိတ်ထားပါ။

**နားလည်မှုစစ်ဆေးချက်။** PID တူပြီး `onCreate()` ထပ်ခေါ်တာ ဖြစ်နိုင်လား။ **အဖြေ။** ဖြစ်နိုင်ပါတယ်။ Process ထဲမှာ Activity အသစ် ဖန်တီးခြင်းနဲ့ process အသစ် စတင်ခြင်းက သီးခြား ဖြစ်ရပ်တွေပါ။

[App startup time](https://developer.android.com/topic/performance/issues/launch-time) · [App fundamentals](https://developer.android.com/guide/components/fundamentals) · [AOSP Zygote](https://source.android.com/docs/core/runtime/zygote) · [ADB](https://developer.android.com/tools/adb)
