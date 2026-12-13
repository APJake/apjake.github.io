---
title: "Deploy၊ CI/CD၊ Rollback နဲ့ Docker"
---

Mobile app မှာ build တစ်ခုထုတ်ပြီး test ပြီးမှ release လုပ်သလို web မှာလည်း အဆင့်လိုက် သွားပါတယ်။ **Artifact** ဆိုတာ deploy လုပ်မယ့် ထွက်ကုန်ပါ။ ဥပမာ site files ပါတဲ့ `.tar.gz`၊ API package သို့မဟုတ် container image ဖြစ်နိုင်တယ်။

![Version r2 ကို CI မှာ build နဲ့ test လုပ်တယ်။ တူညီတဲ့ artifact ကို staging ပြီးမှ production တင်တယ်။ Smoke test fail ရင် r1 ကို ပြန်တင်တယ်။](release-and-rollback.png)

ဥပမာ `r1` က လက်ရှိ live version ပါ။ `/health` response မှာ `version` field ထည့်ထားတဲ့ `r2` ကို ထုတ်မယ်။ **Artifact ကို တစ်ခါပဲ build လုပ်ပါ။** Staging မှာ `r2` test အောင်ရင် အဲဒီ package ကို production မှာ ထပ်သုံးတာက စမ်းခဲ့တဲ့ build အတိအကျ live ဖြစ်စေပါတယ်။ Staging နဲ့ production မှာ DB URL လို runtime config တွေ သီးခြားသုံးပါ။

| အဆင့် | ဘာလုပ်လဲ | ဥပမာ |
| --- | --- | --- |
| **CI (Continuous Integration)** | Push/PR တစ်ခုတိုင်း build နဲ့ automated tests run | GitHub Actions က `/health` နဲ့ missing route ကို စမ်းတယ် |
| **Staging** | Production နဲ့ တတ်နိုင်သလောက် တူတဲ့ စမ်းသပ် environment | Test data နဲ့ artifact ကို တင်ပြီး mobile test build ကနေ ခေါ်တယ် |
| **CD (Continuous Delivery/Deployment)** | Test အောင်တဲ့ artifact ကို deploy လုပ်ဖို့ အသင့်ထား သို့မဟုတ် အလိုအလျောက် တင် | Delivery မှာ production တင်ဖို့ approve လုပ်နိုင်တယ်။ Deployment မှာ အောင်မြင်တဲ့ change က production ကို အလိုအလျောက် သွားတယ် |
| **Smoke test** | Deploy ပြီး အဓိကအလုပ်တွေ အမြန်စမ်း | `/health` က `200` ရလား၊ site ဖွင့်လား၊ login လုပ်လို့ရလား |
| **Rollback** | အလုပ်လုပ်ခဲ့တဲ့ version ကို ပြန်တင် | Commit SHA နဲ့ မှတ်ထားတဲ့ artifact အဟောင်းကို ပြန်တင်ပြီး smoke test ထပ်လုပ် |

## VPS တစ်လုံးနဲ့ စမယ်

1. Repo ကနေ build/test လုပ်ပြီး version နံပါတ် သို့မဟုတ် commit SHA နဲ့ artifact သိမ်းပါ။ Staging မှာ စမ်းခဲ့တဲ့ artifact ကို production မှာ သုံးပါ။
2. Production မှာ လက်ရှိ release ကို rollback အတွက် သိမ်းထားပါ။ Static site ကို release directory အသစ်မှာ အရင်ဖြည်ပြီး Caddy ရဲ့ `root` ကို directory အသစ်ဆီ ပြောင်းပါ။ API artifact အသစ်ကို တင်ပြီး API service restart လုပ်ပါ။ VPS တစ်လုံးတည်းမှာ restart လုပ်ရင် ခဏ request ပြတ်နိုင်ပါတယ်။
3. Deploy ပြီး `curl -fsS https://api.example.com/health` နဲ့ စစ်ပါ။ App ရဲ့ အဓိက flow ကိုပါ စမ်းပါ။ ပြဿနာရှိရင် static site `root` ကို directory အဟောင်းဆီ ပြန်ညွှန်းပြီး validate/reload လုပ်ပါ။ API အတွက် artifact အဟောင်းပြန်တင်ပြီး service restart လုပ်ပါ။

ဥပမာ `r2` မှာ `/health` က `200` ပြန်ပေမယ့် mobile app က order list မရတော့ဘူးဆို smoke test ထဲမှာ order list ပါ စစ်မှ သိမယ်။ API artifact `r1` ပြန်တင်၊ service restart လုပ်ပြီး `/health` နဲ့ order list နှစ်ခုလုံး ပြန်စမ်းပါ။ Release note ထဲမှာ အရင် run နေတဲ့ version၊ တင်လိုက်တဲ့ version နဲ့ ပြန်ထားတဲ့ version ကို မှတ်ထားရင် log နဲ့ တိုက်စစ်ရလွယ်ပါတယ်။

**Migration** ဆိုတာ database schema ကို version အလိုက် ပြောင်းတာပါ။ App version အဟောင်းနဲ့ schema အသစ် အလုပ်လုပ်နိုင်အောင် column အသစ်ထည့်တာလို ပြောင်းလဲမှုကို အရင်လုပ်ပြီး column အဟောင်း ဖယ်တာကို နောက် release ထိ ရွှေ့နိုင်ပါတယ်။ Data ဖျက်တဲ့ migration ပြီးရင် app rollback တစ်ခုတည်းနဲ့ data ပြန်မရလို့ backup နဲ့ restore plan ကို ကြိုပြင်ပါ။

## Docker ကို ဘယ်အချိန် ထည့်မလဲ

**Image** က app နဲ့ dependencies ကို ထုပ်ထားတဲ့ template ပါ။ **Container** က image ကို run ထားတဲ့ instance ပါ။ **Volume** က container ပြန်ဖန်တီးတာနဲ့အတူ မပျောက်စေချင်တဲ့ data ထားတဲ့ storage ပါ။ **Registry** က images တွေ push/pull လုပ်တဲ့နေရာပါ။ VPS တစ်လုံးမှာ အခန်း ၇ က `systemd` နဲ့ စလို့ရပြီး environment တွေ တစ်သမတ်တည်း run ဖို့လိုလာရင် Docker ထည့်စဉ်းစားပါ။ Image tag သို့မဟုတ် digest ကို version နဲ့ အတိအကျ မှတ်ထားရင် rollback လုပ်ရလွယ်ပါတယ်။

[GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · [Docker Volumes](https://docs.docker.com/engine/storage/volumes/)
