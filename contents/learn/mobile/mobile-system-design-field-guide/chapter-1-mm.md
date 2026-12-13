---
title: "၁။ Product Brief ကနေ ပထမဆုံး Release ကို ရွေးခြင်း"
---

မိုးရွာနေတုန်း ဘတ်စ်ကားမှတ်တိုင်ရောက်ခါနီးတဲ့ နွယ်က နောက်ကား ဘယ်အချိန်လာမလဲ သိချင်တယ်။ CityRide ဆိုတဲ့ စိတ်ကူးယဉ် app မှာ မြို့ထဲက မှတ်တိုင်တွေကို ရှာပြီး ကားရောက်မယ့်အချိန် ကြည့်နိုင်မယ်။ Product brief မှာ “Real-time arrivals ပြပါ” လို့ ရေးထားတယ်။ Backend က live data မပေးနိုင်တဲ့ မှတ်တိုင်လည်းရှိပြီး မြေအောက်လမ်းကထွက်လာတဲ့အချိန် ဖုန်းလိုင်း ပြတ်တတ်တယ်။ ဒီလိုအချိန်မှာ ပထမ Release က ဘာအထိ တာဝန်ယူသင့်လဲ။

## ဒီ Guide ကို ဘယ်လိုသုံးမလဲ

Mobile screen တစ်ခုနဲ့ API call တစ်ခု ရေးဖူးရင် စလို့ရပါတယ်။ စာဖတ်တဲ့အပိုင်းအတွက် SDK မလိုပါဘူး။ Project အပိုင်းမှာ ကိုယ်ကျွမ်းကျင်တဲ့ Flutter၊ Android သို့မဟုတ် iOS stack ကို သုံးနိုင်ပါတယ်။ Fictional data နဲ့ အရင်စမ်းပါ။ CityRide ရဲ့ `S42` မှတ်တိုင်၊ Route `12` နဲ့ Route `7` တို့ကို အခန်းတိုင်းမှာ ပြန်သုံးပါမယ်။

- အခန်း ၁–၃ မှာ scope၊ architecture နဲ့ unreliable network အတွက် data policy ကို ဆုံးဖြတ်ပါမယ်။
- အခန်း ၄–၆ မှာ dependencies တပ်ဆင်တာ၊ behavior စမ်းတာနဲ့ UI တည်ဆောက်တာကို ဆက်ပါမယ်။
- အခန်း ၇–၉ မှာ feature တွေကို screens မတူတဲ့နေရာတွေမှာ ပြန်သုံးပြီး navigation နဲ့ app ပြန်ဖွင့်တဲ့ flow ကို တည်ဆောက်ပါမယ်။

## Screenshot တစ်ပုံကနေ မဆုံးဖြတ်နိုင်တဲ့အရာတွေ

Design မှာ `Route 12 · 3 min` ဆိုတဲ့ row တစ်ကြောင်း မြင်ရပါတယ်။ `3 min` ဆိုတာ live prediction လား၊ timetable အရ ခန့်မှန်းထားတာလား မသိရသေးဘူး။ ဒီနှစ်ခုကို label တူတူပြရင် rider က ဘယ်လောက် ယုံကြည်ရမလဲ မသိနိုင်ပါဘူး။ Journey ကို စာကြောင်းတစ်ကြောင်းနဲ့ သတ်မှတ်ပါ။ **Rider က မှတ်တိုင်တစ်ခု ရွေးပြီး နောက်ကားကို စောင့်မလား၊ အခြားလမ်းရွေးမလား ဆုံးဖြတ်နိုင်ရမယ်။**

