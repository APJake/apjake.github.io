---
title: "၃။ Home၊ Back နဲ့ Rotation ကို Lifecycle Logs နဲ့ ဖတ်မယ်"
---

`Draft: 2` လို့ ပြထားတဲ့ Home screen ပေါ်မှာ emulator ကို လှည့်လိုက်တယ်ဆိုပါစို့။ UI အသစ် ပြန်ဆောက်ရပေမယ့် နဂို draft count ကို ပြန်ပြချင်တယ်။ ဒီဖြစ်ရပ်မှာ Android က Activity instance အဟောင်းကို ဖယ်ပြီး အသစ်တစ်ခု ဖန်တီးနိုင်ပါတယ်။ Lab app က callbacks ကို log ထုတ်ပြီး count ကို saved state ထဲ ခေတ္တ ထည့်ထားလို့ ဘယ်အဆင့်မှာ ပြန်ရလဲ စစ်နိုင်ပါတယ်။

## Logs ဖတ်ဖို့ ပြင်ပါ

အခန်း ၂ က app ကို emulator သို့ device မှာ Run ထားပြီး laptop terminal မှာ အောက်က command run ပါ။ Android Studio ရဲ့ `Logcat` ထဲမှာလည်း tag ကို `SystemLab` နဲ့ filter လုပ်နိုင်ပါတယ်။

```bash
adb logcat -v brief -s 'SystemLab:D' '*:S'
```

Output ထဲ `pid=` က process၊ `task=` က လက်ရှိ task၊ `instance=` က Activity object တစ်ခုစီကို စမ်းသပ်ရလွယ်ဖို့ log လုပ်ထားတဲ့ ID ပါ။ `instance` ကို production record ID အဖြစ် မသုံးသင့်ပါဘူး။ အဟောင်းနဲ့ အသစ် ခွဲဖတ်ဖို့ပဲ သုံးထားတာပါ။ ဥပမာ output တစ်ကြောင်းက အောက်ကလို ဖြစ်ပါတယ်။ နံပါတ်တွေက device အလိုက် ကွာမယ်။

```text
MainActivity onCreate restored=false pid=4102 task=43 instance=7c4e
```

## Callback ကို UI အခြေအနေနဲ့ တွဲပါ

![Activity instance အသစ်က onCreate၊ onStart၊ onResume ကို ဖြတ်တယ်။ နောက်ကွယ်ရောက်ရင် onPause နဲ့ onStop၊ instance အဟောင်းပြန်လာရင် onRestart ကို တွေ့နိုင်တယ်။](lifecycle.png)

| Callback | ဘယ်အချိန် ကြည့်ရမလဲ |
| --- | --- |
| `onCreate` | Activity object အသစ် ဖန်တီးချိန်။ UI ဆောက်ပြီး saved state ရှိလျှင် ဖတ်နိုင်တယ် |
| `onStart` / `onStop` | UI မြင်နိုင်လာချိန် / အပြည့်အဝ မမြင်ရတော့ချိန် |
| `onResume` / `onPause` | Activity က resumed state ဝင်ချိန် / အဲဒီ state ကနေ ထွက်ချိန်။ `onPause` ဖြစ်လည်း multi-window လို အခြေအနေမှာ UI မြင်နေနိုင်တယ် |
| `onRestart` | `onStop` ရောက်ထားတဲ့ Activity instance တူတူကို ပြန်စတင်တော့မယ့်အချိန် |
| `onDestroy` | Instance ကို Android ဖျက်တဲ့ callback။ Process ကို system က ရပ်လိုက်ရင် callback ရဖို့ အာမခံမရှိ |
| `onSaveInstanceState` | UI အခြေအနေအသေးစားကို system ဆီ မှတ်ပေးခွင့်ရတဲ့ callback။ Persistent storage အဖြစ် သုံးစရာ မဟုတ် |

Activity အဟောင်းနဲ့ အသစ်ရဲ့ logs တွေ တစ်ခါတလေ အလှည့်ကျ ပေါ်တတ်ပါတယ်။ `onSaveInstanceState` ကို အမြဲခေါ်တယ်လို့ မယူဆပါနဲ့။ Android version၊ target SDK၊ screen အခြေအနေနဲ့ app ကို ဘယ်လို ထွက်လဲပေါ် မူတည်တယ်။ Lab ရဲ့ expected signals ကို တစ် line ချင်း အစဉ်တိတိကျကျ မစစ်ဘဲ တူညီတဲ့ `instance` ရဲ့ state ကို ဆက်စပ်ဖတ်ပါ။

