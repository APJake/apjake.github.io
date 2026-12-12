---
title: "၄။ Task၊ Back Stack နဲ့ Activity Instances"
---

`Home` → `Open details` → `Open another detail` ကို နှိပ်ကြည့်ပါ။ UI မှာ `Details` screen နှစ်ခုလုံး ပုံစံတူတယ်။ ဒါပေမယ့် ပထမတစ်ခုက `Sample delivery note`၊ ဒုတိယတစ်ခုက `Second detail` ကို ပြမယ်။ Back တစ်ချက်နှိပ်ရင် ပထမ Details ဆီ ပြန်သွားတာက Activity class တူပေမယ့် instance နှစ်ခုကို Android က stack ထဲ သီးခြား ထည့်ထားလို့ပါ။

![Task ထဲမှာ Home၊ ပထမ Details နဲ့ ဒုတိယ Details တို့ စီထားတယ်။ Back လုပ်ရင် အပေါ်ဆုံး instance ကို ဖယ်ပြီး အရင် Details ပြန်ပေါ်တယ်။](back-stack.png)

## Activity class၊ instance နဲ့ task ID ကို ခွဲဖတ်ပါ

**Class** ဆိုတာ Kotlin မှာ screen ဘယ်လို အလုပ်လုပ်မလဲ သတ်မှတ်ထားတဲ့ code ပါ။ **Instance** ဆိုတာ အဲဒီ class ကနေ ဖန်တီးထားတဲ့ object တစ်ခုပါ။ `Open another detail` က `DetailsActivity` class တူတူကို `Intent` အသစ်နဲ့ ဖွင့်ပါတယ်။ Lab မှာ manifest `launchMode` မထည့်ထားလို့ `standard` behavior ကို သုံးပြီး သာမန် launch တစ်ကြိမ်စီမှာ instance အသစ် ရနိုင်ပါတယ်။

| Action | ပေါ်နေတဲ့ screen | Log မှာ စစ်ရန် |
| --- | --- | --- |
| Launcher မှာ `SystemLab` ဖွင့် | `Home` | `MainActivity` task ID မှတ်ပါ |
| `Open details` | ပထမ `Details` | `DetailsActivity`၊ task တူ၊ instance အသစ် |
| `Open another detail` | ဒုတိယ `Details` | `DetailsActivity`၊ task တူ၊ instance အသစ် |
| `Close details` သို့ Back | ပထမ `Details` | အရင် instance ပြန်ရောက်တာ စစ်ပါ |
| Back ထပ်နှိပ် | `Home` | Action အစမှာ မှတ်ထားတဲ့ `MainActivity` instance ပြန်ပေါ်နိုင်တယ် |

`finish()` က လက်ရှိ Activity ကို ပိတ်ဖို့ Android ကို တောင်းဆိုတယ်။ ဒါကြောင့် `Close details` က အပေါ်ဆုံး Details ကို ဖြုတ်ပေးတယ်။ **Home** ခလုတ်က task ကို နောက်ကွယ်ပို့တာပါ။ Recents ကနေ ပြန်ဝင်ရင် ပုံမှန်အားဖြင့် အပေါ်ဆုံး Activity ကို ပြန်မြင်ရတယ်။ Task ထိန်းထားနိုင်လည်း RAM လိုလာရင် process ကို Android က ရပ်နိုင်ပါတယ်။

အောက်က **ဥပမာ output** မှာ နှစ်ခုလုံး `DetailsActivity` ပါ။ `instance=1b` က ပထမ note၊ `instance=2c` က ဒုတိယ note ဖြစ်ပါတယ်။ Back ပြီး `instance=1b` ပြန် resumed ဖြစ်တာက UI တူတဲ့ screen နှစ်ခုကို log ထဲ ခွဲပြထားခြင်းပါ။

```text
DetailsActivity onCreate restored=false pid=4102 task=43 instance=1b
DetailsActivity onCreate restored=false pid=4102 task=43 instance=2c
DetailsActivity onResume pid=4102 task=43 instance=1b
```

Task ID ကို GUI screen ရဲ့ ID အဖြစ် မသုံးပါနဲ့။ Task တစ်ခုက Home ကနေ share chooser လို system UI အထိ user flow နဲ့ ဆက်စပ်နိုင်ပါတယ်။ App အတွင်း router သုံးတဲ့အခါ Activity တစ်ခုထဲမှာ screens အများကြီး ပြောင်းနေနိုင်လို့ router ရဲ့ route stack ကို Activity task stack နဲ့ သီးသန့် စစ်ပါ။ ဥပမာ Flutter route ပြောင်းတာက Android Activity အသစ် တက်သွားတယ်လို့ အမြဲ မဆိုနိုင်ပါဘူး။ ဒီ lab က Activity နှစ်ခု ရည်ရွယ်ဖွင့်ထားလို့ log မှာ platform-level task behavior ကို မြင်နိုင်ပါတယ်။

## Launcher root မှာ Back က ဘာလုပ်လဲ

Android 12 နဲ့ နောက်ပိုင်းမှာ သာမန် root launcher Activity ပေါ် Back နှိပ်ရင် task ကို နောက်ကွယ် ရွှေ့ပေးပါတယ်။ အပေါ်က Details နှစ်ခုလို non-root Activity ကို Back နဲ့ ပိတ်တဲ့ ရလဒ်က မတူပါဘူး။ အဟောင်း Android versions မှာ root launcher Activity ကို finish လုပ်နိုင်ပါတယ်။ Custom Back handling၊ deep link နဲ့ launch flags ပါတဲ့ app တွေမှာ ကိုယ်တွေ့ flow ကို သီးခြား စမ်းပါ။

## တူညီတဲ့ Details ကို ထပ်မတင်ချင်ရင်

သာမန် app မှာ duplicate screen တစ်ခု ပေါ်တိုင်း launch flags ပြောင်းစရာ မလိုပါဘူး။ Design တစ်ခုက `Details` ကို အပေါ်ဆုံးမှာ ရှိပြီးသားဖြစ်ရင် instance တူတူ ထပ်သုံးချင်တယ်ဆို `singleTop` behavior ကို စဉ်းစားနိုင်တယ်။ `singleTop` က matching Activity **အပေါ်ဆုံးမှာ ရှိမှ** reuse လုပ်ပြီး `onNewIntent()` နဲ့ Intent အသစ် ပေးပါတယ်။ Matching Activity က stack အောက်ပိုင်းမှာပဲ ရှိရင် `singleTop` တစ်ခုတည်းနဲ့ reuse မဖြစ်ပါဘူး။ Reuse လုပ်တဲ့ app မှာ incoming extras ကို `onNewIntent()` မှာ ဖတ်ပြီး UI state ကို update လုပ်ဖို့ လိုပါတယ်။ ဒီ lab မှာ duplicate instance ကို မျက်မြင် စမ်းဖို့ `standard` ထားပါတယ်။

**နားလည်မှုစစ်ဆေးချက်။** Details နှစ်ခုရဲ့ `task=` တူပြီး `instance=` မတူတာ ဘာကို ပြလဲ။ **အဖြေ။** Activity objects နှစ်ခုက task တစ်ခုထဲမှာ ရှိနေပါတယ်။ ခုမြင်နေတဲ့ Details ပိတ်ရင် stack ထဲက အရင် Details ကို ပြန်မြင်နိုင်တယ်။

[Tasks and the back stack](https://developer.android.com/guide/components/activities/tasks-and-back-stack) · [Android 12 root launcher Back behavior](https://developer.android.com/about/versions/12/behavior-changes-all#back-press)
