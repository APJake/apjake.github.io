---
title: "၅။ Process Death Lab နဲ့ UI State ပြန်တည်ဆောက်မယ်"
---

User က form တစ်ခုဖြည့်လက်စနဲ့ အခြား app သွားတယ်ဆိုပါစို့။ နောက်ကွယ်မှာ RAM လိုလာရင် Android က app process ကို ပိတ်လိုက်နိုင်ပါတယ်။ Recents ထဲက task ရှိနေသေးလို့ user ပြန်ဝင်နိုင်ပေမယ့် Kotlin objects အသစ် ပြန်ဖန်တီးရနိုင်ပါတယ်။ ဘာကို ပြန်ပြနိုင်မလဲဆိုတာ state သိမ်းထားတဲ့ နေရာပေါ် မူတည်ပါတယ်။

## ဘာကို ဘယ်မှာ သိမ်းမလဲ

| State | သင့်တော်တဲ့နေရာ | ရှိနိုင်တဲ့အချိန် |
| --- | --- | --- |
| Screen ပေါ်က ရွေးထားတဲ့ tab သို့ draft count | `Bundle` / `SavedStateHandle` | System က task နဲ့ saved state ထိန်းထားတဲ့ restoration |
| Screen data နဲ့ UI logic ချိတ်ထားတဲ့ object | `ViewModel` | ပုံမှန် configuration change ဖြတ်လို့ရတယ်။ Process အသစ်မှာ instance အသစ် လိုတယ် |
| User က သိမ်းပြီးသား draft သို့ အရေးကြီး data | DataStore၊ local database သို့ backend | Process ပြန်စလည်း သတ်မှတ်ထားတဲ့ storage ကနေ ပြန်ယူနိုင်တယ် |

Lab မှာ `Draft` count ကို `onSaveInstanceState` က `Bundle` ထဲ ထည့်တယ်။ `Saved` count က `Save count locally` နှိပ်တဲ့အချိန် `SharedPreferences` မှာ ရေးတဲ့ lab value ပါ။ `apply()` က memory ကို အရင် ပြောင်းပြီး disk write ကို async လုပ်တယ်။ Save ကို နှိပ်ပြီး ချက်ချင်း process ပိတ်တဲ့အခါ write ပြီးကြောင်း ဒီဥပမာက အာမခံမပေးပါဘူး။ Real app မှာ အရေးကြီးတဲ့ draft ကို အချိန်မီ သီးသန့် save လုပ်ပြီး အမှားကို ကိုင်တွယ်ပါ။

## Project — process ပြောင်းပြီး တန်ဖိုး နှစ်ခုကို စစ်ပါ

![Home သွားတဲ့အခါ Activity saved state ရနိုင်တယ်။ Android က process ပိတ်ပြီးနောက် Recents က ပြန်ဝင်လျှင် saved state ရှိမှ Draft ပြန်ရတယ်။ Saved count ကို local storage ကနေ သီးသန့် ပြန်ဖတ်တယ်။](restore-sequence.png)

1. Android Studio နဲ့ app ကို run ပါ။ Activity ကို debugger မချိတ်ထားပါနဲ့။ `Draft` ကို 2 ဖြစ်အောင် `Add draft` နှိပ်ပြီး `Save count locally` နှိပ်ပါ။ `Add draft` တစ်ချက်ထပ်နှိပ်လို့ `Draft: 3 · Saved: 2` ရမယ်။
2. App ရှေ့မှာ ရှိနေချိန် terminal မှာ `adb shell pidof com.example.systemlab` run ပြီး PID ကို မှတ်ပါ။ `adb logcat` ကို အခြား terminal တစ်ခုမှာ ဆက်ဖွင့်ထားပါ။ Device ပေါ်မှာ **Home** ကို သွားပါ။ Recents ကနေ app ကို swipe လုပ်ပြီး မဖယ်ပါနဲ့။
3. Home သွားပြီးမှ အောက်က block ကို laptop terminal မှာ run ပါ။ `am kill` က OS အနေနဲ့ နောက်ကွယ်က app process ကို ရပ်လို့ရတဲ့အချိန်မှာပဲ ရပ်ပေးပါတယ်။ ဒုတိယ command output အလွတ်ဆို package ရဲ့ main process မတွေ့တော့ပါဘူး။ PID ဆက်ပေါ်နေရင် app က foreground မှာ ကျန်နေလား၊ debugger ချိတ်ထားလား စစ်ပါ။ Lab app ကို Home ရွှေ့ပြီး ခဏစောင့်ကာ ပြန်စမ်းပါ။