## Lab — Home၊ Back၊ rotation နဲ့ သီးသန့် စမ်းပါ

1. `Add draft` နှစ်ကြိမ်နှိပ်ပြီး **Home** သွားပါ။ Log မှာ ပုံမှန်အားဖြင့် `onPause` နဲ့ `onStop` တွေ့မယ်။ Recents ကနေ ချက်ချင်း ပြန်ဝင်ပါ။ Process နဲ့ instance ကျန်နေရင် `onRestart`၊ `onStart`၊ `onResume` ကနေ ပြန်လာပြီး Draft 2 ရှိမယ်။
2. `Open details` → **Back** လုပ်ပါ။ Details instance က အပေါ်ဆုံး Activity အဖြစ် ပိတ်သွားပြီး Home ပြန်ပေါ်မယ်။ Home instance ကျန်နေရင် Draft 2 ကို ဆက်ပြမယ်။
3. Home Activity ပေါ်မှာ emulator ရဲ့ Rotate control သုံးပါ။ Lab က orientation change ကို ကိုယ်တိုင် intercept မလုပ်တာကြောင့် `onCreate restored=true` ပါတဲ့ instance အသစ် တွေ့သင့်တယ်။ Process ဆက်ရှိရင် PID တူနိုင်ပါတယ်။ Draft count ကို `Bundle` ထဲက ပြန်ယူလို့ `2` ပေါ်သင့်တယ်။

Rotate control နှိပ်ပြီး screen မလှည့်ရင် emulator ရဲ့ Auto-rotate setting နဲ့ display orientation ကို စစ်ပါ။ Log မပေါ်ရင် `adb devices` မှာ `device` ဖြစ်လား၊ package နာမည်နဲ့ Logcat tag မှန်လား သေချာကြည့်ပါ။ အစမ်းအတွင်း PID ပြောင်းသွားခဲ့ရင် log ရဲ့ process နံပါတ်နဲ့ စမ်းသပ်ချက် အစ/အဆုံးကို ပြန်ခွဲပါ။

Rotation အခြေအနေကို ခွဲဖတ်ဖို့ အောက်က **ဥပမာ output** ကို ကြည့်ပါ။ လိုတဲ့ lines သုံးကြောင်းပဲ ရွေးပြထားပါတယ်။ `onSaveInstanceState` ရဲ့ `instance=7c4e` က Activity အဟောင်းပါ။ `onCreate` ရဲ့ `instance=934b` က အသစ်ပါ။ `pid=4102` တူနေတာက ဒီဥပမာမှာ screen ပြန်ဆောက်တာကို process တစ်ခုတည်းက လုပ်နေတယ်ဆိုတာ ပြပါတယ်။

```text
MainActivity onSaveInstanceState pid=4102 task=43 instance=7c4e
MainActivity onCreate restored=true pid=4102 task=43 instance=934b
MainActivity onResume pid=4102 task=43 instance=934b
```

ဒီ pattern ကို feature ရေးတဲ့အခါ သုံးနိုင်ပါတယ်။ ဥပမာ rotation နဲ့ network call ထပ်ထွက်လာတာကို တွေ့ရင် request ကို `onCreate` ထဲ အမြဲပြန်စနေလား၊ ထိန်းထားနိုင်တဲ့ `ViewModel` မှာ data ရှိပြီးသားလား စစ်ပါ။ `onStop` အပြီး screen ပြန်ပေါ်လာမယ့်အခါ အချိန်ကြာနေတဲ့ data ကို refresh လုပ်ဖို့ လိုနိုင်ပါတယ်။ Callback တစ်ခု ရွေးတဲ့အခါ UI ဘယ်ချိန် မြင်ရမလဲနဲ့ data ဘယ်ချိန် အသစ်လိုလဲကို သီးသန့် စဉ်းစားပါ။

**နားလည်မှုစစ်ဆေးချက်။** Rotation အပြီး `onDestroy` နဲ့ `onCreate` တွေ့ရင် app process သေလား။ **အဖြေ။** Activity instance ပြောင်းတာကို ပြပါတယ်။ PID ဆက်တူနေရင် Activity recreation ကို process death နဲ့ ခွဲနိုင်တယ်။

[Activity lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle) · [Save UI states](https://developer.android.com/topic/libraries/architecture/saving-states) · [Logcat command-line tool](https://developer.android.com/tools/logcat)