| Team | ဆုံးဖြတ်ချက် | CityRide ပထမ Release |
| --- | --- | --- |
| Product | ဘယ် journey ကို အရင်ထုတ်မလဲ | Saved stop ကနေ arrival board ဖွင့်နိုင်ပြီး live data ရှိမရှိ ခွဲမြင်နိုင်မယ်။ |
| Design | အချိန်ဟောင်းနေရင် ဘာပြမလဲ | `Last updated 08:10` ပြမယ်။ Schedule သီးသန့်ရှိရင် `Scheduled` လို့ label တပ်မယ်။ |
| Backend | Feed ပျက်တာနဲ့ data မရှိတာကို ဘယ်လိုခွဲမလဲ | အောင်မြင်တဲ့ empty response နဲ့ server error ကို ခွဲမယ်။ Prediction အတွက် timestamp ပါမယ်။ |
| Mobile | Network ပြတ်ရင် ဘယ်အဆင့်ထိ ဆက်သုံးနိုင်မလဲ | အရင်ဖွင့်ထားတဲ့ board ကို cache ရှိနေသရွေ့ ပြန်ဖွင့်နိုင်မယ်။ Cache မရှိရင် retry ပေးမယ်။ |

**Acceptance criteria** က အလုပ်ပြီးပြီဆိုတာ စစ်နိုင်တဲ့ အခြေအနေတွေပါ။ “Offline support ရှိရမယ်” ဆိုတာ ကျယ်လွန်းတယ်။ “`S42` ကို online ဖွင့်ထားပြီး app ပြန်စချိန် network ပိတ်ထားရင် `S42` board နဲ့ `Last updated` ပေါ်ရမယ်” ဆိုရင် tester က input နဲ့ ရလဒ်နှစ်ခုလုံး သိပါတယ်။

![မှတ်တိုင်ဖွင့်ပြီး arrival ရလာပုံနှင့် request ပျက်ချိန် သိမ်းထားသော board ရှိမရှိအလိုက် UI ပြောင်းပုံ။](release-paths.png)

## အလွှာလိုက် အကုန်ရေးပြီးမှ ချိတ်မယ့်အစား Journey တစ်ခု အရင်ပြီးအောင်လုပ်ပါ

`Saved stops → S42 → Arrival board` ကို fixture နဲ့ အစအဆုံး ဆောက်ပါ။ **Vertical slice** ဆိုတာ အသုံးပြုသူလုပ်ရပ် တစ်ခုကို screen၊ state နဲ့ data ရင်းမြစ်အထိ ဖြတ်ပြီး အလုပ်လုပ်စေတဲ့ feature အပိုင်းသေးတစ်ခုပါ။ Row design အားလုံး ပြီးဖို့ စောင့်စရာမလိုပါဘူး။ Board မှာ `Scheduled` နဲ့ `Live` ကို ပြောင်းကြည့်လို့ရပြီဆို API တစ်ခုပဲ ချိတ်တဲ့အချိန်မှာလည်း field နှစ်မျိုး ခွဲဖို့လိုကြောင်း သိထားပြီးသားပါ။

Live map၊ background alert နဲ့ ကားခပေးချေမှုကို နောက် release မှာ သီးသန့် ဆွေးနွေးပါ။ Map က location permission၊ payment က payment provider တို့လိုပြီး arrival board ထက် ကွဲပြားတဲ့ အခက်အခဲရှိတယ်။ Deferred list ထဲမှာ ဘာကြောင့်ဆိုတာပါ မှတ်ထားရင် scope ပြန်လည်ဆွေးနွေးတဲ့နေ့မှာ decision အဟောင်းကို ပြန်ရှာလို့ရပါတယ်။

## ကိုယ်တိုင် စစ်ကြည့်ပါ

Project note ထဲမှာ `goal`၊ `first journey`၊ `out of scope` နဲ့ `acceptance criteria` လေးခု ရေးပါ။ Offline case တစ်ခုအတွက် အရင်က အဲဒီမှတ်တိုင်ကို online ဖွင့်ဖူးသလား ထည့်ရေးပါ။ ဒီအချက်မပါရင် test ပြန်လုပ်သူနှစ်ယောက်က ရလဒ်မတူနိုင်ပါတယ်။

**မေးခွန်း။** API က `200` နဲ့ arrivals အလွတ်ပြန်လာတာကို `Could not load` လို့ ပြသင့်လား။

**အဖြေ။** `200` နဲ့ empty response က query အောင်မြင်ပြီး arrival entries မရှိတဲ့ state ပါ။ `No upcoming services` ကို ပြပါ။ Request မအောင်မြင်တဲ့အခါ cached data ရှိမရှိ စစ်ပြီး retry လုပ်နိုင်တဲ့ UI ပြပါ။
