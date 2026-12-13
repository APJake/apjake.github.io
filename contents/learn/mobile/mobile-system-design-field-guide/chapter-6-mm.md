---
title: "၆။ Reusable UI၊ Component Contract နဲ့ Accessibility"
---

Saved Stops မှာ Route 12 ရဲ့ status ကို compact row နဲ့ မြင်ရမယ်။ Arrival Board မှာတော့ Route 12၊ arrival time နဲ့ platform ပြရမယ်။ UI နှစ်ခုလုံးမှာ route number badge တူတယ်။ Whole screen နှစ်ခုကို reuse လုပ်ဖို့ ကြိုးစားရင် show/hide flags တွေတိုးလာနိုင်တယ်။ Badge၊ row နဲ့ screen responsibilities ကို ခွဲပြီး ဘယ်အဆင့်မှာ တူသလဲ ကြည့်ပါမယ်။

## Screen ကို အစိတ်အပိုင်းခွဲပါ

| UI အပိုင်း | Input | Output |
| --- | --- | --- |
| `RouteBadge` | Route number၊ accessible label | Route အမှတ်ဖတ်လို့ရမယ့် UI |
| `ArrivalRow` | Route၊ time label၊ status | Row tap ဖြစ်ရင် `onOpenRoute(routeId)` |
| `ArrivalBoardView` | Ready၊ Loading သို့မဟုတ် Unavailable state | `onRetry`၊ `onOpenRoute` |
| `ArrivalBoardScreen` | `stopId` နှင့် တပ်ဆင်ပြီးသော controller | State ချိတ်ပြီး event ကို controller သို့မဟုတ် router ဆီပေး |

**Component contract** က UI component က ဘာ input လိုတယ်၊ ဘာ event ပြန်ထုတ်တယ်ဆိုတာ သဘောတူထားတဲ့ ပုံစံပါ။ `ArrivalRow` ကို API client မပေးပါဘူး။ Row ကို ထိလို့ route ဖွင့်ချင်တယ်ဆို `onOpenRoute` **callback** ခေါ်မယ်။ Callback က action တစ်ခုဖြစ်တဲ့အချိန် ခေါ်ဖို့ caller က ကြိုပေးထားတဲ့ function ပါ။ Route Detail ကို ဘယ် screen ကနေ ဖွင့်လဲဆိုတဲ့ ဆုံးဖြတ်ချက်ကို parent ဆီ ထားရပါတယ်။

## UI အပြောင်းအလဲ တစ်ခုမှာ ဘယ်အပိုင်းကို ပြင်မလဲ

Designer က `Live` အတွက် status badge ထဲ dot ထည့်ချင်တယ်။ Color token နဲ့ badge component ကို ပြောင်းရုံနဲ့ ပြန်သုံးထားတဲ့ screen တွေမှာ အတူပြောင်းမယ်။ **Design token** က app အနှံ့ တူအောင်သုံးတဲ့ color၊ spacing သို့မဟုတ် typography တန်ဖိုးအတွက် နာမည်ပေးထားတဲ့ variable ပါ။ `statusLiveColor` လို့ အဓိပ္ပါယ်ပေးထားရင် dark theme မှာ အရောင် ပြန်သတ်မှတ်နိုင်ပါတယ်။

အသုံးပြုသူက အစိမ်းနဲ့ အဝါကို ခွဲလို့မရနိုင်တဲ့အတွက် dot နဲ့အတူ `Live` စာသားကိုပါ ပြပါ။ **Semantics** က screen reader လို assistive technology က UI ကို အဓိပ္ပါယ်နဲ့ သိနိုင်အောင် app ကပေးတဲ့ အချက်အလက်ပါ။ `Route 12, arrives at 8:21, scheduled` လို့ ကြားရရင် row သိနိုင်တယ်။ Countdown seconds ပြောင်းတိုင်း အလိုအလျောက် ကြေညာရင် screen reader သုံးသူကို အနှောင့်အယှက်ဖြစ်နိုင်လို့ status အရေးကြီးစွာ ပြောင်းတဲ့အခါ ပေးမယ့် feedback ကို ရွေးပါ။

## Board ကို Layout ကွဲတဲ့ Host နှစ်ခုမှာ စမ်းပါ

Phone portrait အတွက် arrival rows ကို route၊ time၊ status အစဉ်ထားပါ။ Text size ကြီးချိန် status ကို နောက်တစ်ကြောင်းဆင်းနိုင်အောင် row layout ပေးပါ။ Tablet မှာ မှတ်တိုင် list နဲ့ board ကို side-by-side ပြနိုင်တယ်။ Layout မတူသော်လည်း badge ရဲ့ meaning နဲ့ tap event တူပါတယ်။ ETA စာသား၊ locale-dependent time display နဲ့ တစ်နေ့ကျော်တဲ့ခရီးတွေကို fixture နဲ့ စမ်းပါ။ `08:05` တန်ဖိုးကို model ထဲက အဆင်သင့် format ချထားရင် time format နဲ့ timezone ပြောင်းချိန် ပြန်ပြင်ရခက်နိုင်ပါတယ်။

ဘယ် screen တိုင်းမှာ ရှိမှ reuse လုပ်မယ်ဆိုတဲ့ စည်းကမ်း တစ်ခု သတ်မှတ်စရာ မလိုပါဘူး။ Layout တူပေမယ့် meaning မတူတဲ့အခါ component အပြည့်ကို ချက်ချင်း စုမယ့်အစား badge နဲ့ spacing လို တည်ငြိမ်တဲ့ အစိတ်အပိုင်းကို စုပါ။ Feature-specific wording၊ state နဲ့ navigation ကို screen နားမှာပဲ ထားလို့ရပါတယ်။

## နားလည်မှု စစ်ဆေးရန်

**မေးခွန်း။** Saved Stops နဲ့ Arrival Board နှစ်ခုလုံးမှာ တူတဲ့ badge ရှိလို့ widget က bookmark အခြေအနေကိုပါ သိသင့်သလား။

**အဖြေ။** Badge contract ထဲက label နဲ့ visual state လောက် သိရင် လုံလောက်ပါတယ်။ Bookmark workflow ကို Saved Stops feature မှာ ထားပါ။ Badge ရဲ့ responsibility ကို ဆက်ထိန်းထားနိုင်ပါတယ်။

[Flutter Accessibility Guide](https://docs.flutter.dev/ui/accessibility)