```bash
adb shell am kill com.example.systemlab
adb shell pidof com.example.systemlab
```

4. Device ရဲ့ **Recents** မှာ `SystemLab` task ကို နှိပ်ပါ။ PID အသစ်နဲ့ `MainActivity onCreate` ပေါ်တာကို စစ်ပါ။ စမ်းသပ်ချိန်က task နဲ့ saved state ကျန်နေရင် `restored=true` နဲ့ `Draft: 3 · Saved: 2` ရသင့်တယ်။ PID အသစ်ရပေမယ့် `restored=false` ဖြစ်ရင် `Draft` က `0` ကနေ ပြန်စမယ်။ `Saved: 2` က disk write အောင်ခဲ့ရင် ဆက်ရနိုင်ပါတယ်။ Log အဟောင်းထဲ `onDestroy` မပါလည်း process အသစ်ဖြစ်ကြောင်း PID နဲ့ စစ်နိုင်ပါတယ်။

## Fresh launch နဲ့ နှိုင်းပါ

အောက်က `force-stop` က lab package ကို ရပ်ပြီး fresh launch စမ်းတဲ့ command ပါ။ Recents ကနေ Android ရဲ့ state restoration ကို စမ်းတဲ့ အရင် flow အတွက် `am kill` ကိုပဲ သုံးပါ။ `am start -W -n` က explicit Activity start ရဲ့ result ကို စောင့်ပြီး ပြတယ်။ Real icon tap ကို စမ်းချင်ရင် `force-stop` အပြီး launcher မှာ icon ကို ကိုယ်တိုင် နှိပ်ပါ။

```bash
adb shell am force-stop com.example.systemlab
adb shell am start -W -n com.example.systemlab/.MainActivity
adb shell pidof com.example.systemlab
```

`Status: ok` ဖြစ်ပြီး cold launch log ကို ရှာပါ။ `Draft: 0 · Saved: 2` ကို fresh start မှာ မျှော်လင့်နိုင်တယ်။ `am start -W` output ထဲ timing ပေါ်လည်း emulator boot အခြေအနေ၊ cache နဲ့ build type အလိုက် ကွာနိုင်ပါတယ်။ `Error type 3` ဆို app install ဖြစ်လား၊ application ID နဲ့ Activity class နာမည်ကို စစ်ပါ။

## နောက်ဆုံး စစ်ဆေးရန်

- [ ] Launch log မှာ Activity class၊ PID၊ task ID နဲ့ instance ID ကို ခွဲဖတ်နိုင်တယ်။
- [ ] `Open details` နဲ့ chooser အတွက် explicit / implicit intent ကွာပုံ ရှင်းပြနိုင်တယ်။
- [ ] Rotation အပြီး instance ပြောင်းနိုင်ပြီး PID မပြောင်းနိုင်တာကို logs နှစ်ကြောင်းနဲ့ ပြနိုင်တယ်။
- [ ] Details နှစ်ခု ဖွင့်ပြီး Back တစ်ချက်စီ နှိပ်တဲ့အခါ task stack ဘယ်လို ပြောင်းလဲသလဲ ရှင်းပြနိုင်တယ်။
- [ ] Background process ရပ်ပြီး Recents ကနေ restore စမ်းတဲ့အခါ saved UI state နဲ့ persistent value ကို ခွဲဖတ်နိုင်တယ်။

**နားလည်မှုစစ်ဆေးချက်။** User ရေးထားတဲ့ စာမျက်နှာရှည် draft ကို `Bundle` တစ်ခုတည်းမှာ သိမ်းလုံလောက်မလား။ **အဖြေ။** စာသားအပြည့်ကို local storage ထဲ ရေးပြီး `Bundle` ထဲမှာ draft ID နဲ့ scroll position လို UI state အသေးစား ထားပါ။ Restore လုပ်တဲ့အခါ ID နဲ့ draft ပြန်ယူနိုင်တယ်။

[Processes and app lifecycle](https://developer.android.com/guide/components/activities/process-lifecycle) · [Save UI states](https://developer.android.com/topic/libraries/architecture/saving-states) · [SharedPreferences](https://developer.android.com/training/data-storage/shared-preferences) · [ADB activity manager commands](https://developer.android.com/tools/adb#am)
