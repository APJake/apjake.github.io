---
title: "၈။ Complex Screen၊ Deep Links နဲ့ Back Stack"
---

`S42` အတွက် arrival rows တွေ မြင်နေရင်း route filter ကို ဖွင့်ထားတယ်။ အဲဒီအချိန် Notification က `S07` arrival board ကို ခေါ်လာတယ်။ အကြောင်းပြချက် မသတ်မှတ်ထားရင် filter ကို ဖွင့်နေတာပျောက်နိုင်သလို `S07` ပေါ်မှာ `S42` ရဲ့ filter ဆက်သုံးသွားနိုင်ပါတယ်။ Screen အတွင်း state နဲ့ app navigation state ကို ခွဲပြီး policy တစ်ခု ရွေးပါမယ်။

## Complex screen ကို state ownership နဲ့ ရှင်းပါ

Board screen ကို status header၊ arrivals list နဲ့ route filter အပိုင်းခွဲပါ။ Header က snapshot source/time ကို၊ rows က filtered arrivals ကို၊ filter က selected route IDs ကို ဖတ်မယ်။ **Derived state** က သိမ်းထားတဲ့ input တွေကနေ တွက်လို့ရတဲ့ state ပါ။ Filtered arrivals ကို independent list အဖြစ် တစ်ဖက်မှာ မသိမ်းဘဲ snapshot နဲ့ selected filters ကနေ တွက်ပါ။ Snapshot အသစ်ဝင်ရင် filter လုပ်ပြီးသား list ဟောင်း မကျန်တော့ပါဘူး။

`S42` ရဲ့ filter ကို screen instance scope မှာ ထားမယ်။ New stop ဖွင့်ရင် filter အသစ်ရမယ်။ `Refresh` ကြောင့် board snapshot ပြောင်းတာနဲ့ filter ပြန်စ မဖြစ်ပါဘူး။ Refresh အပြင် scrolling၊ filter sheet၊ retry၊ snapshot update တွေတစ်ပြိုင်နက် ဖြစ်တတ်ပါတယ်။ Root တစ်ခုက state အားလုံးကို rebuild ဖြစ်စေပြီဆိုပေမယ့် performance ချက်ချင်း အရေးမကြီးသေးနိုင်ပါဘူး။ အရင် behavior ကို မှန်အောင်လုပ်၊ နောက်မှ frame timing တိုင်းပြီး list item key နဲ့ မလိုအပ်တဲ့ rebuild ဝန်းကျင်တွေကို ကြည့်ပါ။

## Deep link ကို ပစ္စည်းတစ်ခု ရောက်လာသလို ကိုင်တွယ်ပါ

**Deep link** ဆိုတာ app ဖွင့်ပေးရုံနဲ့ မပြီးဘဲ app အတွင်း destination တစ်ခုကို ညွှန်ပေးတဲ့ link ပါ။ CityRide ဥပမာက `https://cityride.example/stops/S42` ဖြစ်ပါတယ်။ **Router** က URL ကို typed destination ဖြစ်တဲ့ `StopBoard(S42)` အဖြစ် parse လုပ်မယ်။ Host၊ path နဲ့ ID format စစ်ပြီး invalid link အတွက် user နားလည်မယ့် fallback ထားပါ။ ID format မှန်ပြီး stop မရှိတဲ့အချိန် `Stop not found` ပြနိုင်ပါတယ်။

![CityRide က link လက်ခံပြီး URL စစ်ဆေးကာ cold start သို့မဟုတ် app ဖွင့်ပြီးသား အခြေအနေအလိုက် route တည်ဆောက်ပုံ။](router-flow.png)

| ဝင်လာသည့် လမ်းကြောင်း | CityRide route policy | Back နှိပ်လျှင် |
| --- | --- | --- |
| Saved Stops ထဲက `S42` | Saved Stops အပေါ် Board တင် | Saved Stops |
| Cold start link `S42` | Home → Board ဟု app stack ဆောက် | Home |
| App ဖွင့်ပြီးသား၊ အခြား board က link `S07` | Overlay ပိတ်၊ Board `S07` တင် | အရင် board |
| App ဖွင့်ပြီးသား၊ `S42` ကိုပဲ ထပ် link | လက်ရှိ Board ကို သုံး | Original entry destination |

**Back stack** က user နောက်ပြန်သွားနိုင်ဖို့ app က ထိန်းထားတဲ့ destinations အစဉ်ပါ။ **Cold start** က app process မရှိသေးတုန်း OS က app ကို စတင်ဖွင့်တာပါ။ အပေါ်က table က CityRide ရွေးထားတဲ့ behavior ဖြစ်ပြီး OS အားလုံးရဲ့ default လို့ မယူရပါဘူး။ Bottom tabs သီးခြား history ရှိလာရင် link ကို ဘယ် tab မှာ လက်ခံမလဲ၊ back လုပ်ချိန် tab ရွှေ့မလားဆိုတာ acceptance criteria ထဲ ရေးပါ။

## နောက်တစ်ခါ ပြန်ဖွင့်ချိန် Restore လုပ်ပါ

OS က app process ကို ရပ်ပြီး ပြန်ဖွင့်ရတဲ့အခါ in-memory controller တန်ဖိုးတွေ ပျောက်နိုင်ပါတယ်။ Restore လုပ်ဖို့ minimal route ID နဲ့ လိုအပ်တဲ့ UI input ကို platform mechanism တစ်ခု သုံးပြီး သိမ်းပါ။ Arrival snapshot က durable cache မှာ ရှိနေမယ်။ Route restore အောင်သွားပေမယ့် data မရှိသေးရင် loading၊ cached သို့မဟုတ် not-found state ပြပါ။ Notification က route တစ်ခုကို နှစ်ကြိမ်ထည့်လိုက်တာကို တားဖို့ currently displayed destination နဲ့ incoming destination ကို တိုက်စစ်ပါ။

**မေးခွန်း။** Links နှစ်ခုက path တူပြီး host အပြင် domain တစ်ခု ဖြစ်နေရင် `StopBoard` ဖွင့်သင့်သလား။

**အဖြေ။** Router က CityRide အသိအမှတ်ပြုထားတဲ့ host စည်းကမ်းနဲ့ အရင်စစ်ပါ။ Platform က link ကို ပေးလာသည်ဖြစ်စေ၊ app က string အဖြစ် ရလာသည်ဖြစ်စေ destination parser တူတူ အသုံးပြုနိုင်ပါတယ်။

[Flutter Deep Linking](https://docs.flutter.dev/ui/navigation/deep-linking) · [Android Back Stack](https://developer.android.com/guide/navigation/backstack)
