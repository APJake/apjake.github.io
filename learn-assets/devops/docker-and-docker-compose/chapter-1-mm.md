---
title: "၁။ Image၊ Container နဲ့ Local Lab ပြင်ဆင်မယ်"
---

Order Tracker app ရဲ့ mock response ကို backend အစစ်နဲ့ စမ်းချင်တယ်ဆိုပါစို့။ ကိုယ့် laptop မှာ Python ရှိတယ်။ တခြား developer ရဲ့ computer မှာ Python version ကွာပြီး PostgreSQL တင်မထားသေးဘူး။ နှစ်ယောက်လုံး တူတဲ့ app runtime နဲ့ database version ကို စမ်းနိုင်ဖို့ API နဲ့ database အတွက် Docker images သုံးပါမယ်။

| အခန်း | Lab ပြီးရင် လုပ်နိုင်မယ့်အရာ |
| --- | --- |
| ၁ | Docker engine စစ်ပြီး image တစ်ခုကနေ containers သီးခြား ဖွင့်မယ် |
| ၂ | Order Tracker ရဲ့ read-only API ကို Dockerfile နဲ့ build မယ် |
| ၃ | Compose နဲ့ API၊ PostgreSQL၊ network နဲ့ config ချိတ်မယ် |
| ၄ | Named volume နဲ့ data ကျန်တာ၊ DB ပျက်ချိန် API ဘာပြန်လဲ စမ်းမယ် |
| ၅ | Stack ကို ကိုယ်တိုင်စစ်ပြီး API port ကို config နဲ့ ပြောင်းမယ် |

## Tools နဲ့ project folder ပြင်ပါ

Docker Desktop သို့မဟုတ် Docker Engine နဲ့ `docker compose` CLI လိုပါတယ်။ Terminal မှာ `curl` သို့မဟုတ် HTTP client တစ်ခု အသုံးပြုနိုင်ရမယ်။ Windows မှာ commands တွေကို WSL shell ကနေ run ရင် နောက်အခန်းက heredoc syntax ကို တန်းသုံးနိုင်ပါတယ်။ နမူနာ API က Python နဲ့ PostgreSQL ကို containers ထဲ run လို့ lab အတွက် host ဘက်မှာ နှစ်ခုလုံး သီးသန့် install လုပ်စရာ မလိုပါဘူး။ [Docker Desktop](https://docs.docker.com/desktop/) · [Install Docker Compose](https://docs.docker.com/compose/install/)

```bash
docker --version
docker compose version
docker info --format '{{.ServerVersion}}'
mkdir -p order-tracker-compose/db
cd order-tracker-compose
```

`docker --version` က terminal မှာ CLI တင်ထားကြောင်း ပြတယ်။ `docker info` က Docker engine ကိုပါ တကယ် ချိတ်လို့ရမရ စစ်ပေးတယ်။ ပထမ command အောင်ပြီး `Cannot connect to the Docker daemon` ရရင် Docker Desktop ဖွင့်ထားလား၊ Engine စထားလား၊ ကိုယ်ရွေးထားတဲ့ Docker context က local engine ကို ညွှန်လား စစ်ပါ။ `docker compose` ကို မသိရင် Compose plugin ထည့်ပြီး terminal အသစ် ဖွင့်ပါ။ နောက်ပိုင်း commands တွေကို အပေါ်မှာ ဖန်တီးထားတဲ့ project folder မှာ run ပါ။

## Container တစ်ခုကို လက်တွေ့ ဖွင့်ကြည့်မယ်

```bash
docker pull python:3.13-slim
docker run --rm python:3.13-slim python --version
docker run --rm python:3.13-slim python -c 'print("Order Tracker runtime is ready")'
```

Expected output က `Python 3.13.x` နဲ့ `Order Tracker runtime is ready` ပါ။ Patch version က pull လုပ်တဲ့ အချိန်အလိုက် ကွာနိုင်ပါတယ်။ `python:3.13-slim` က Python runtime ပါတဲ့ Docker image နာမည်နဲ့ tag ပါ။ **Tag** က image version သို့မဟုတ် variant တစ်ခုကို ရွေးတဲ့ label ဖြစ်ပြီး အချိန်ကြာရင် tag တူတူက image build အသစ်ကို ညွှန်းနိုင်ပါတယ်။ Release တစ်ခုကို အတိအကျ ပြန်တည်ဆောက်ဖို့ လိုရင် digest pin လုပ်နိုင်ပါတယ်။

**Image** က runtime၊ app files နဲ့ ပုံမှန် run မယ့် command ပါတဲ့ ဖတ်သုံးနိုင်သော package ဖြစ်ပါတယ်။ **Container** က အဲဒီ image ကို သုံးပြီး ဖန်တီးထားတဲ့ သီးသန့် process environment ပါ။ အပေါ်က `docker run` နှစ်ကြိမ်က image တူတူနဲ့ container တစ်ခုစီ ဖွင့်ပါတယ်။ `--rm` ကြောင့် command ပြီးသွားတဲ့ container က ရှင်းသွားတယ်။ နောက် `run` မှာ cached image ကို ဆက်သုံးနိုင်ပါတယ်။

Container ထဲမှာ file တစ်ခု ရေးလိုက်ရင် container ရဲ့ write လုပ်နိုင်တဲ့ layer ထဲကို ရောက်တယ်။ `docker stop` နဲ့ ခဏရပ်ပြီး container တူတူ ပြန်စရင် ရှိနေနိုင်တယ်။ Container ကို ဖျက်ပြီး image ကနေ အသစ်လုပ်ရင် file အဟောင်း မပါတော့ပါဘူး။ PostgreSQL data ကို အဲဒီ layer တစ်ခုတည်းမှာ မထားသင့်တဲ့ အကြောင်းက ဒါပါ။ အခန်း ၄ မှာ named volume နဲ့ ခွဲထားတာကို စမ်းမယ်။

**နားလည်မှုစစ်ဆေးချက်။** `docker run --rm ...` ပြီးရင် `docker image ls python` ထဲမှာ image ကျန်နိုင်သလား။ **အဖြေ။** ကျန်နိုင်ပါတယ်။ `--rm` က အဆုံးသတ်သွားတဲ့ container ကို ရှင်းတာပါ။ Image ကို နောက်ထပ် container အတွက် ရှိနေစေပါတယ်။

[Images and containers](https://docs.docker.com/learn/content/what-is-a-container/) · [docker run reference](https://docs.docker.com/reference/cli/docker/container/run/)
