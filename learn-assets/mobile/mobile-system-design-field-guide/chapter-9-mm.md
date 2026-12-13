---
title: "၉။ CityRide Capstone နှင့် System Design Review"
---

Weekend demo မတိုင်ခင် နွယ်လာစမ်းတဲ့ phone မှာ network ပိတ်ထားတယ်ဆိုပါစို့။ `S42` ကို အရင်ဖွင့်ထားလို့ board ပြန်ပေါ်လာတယ်။ `S07` ကို link နဲ့ဖွင့်တော့ အရင် data မရှိလို့ `Try again` ပေါ်တယ်။ Demo အောင်မအောင်ကို happy path တစ်ခုတည်းနဲ့ မဆုံးဖြတ်ပါနဲ့။ အဲဒီ behavior နှစ်ခုကို အစအဆုံး တည်ဆောက်ပြီး design review မှာ ဘာကြောင့် ခွဲပြထားသလဲ ရှင်းပြပါမယ်။

## Project ကို တည်ဆောက်ပါ

ကိုယ်ကျွမ်းကျင်တဲ့ mobile stack ရဲ့ project root မှာ `Saved Stops`၊ `Arrival Board` နဲ့ `Route Detail` screens သုံးခုဆောက်ပါ။ အစပိုင်းမှာ fixture-driven repository သုံးပါ။ အောက်က table က app စဖို့ လုံလောက်တဲ့ sample data ပါ။ `S07` အတွက် empty response fixture တစ်ခုနဲ့ network failure တစ်ခု သီးခြားပြင်ထားပါ။

| Stop | Route | Observed at | Expected arrival | Source |
| --- | --- | --- | --- | --- |
| S42 | 12 | 08:10:00 | 08:13:00 | live feed |
| S42 | 7 | — | 08:21:00 | schedule |
| S07 | — | — | — | successful empty fixture |

ဇယားက အချိန်တွေကို တစ်နေ့တည်း၊ တစ် timezone တည်းအဖြစ် ယူထားပါတယ်။ Actual code မှာ absolute timestamp ဖြင့် သိမ်းပြီး local display timezone ကို format လုပ်တဲ့အချိန် ရွေးပါ။

1. **First slice** — App စချိန် `Saved Stops` မှာ `S42` ကို seed data အဖြစ် ထည့်ပြပါ။ `S42` နှိပ်လိုက်ရင် Route 12 နဲ့ Route 7 မြင်ရပါမယ်။
2. **Data policy** — Board မှာ fake clock နဲ့ 08:10 ကို set ပါ။ Snapshot ကို အရင်ရပြီး network error simulation လုပ်ပါ။ `S42` ပြန်ဖွင့်ရင် cached rows နဲ့ timestamp ရှိရပါမယ်။
3. **Reusable route** — `RouteBadge` ကို summary နဲ့ detail မှာ ပြန်သုံးပါ။ Widget မှာ repository ထည့်ပေးဖို့မလိုဘဲ model နှင့် callback နဲ့ ရေးပါ။
4. **Navigation** — Development အစမှာ `Open S07 link` လို local dev action က URL string ကို router ဆီ ပေးစမ်းပါ။ အပြီးသတ် device test မှာ platform deep-link configuration တပ်ပြီး actual OS entry ကိုပါ စမ်းပါ။
5. **Controlled failures** — Test clock ကို ရွှေ့ပြီး `S42` ကို stale ဖြစ်စေပါ။ `S07` အတွက် success-empty၊ timeout နှစ်ခုကို ပြောင်းစမ်းပါ။ Cached data မရှိခင် timeout ဖြစ်ရင် retry UI ပေါ်ကြောင်း စစ်ပါ။

## Acceptance checklist

- [ ] Cold start link `S42` ဖွင့်လျှင် Board ရောက်ပြီး Back နှိပ်လျှင် Home ရောက်တယ်။
- [ ] Saved Stops ကနေ `S42` ဖွင့်လျှင် Back နှိပ်တဲ့အခါ Saved Stops ပြန်ရောက်တယ်။
- [ ] Cache ရှိတဲ့ timeout မှာ timestamp မပြောင်းဘဲ stale board ကို ဖတ်နိုင်တယ်။
- [ ] Cache မရှိတဲ့ timeout နဲ့ API အောင်မြင်တဲ့ empty list က မြင်ကွင်း မတူဘူး။
- [ ] လက်ရှိ `S07` board ကို ပြနေချိန် နောက်ကျရောက်လာတဲ့ `S42` response က UI ကို ပြန်မဖုံးဘူး။
- [ ] စာလုံးအရွယ်ကြီးနေလည်း status ကို ဖတ်လို့ရတယ်။ Screen reader က route number နဲ့ arrival status ကို ဖတ်ပေးတယ်။
- [ ] App process restart ဖြစ်ချိန် durable cache ရှိလျှင် board ကို ပြန်တည်ဆောက်နိုင်တယ်။

## Review ကို ရလဒ်ကနေ စပါ

Architecture review မှာ ပထမဆုံး `S42` board ဖွင့်ပြပြီး **user goal → failure → design decision → test** အစဉ် လိုက်ပြောပါ။ ဥပမာ “လိုင်းမရတဲ့ မှတ်တိုင်မှာ user က ခရီးရွေးချင်တယ်။ Live data မရင် cache ကို timestamp နဲ့ ပြထားတယ်။ ETA ဟောင်းနေတဲ့အခါ live badge မပြတော့တာကို fake clock ဖြင့် စစ်ထားတယ်” လို့ ရှင်းနိုင်ပါတယ်။

Production feedback အတွက် `board_opened` နဲ့ `board_rendered` ကြား latency ကို ကြည့်နိုင်ပါတယ်။ `board_rendered` event မှာ `source=cache/live` လို coarse category ကို သုံးပါ။ User location သို့မဟုတ် individual journey အချက်အလက် မလိုဘဲ UI timing ခွဲဝေကြည့်နိုင်ပါတယ်။ Slow devices အတွက် loading indicator သက်သာပေမယ့် board row ရောက်လာတာ တကယ်မြန်သလားကို measurement နဲ့ ပြန်ကြည့်ပါ။

ဒီ Guide ထဲက figures နဲ့ tables က CityRide design ကို ဆွေးနွေးဖို့ သုံးတဲ့ နမူနာများပါ။ ကိုယ့် implementation အောင်မြင်တယ်ဆိုတာ အပေါ်က checklist ဖြင့် device နဲ့ test suite ထဲမှာ စစ်ပါ။

**မေးခွန်း။** Network request ပိုမြန်လာပေမယ့် cached data တော်တော်များများက လွဲနေတယ်ဆို feature နောက်ထပ် ဆက်ထုတ်သင့်ပြီလား။

**အဖြေ။** Release criterion မှာ data မှန်ကန်မှု ပါရမယ်။ Freshness policy နဲ့ cache write ordering ကို အရင်စစ်ပြီး ထိုစည်းကမ်းကို automatic test နဲ့ ဖမ်းထားပါ။
