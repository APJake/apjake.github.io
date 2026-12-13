---
title: "API Design That Mobile Apps Love to Use"
---

Mobile app တွေအတွက်  
ရေရှည်အသုံးဝင်တဲ့ API Design

URL၊ status code၊ error၊ pagination နဲ့ version တွေကို senior developer တစ်ယောက်လို စဉ်းစားတတ်ဖို့ လေ့လာပါမယ်။ နှစ်နှစ်ကြာပြီး app release ငါးခု ထွက်သွားချိန်မှာလည်း API ဆက်အလုပ်လုပ်နေဖို့ ရည်ရွယ်ပါတယ်။

**ဒီနေ့ရဲ့ ရည်မှန်းချက်**  
AI ရေးပေးတဲ့ API ကိုကြည့်ပြီး release မလုပ်ခင်မှာပဲ “ဒီနေရာက နောက်ပိုင်း ဘာကြောင့်ပြဿနာတက်နိုင်သလဲ” ဆိုတာ ရှင်းပြနိုင်ရပါမယ်။

| Block | Time | |
| --- | --- | --- |
| Read | 60 min | Parts 1–8 နဲ့ code |
| Break | 10 min | ခဏအနားယူပါ |
| Quiz | 30 min | မေးခွန်း 30 ခု |

Technical terms ကို English အတိုင်း ထိန်းထားသော မြန်မာပြန်မူ  
Backend concepts အတွက် ရှင်းလင်းချက်များ ပါဝင်သည်

## မစခင် သိထားရန်

### ဒီမြန်မာပြန်မူအကြောင်း

Mobile developer တစ်ယောက်အတွက် နားလည်ရလွယ်အောင် မူရင်းသင်ခန်းစာကို မြန်မာလို ပြန်ရေးထားပါတယ်။ Technical terms၊ code၊ JSON fields နဲ့ endpoint paths တွေကို English အတိုင်း ထိန်းထားပါတယ်။ Backend-specific term တွေအတွက် သက်ဆိုင်ရာနေရာအောက်မှာ ရှင်းလင်းချက် box ထည့်ထားပါတယ်။

မူရင်း ၈ ပိုင်း၊ examples၊ review checklist၊ quiz မေးခွန်း ၃၀ နဲ့ answer key အားလုံး ပါဝင်ပါတယ်။ ထပ်ဖြည့်ထားတဲ့ ရှင်းလင်းချက်နဲ့ correction တွေကို သီးခြားအမှတ်အသားလုပ်ထားပါတယ်။ Reading time တွေက မူရင်းသင်ခန်းစာရဲ့ ခန့်မှန်းချိန် ဖြစ်ပါတယ်။

မစခင် ဖတ်ရန် · 3 min

မနေ့က Go code ကို **ဖတ်တတ်ဖို့** လေ့လာခဲ့ပါတယ်။ ဒီနေ့တော့ **အဲဒီ Go code က client ဆီ ဘယ်လို API ကို expose လုပ်မလဲ** ဆိုတာ design လုပ်ပါမယ်။ Mobile developer ဖြစ်တဲ့အတွက် API အမျိုးမျိုး သုံးဖူးပြီးသားပါ။ Status code ကို အဆင်ပြေသလို ပြန်တာ၊ list ရသင့်တဲ့နေရာမှာ `null` ပြန်တာ၊ ဘာဖြစ်တာမှန်းမသိရဘဲ “Something went wrong” လို့ပဲ ပြန်တဲ့ error တွေကိုလည်း ကြုံဖူးမှာပါ။ ဒီနေ့ အဲဒီ API တွေကို ကိုယ်တိုင် တာဝန်ယူရေးဆွဲမယ့်ဘက်ကနေ စဉ်းစားပါမယ်။

ဘာကြောင့် API design ကို အရင်လုပ်ရသလဲ။ Code ကို တစ်ရက်အတွင်း ပြန်ရေးလို့ရပေမယ့် **API က client ကို ပေးထားတဲ့ ကတိတစ်ခု** ဖြစ်လို့ပါ။ App Store ပေါ်က app version တစ်ခုဟာ `/v1/orders` ကို ခေါ်နေပြီဆိုရင် နောက်ဆုံး user ကပါ update လုပ်ပြီးသွားတဲ့အထိ အဲဒီ contract ကို ဆက်ထိန်းထားရပါတယ်။ AI က handler ကို စက္ကန့်ပိုင်းအတွင်း ရေးပေးနိုင်ပေမယ့် ဘယ်လို contract ပေးမလဲဆိုတာတော့ ကိုယ့်အစား ဆုံးဖြတ်မပေးနိုင်ပါဘူး။

**API contract**

Client နဲ့ server နှစ်ဖက်ကြား သဘောတူထားတဲ့ URL, request/response field, type, status code နဲ့ error behavior တွေကို ဆိုလိုပါတယ်။ Mobile app ရဲ့ decoder နဲ့ UI logic က အဲဒီ contract ကို အားကိုးပြီး အလုပ်လုပ်နေတာပါ။



### ဒီသင်ခန်းစာကို ဘယ်လိုလေ့လာမလဲ

Day 1 လိုပဲ အပိုင်းတိုင်းရဲ့ အဆုံးမှာ **Review rules** box ပါပါတယ်။ ကိုယ့် review checklist ထဲ ထည့်ထားပါ။ သင်ခန်းစာအဆုံးမှာ **API review checklist** နဲ့ Quiz ပါပါတယ်။ စာပြန်မကြည့်ဘဲ Quiz ကို အရင်ဖြေပါ။ ပြီးမှ Answer key နဲ့စစ်ပြီး မှားသွားတဲ့ အပိုင်းတွေကို ပြန်ဖတ်ပါ။

### မာတိကာ

| Part | Topic | Time |
| --- | --- | --- |
| 1 | Think like the API owner | 6 min |
| 2 | Resources, URLs and HTTP methods | 8 min |
| 3 | Status codes that actually matter | 7 min |
| 4 | Request and response shape (JSON rules) | 9 min |
| 5 | Errors the client can use | 7 min |
| 6 | Lists: pagination, filtering, sorting | 8 min |
| 7 | Safe writes: idempotency, PATCH, conflicts | 8 min |
| 8 | Versioning and changing an API without breaking apps | 7 min |
| Checklist | API review checklist | — |
| Quiz | မေးခွန်း 30 ခု၊ အဆုံးမှာ Answer key ပါဝင်ပါတယ် | 30 min |

### AI နဲ့အလုပ်လုပ်တဲ့အခါ ကိုယ့်တာဝန်

AI ကိုသုံးပြီး vibe-code လုပ်မယ်ဆိုရင် ဒီနေ့သင်ခန်းစာဟာ နှစ်ပတ်စာ သင်တန်းထဲမှာ အရေးကြီးဆုံး အပိုင်းတစ်ခုပါ။ AI က implementation ကို ရေးပေးသူပါ။ **ကိုယ်က API owner ပါ။** ကိုယ့်တာဝန်က URL, data shape နဲ့ error တွေပါဝင်တဲ့ contract ကို ရေးဆွဲဖို့နဲ့ အဲဒီ contract ကို ချိုးဖောက်တဲ့ code ကို review မှာ လက်မခံဖို့ ဖြစ်ပါတယ်။

## Part 1. API owner တစ်ယောက်လို စဉ်းစားခြင်း

Mobile view နဲ့ server view · 6 min

Mobile ဘက်မှာ “ဒီ screen က ဘာ data လိုသလဲ” လို့ မေးပါတယ်။ Server ဘက်မှာတော့ “**Client အားလုံးက နှစ်ပေါင်းများစွာ ဘာတွေလိုမလဲ။ API ကို မှားသုံးရင် ဘာဖြစ်မလဲ**” လို့ မေးရပါတယ်။

### Design စဉ်းစားပုံ ပြောင်းစေမယ့် အချက် ၄ ချက်

1. **Client တွေကို ကိုယ်က ထိန်းချုပ်လို့မရပါဘူး။** App version အဟောင်းတွေက user ရဲ့ဖုန်းထဲမှာ နှစ်နဲ့ချီ ကျန်နေနိုင်ပါတယ်။ တချို့ user တွေက လုံးဝ update မလုပ်ပါဘူး။ ကိုယ့် API ကို web app, partner app နဲ့ script တွေကလည်း ခေါ်နိုင်ပါတယ်။
2. **Client တွေက retry လုပ်ပါတယ်။** Mobile network ပြတ်သွားနိုင်ပြီး timeout ဖြစ်ရင် app က request ကို ပြန်ပို့တတ်ပါတယ်။ Server က request တစ်ခုတည်းကို နှစ်ကြိမ် လက်ခံရနိုင်တာကြောင့် အဲဒီအခြေအနေအတွက် ကြိုတင် design လုပ်ပါ။ Part 7 မှာ ဆက်လေ့လာပါမယ်။
3. **Client ပို့တဲ့ data ကို အလိုအလျောက် မယုံရပါဘူး။** Request ထဲက user ID, price, role, limit စတာတွေကို ပြောင်းပို့နိုင်ပါတယ်။ ဘာက မှန်ကန်ပြီး ဘာကို ခွင့်ပြုမလဲဆိုတာ server က ဆုံးဖြတ်ရပါတယ်။
4. **API ကို ပြောင်းရတဲ့ ကုန်ကျစရိတ်က ကြီးပါတယ်။** Go code ထဲမှာ field name ပြောင်းတာက 5 စက္ကန့်ပဲ ကြာနိုင်ပေမယ့် app release အမျိုးမျိုးနဲ့ ပြန်ညှိဖို့ လနဲ့ချီ ကြာနိုင်ပါတယ်။ Part 8 မှာ ဆက်လေ့လာပါမယ်။

### ဘယ် API style ကို ရွေးမလဲ

| Style | ဘယ်အခါ သုံးမလဲ | Senior ရဲ့ default ရွေးချယ်မှု |
| --- | --- | --- |
| **REST + JSON** | Mobile app, web app, public API နဲ့ partner API တွေအတွက်။ `curl` နဲ့ debug လုပ်ရလွယ်ပြီး HTTP caching နဲ့လည်း တွဲသုံးနိုင်ပါတယ်။ | **ဒီကနေ စပါ။** ပုံမှန်ရွေးချယ်မှုအဖြစ် သုံးလို့ရပါတယ်။ |
| **gRPC** | ကိုယ့် backend အတွင်း service တစ်ခုနဲ့တစ်ခု ဆက်သွယ်တဲ့အခါ။ Typed contract နဲ့ generated code ကိုသုံးပြီး လျင်မြန်စွာ ဆက်သွယ်နိုင်ပါတယ်။ | နောက်ပိုင်း ကိုယ့် service တွေ အချင်းချင်း ဆက်သွယ်ဖို့ လိုလာတဲ့အခါ စဉ်းစားပါ။ |
| **GraphQL** | Data တူပေမယ့် client တစ်ခုစီက လိုအပ်တဲ့ data shape တွေ အလွန်ကွာခြားတဲ့အခါ။ | ရွေးဖို့ အကြောင်းပြချက် ရှင်းရှင်းလင်းလင်းရှိမှ သုံးပါ။ Caching, security နဲ့ performance ပိုင်းမှာ ထပ်လုပ်ရတာတွေ ရှိပါတယ်။ |
| **WebSocket / SSE** | Chat, live score, progress လို live update တွေအတွက်။ | REST နဲ့ တွဲသုံးပါ။ REST တစ်ခုလုံးကို အစားထိုးစရာအဖြစ် မယူဆပါနဲ့။ |

**Service-to-service**

Mobile app က server ကို ခေါ်တာမျိုးမဟုတ်ဘဲ backend service တစ်ခုက နောက် backend service တစ်ခုကို ခေါ်တာပါ။ ဥပမာ order service က payment service ဆီ request ပို့တာမျိုး ဖြစ်ပါတယ်။

ဒီနေ့သင်ခန်းစာရဲ့ ကျန်အပိုင်းတွေမှာ **REST + JSON** ကို အဓိကထားပါမယ်။ မူရင်းသင်ခန်းစာက ကိုယ်တည်ဆောက်မယ့် API အများစုအတွက် ဒီရွေးချယ်မှုနဲ့ လုံလောက်နိုင်တယ်ဆိုတဲ့ သဘောနဲ့ “90% ခန့်” လို့ ဖော်ပြထားပါတယ်။ ဒါကို တိုင်းတာထားတဲ့ ကိန်းဂဏန်းတစ်ခုအဖြစ် မယူဆဘဲ လက်တွေ့ default ရွေးချယ်မှုအတွက် လမ်းညွှန်ချက်အဖြစ် ယူပါ။

### Contract ကို အရင် design လုပ်ပြီးမှ code ရေးပါ

Senior developer တစ်ယောက်က handler မရေးခင် API contract ကို အရင်ရေးပါတယ်။ အသုံးများတဲ့ standard format က **OpenAPI** ပါ။ Endpoint, field နဲ့ error တွေကို YAML file နဲ့ ဖော်ပြနိုင်ပါတယ်။ အဲဒီ file ကို mobile team ဆီပေးနိုင်သလို iOS/Android client code generate လုပ်ဖို့နဲ့ AI ကို implementation ရေးခိုင်းတဲ့အခါ source of truth အဖြစ်လည်း သုံးနိုင်ပါတယ်။

**OpenAPI / source of truth**

OpenAPI က API contract ကို machine ကပါ ဖတ်လို့ရအောင် ဖော်ပြတဲ့ specification ပါ။ Source of truth လို့ ဆိုတာက implementation နဲ့ documentation မတူရင် ဘယ် contract ကို အတည်ယူမလဲဆိုတဲ့ တစ်နေရာတည်းသော ကိုးကားချက်ကို ဆိုလိုပါတယ်။

```yaml
# openapi.yaml (small piece)
paths:
  /v1/notes/{id}:
    get:
      summary: Get one note
      responses:
        "200": { $ref: "#/components/responses/Note" }
        "404": { $ref: "#/components/responses/Problem" }
```

### လက်တွေ့အသုံးဝင်တဲ့ Prompt ပုံစံ

AI ကို ဒီလို ရှင်းရှင်းလင်းလင်း ညွှန်ကြားနိုင်ပါတယ်။ Prompt ကို ကူးသုံးလို့ရအောင် English အတိုင်း ထားထားပါတယ်။

> Here is `openapi.yaml`. Implement these endpoints in Go with `net/http`. Do not add, rename or remove any field, status code or endpoint. If the spec is unclear, ask me instead of guessing.

အဓိပ္ပာယ်က “ပေးထားတဲ့ contract အတိုင်းပဲ implement လုပ်ပါ။ Field, status code နဲ့ endpoint တွေကို မပြောင်းပါနဲ့။ Spec မရှင်းရင် ခန့်မှန်းမယ့်အစား မေးပါ” ဆိုတာပါ။ နောက်ဆုံးစာကြောင်းက ပြန်ပြင်ရတဲ့ အချိန်အများကြီး သက်သာစေပါတယ်။



### Review rules — စစ်ဆေးရန်အချက်များ

- Endpoint တိုင်းကို OpenAPI သို့မဟုတ် အနည်းဆုံး table အတိုလေးတစ်ခုနဲ့ အရင်ဖော်ပြထားပြီးမှ release လုပ်ပါ။
- Endpoint တိုင်းအတွက် “ဒီ request နှစ်ခါရောက်လာရင် ဘာဖြစ်မလဲ။ Client က မမှန်တဲ့ data ပို့ရင် ဘာဖြစ်မလဲ။ လွန်ခဲ့တဲ့ နှစ်နှစ်က app version က ခေါ်ရင် ဘာဖြစ်မလဲ” လို့ မေးပါ။
- Use case အတွက် design လုပ်ပါ။ Database table ကို API အဖြစ် တိုက်ရိုက် ကူးမချပါနဲ့။ API ဟာ database schema နဲ့ အတိအကျ တူစရာမလိုပါဘူး။

## Part 2. Resources, URLs နဲ့ HTTP methods

URL မှာ noun၊ HTTP method မှာ action · 8 min

**Resource** ဆိုတာ API က စီမံပေးနေတဲ့ အရာတစ်ခုပါ။ User, note, order စတာတွေကို resource အဖြစ် ယူနိုင်ပါတယ်။ URL က ဘယ် resource လဲဆိုတာ ဖော်ပြပြီး HTTP method က အဲဒီ resource ကို ဘာလုပ်ချင်သလဲဆိုတာ ဖော်ပြပါတယ်။

```http
GET    /v1/notes          # list notes
POST   /v1/notes          # create a note
GET    /v1/notes/{id}     # get one note
PATCH  /v1/notes/{id}     # change some fields
PUT    /v1/notes/{id}     # replace the whole note
DELETE /v1/notes/{id}     # delete it

GET    /v1/users/{id}/notes # notes that belong to a user
GET    /v1/me/notes         # notes of the logged-in user (common for mobile)
```

### URL ရေးတဲ့အခါ လိုက်နာရန်

1. **Noun, plural နဲ့ lowercase ကို သုံးပါ။** `/notes` လို့ ရေးပါ။ `/getNotes` သို့မဟုတ် `/Note` လို့ မရေးပါနဲ့။
2. **စကားလုံးတစ်ခုထက်ပိုတဲ့ path အတွက် kebab-case သုံးပါ။** ဥပမာ `/payment-methods` ဖြစ်ပါတယ်။
3. **Nesting ကို တစ်ဆင့်လောက်ပဲ ထားပါ။** `/users/{id}/notes` က နားလည်လွယ်ပါတယ်။ `/users/{id}/notes/{noteId}/comments/{cid}/likes` လို အလွန်ရှည်တဲ့ path အစား `/comments/{cid}/likes` ကို သုံးပါ။
4. **Identity အတွက် path၊ option အတွက် query ကို သုံးပါ။** `/notes/{id}` က note တစ်ခုကို ရွေးတာပါ။ `/notes?done=true&sort=-created_at` က list ကို filter နဲ့ sort လုပ်ဖို့ပါ။
5. **CRUD နဲ့ ရှင်းရှင်းလင်းလင်း မဖော်ပြနိုင်တဲ့ action ကို sub-resource အဖြစ် ဖော်ပြနိုင်ပါတယ်။** `POST /v1/orders/{id}/cancel` က လုပ်ဆောင်ချက်ကို ရှင်းရှင်းလင်းလင်း ဖော်ပြပါတယ်။ ဒါကို မသဘာဝကျတဲ့ PATCH request ဖြစ်အောင် အတင်းမပြောင်းပါနဲ့။

### Methods: Safe နဲ့ Idempotent

Senior API review တွေမှာ မကြာခဏ ကြားရမယ့် စကားလုံးနှစ်လုံးက **safe** နဲ့ **idempotent** ပါ။

**Safe**

Client က data ကို ဖတ်ဖို့ပဲ တောင်းဆိုတာ ဖြစ်ပြီး resource ရဲ့ business state ကို ပြောင်းဖို့ မတောင်းဆိုတဲ့ method ကို ဆိုလိုပါတယ်။ ဥပမာ GET နဲ့ note ဖတ်တာကြောင့် note ကို မဖျက်သင့်၊ paid status ကို မပြောင်းသင့်ပါဘူး။ Access log ရေးတာလို server ရဲ့ နောက်ကွယ်က incidental operation တွေကိုတော့ ဒီစကားလုံးက တားမြစ်တာမဟုတ်ပါဘူး။

**Idempotent**

Request တူတူကို တစ်ကြိမ်လုပ်တာနဲ့ အကြိမ်များစွာလုပ်တာကြား server မှာ ရည်ရွယ်ထားတဲ့ နောက်ဆုံး effect တူနေခြင်းကို ဆိုလိုပါတယ်။ ဥပမာ note တစ်ခုကို DELETE နှစ်ခါခေါ်လည်း နောက်ဆုံးမှာ အဲဒီ note မရှိတော့တာပဲ ဖြစ်ပါတယ်။ HTTP response နှစ်ကြိမ်လုံး တူရမယ်လို့ မဆိုလိုပါဘူး။ ပထမအကြိမ် 204၊ နောက်အကြိမ် 404 ဖြစ်နိုင်ပါတယ်။

| Method | အသုံးပြုပုံ | Safe | Idempotent | ပုံမှန် success code |
| --- | --- | --- | --- | --- |
| `GET` | Read | Yes | Yes | 200 |
| `POST` | Create သို့မဟုတ် action တစ်ခုလုပ်ရန် | No | No | 201 (create), 200 သို့မဟုတ် 202 (action) |
| `PUT` | Resource တစ်ခုလုံး အစားထိုးရန် | No | Yes | 200 |
| `PATCH` | Field အချို့ကို ပြောင်းရန် | No | အာမခံမထားပါ | 200 |
| `DELETE` | ဖျက်ရန် | No | Yes | 204 |

### သတိထားရန်: Data ပြောင်းတဲ့ GET

AI က တစ်ခါတလေ `GET /notes/5/delete` သို့မဟုတ် state ပြောင်းသွားစေတဲ့ `GET /verify?token=...` ကို ရေးပေးတတ်ပါတယ်။ Browser က link ကို prefetch လုပ်နိုင်သလို proxy က GET ကို retry လုပ်နိုင်ပါတယ်။ Chat app က link preview လုပ်ဖို့ link ကို ဖွင့်နိုင်ပါတယ်။ အဲဒီလို preview လုပ်ရုံနဲ့ data ပျက်သွားတာမျိုး မဖြစ်သင့်ပါဘူး။ **GET ကို business data ပြောင်းလဲစေဖို့ မသုံးပါနဲ့။**

### Go 1.22+ မှာ Routing ရေးပုံ

```go
mux := http.NewServeMux()
mux.HandleFunc("GET /v1/notes", h.listNotes)
mux.HandleFunc("POST /v1/notes", h.createNote)
mux.HandleFunc("GET /v1/notes/{id}", h.getNote)
mux.HandleFunc("PATCH /v1/notes/{id}", h.updateNote)
mux.HandleFunc("DELETE /v1/notes/{id}", h.deleteNote)
mux.HandleFunc("POST /v1/notes/{id}/archive", h.archiveNote) // action

// inside a handler
id := r.PathValue("id")
```

အဆင်ပြေတဲ့အချက်တစ်ခုက client က `DELETE /v1/notes` ကို ပို့ပေမယ့် အဲဒီ path အတွက် GET နဲ့ POST ကိုပဲ register လုပ်ထားရင် Go က **405 Method Not Allowed** ကို ပြန်ပေးပါတယ်။ ဒီလို routing အတွက် extra library မဖြစ်မနေ ထည့်စရာ မလိုတော့ပါဘူး။ AI က အလေ့အထကြောင့် `gorilla/mux` သို့မဟုတ် `gin` ကို ထည့်တတ်ပါတယ်။ နှစ်ခုလုံး သုံးလို့ရပေမယ့် ကိုယ့် project အတွက် တကယ်လိုသလားဆိုတာ စဉ်းစားပါ။

### Mobile အတွက်: Chatty API မဖြစ်စေဖို့

Home screen တစ်ခုဖွင့်ဖို့ request 9 ခု လိုနေတယ်ဆိုရင် 3G connection မှာ နှေးမှာပါ။ Screen တစ်ခုရဲ့ လိုအပ်ချက်အတွက် `GET /v1/me/home` လို endpoint တစ်ခု ထပ်ထည့်လို့ရပါတယ်။ ဒါမှမဟုတ် ဆက်စပ် data ပါလာဖို့ `?expand=author` လို option ပေးလို့ရပါတယ်။ REST စည်းမျဉ်းနဲ့ အပြည့်အဝကိုက်ဖို့ထက် network round trip နည်းပြီး app သုံးရအဆင်ပြေဖို့ကို ဦးစားပေးပါ။

**Chatty API / round trip**

Screen တစ်ခုလုပ်ဆောင်ဖို့ request အသေးလေးတွေ အများကြီး ဆက်တိုက်ခေါ်နေရတဲ့ API ကို chatty API လို့ ခေါ်တတ်ပါတယ်။ Round trip က client က request ပို့ပြီး server response ပြန်ရတဲ့ အကြိမ်တစ်ကြိမ်ကို ဆိုလိုပါတယ်။ Mobile network latency မြင့်တဲ့အခါ request အရေအတွက်က user ခံစားရတဲ့ speed ကို သက်ရောက်စေပါတယ်။



### Review rules — စစ်ဆေးရန်အချက်များ

- `/createUser`, `/getAll` လို verb တွေကို URL မှာထည့်ထားရင် HTTP method ကို ကောင်းကောင်းအသုံးမချထားတာ ဖြစ်နိုင်ပါတယ်။ CRUD endpoint တွေကို ပြန်ပြင်ခိုင်းပါ။ အထက်မှာ ဖော်ပြထားတဲ့ explicit action endpoint တွေကတော့ ရည်ရွယ်ချက်ရှိတဲ့ ခြွင်းချက်ပါ။
- GET ကို business data ပြောင်းတဲ့ database write လုပ်ဖို့ သုံးထားရင် “အလုပ်လုပ်နေတယ်” ဆိုရင်တောင် design bug ဖြစ်ပါတယ်။
- Path parameter `{id}` ကို သုံးတဲ့အခါ “ဒီ user က ဒီ resource ကို access လုပ်ခွင့်ရှိသလား” စစ်ရပါတယ်။ Security အကြောင်းကို Day 5 မှာ ဆက်လေ့လာပါမယ်။

## Part 3. တကယ်အသုံးဝင်တဲ့ Status codes

မကြာခဏ သုံးရတဲ့ status code တွေ · 7 min

Client က response ရလာတဲ့အခါ အရင်ဆုံးစစ်တာ status code ပါ။ ကိုယ့် mobile code မှာ `if (code == 401) logout()` လို logic ရှိနေနိုင်ပါတယ်။ Server က 401 ကို မသင့်တဲ့နေရာမှာ ပြန်လိုက်ရင် user ကို အကြောင်းမဲ့ logout ဖြစ်စေနိုင်ပါတယ်။ Status code အကုန် အလွတ်ကျက်စရာမလိုပါဘူး။ အောက်က code တွေကို အဓိပ္ပာယ်နဲ့တွဲ နားလည်ထားရင် ပုံမှန်အခြေအနေအများစုကို ကိုင်တွယ်နိုင်ပါတယ်။

### Status code အုပ်စုများ

- **2xx** = request အောင်မြင်ပါတယ်။
- **4xx** = request သို့မဟုတ် client ဘက်က အခြေအနေကြောင့် server က လက်မခံနိုင်တာပါ။ ယေဘုယျအားဖြင့် တူညီတဲ့ request ကို ဘာမှမပြင်ဘဲ ချက်ချင်း retry လုပ်ရုံနဲ့ မပြေလည်ပါဘူး။ မူရင်းသင်ခန်းစာက 408 နဲ့ 429 ကို retry စဉ်းစားရမယ့် ခြွင်းချက်အဖြစ် ဖော်ပြထားပါတယ်။
- **5xx** = server ဘက်မှာ မအောင်မြင်တာပါ။ Client က နောက်မှ retry လုပ်ဖို့ စဉ်းစားနိုင်ပါတယ်။ Write request တွေအတွက်တော့ duplicate effect မဖြစ်အောင် Part 7 က idempotency စည်းမျဉ်းတွေကိုပါ ထည့်စဉ်းစားပါ။

### မှတ်ထားသင့်တဲ့ Status codes

| Code | အဓိပ္ပာယ် | ဘယ်အခါ သုံးမလဲ |
| --- | --- | --- |
| **200 OK** | အောင်မြင်ပြီး response body ပါပါတယ်။ | GET, PATCH, PUT နဲ့ action အများစုအတွက်။ |
| **201 Created** | Resource အသစ်တစ်ခု ဖန်တီးပြီးပါပြီ။ | Resource create လုပ်တဲ့ POST အတွက်။ Object အသစ်နဲ့အတူ `Location: /v1/notes/abc` header ပြန်ပေးပါ။ |
| **202 Accepted** | Request ကို လက်ခံထားပြီး processing မပြီးသေးပါဘူး။ | ကြာမယ့်အလုပ်ကို background job ဆီ လွှဲထားတဲ့အခါ။ Part 7 မှာ ဆက်လေ့လာပါမယ်။ |
| **204 No Content** | အောင်မြင်ပြီး body မပါပါဘူး။ | DELETE သို့မဟုတ် ပြန်ပေးစရာ data မရှိတဲ့ action အတွက်။ |
| **400 Bad Request** | Request မှာ ပြဿနာရှိပါတယ်။ | JSON မှားတာ၊ type မှားတာ၊ required field မပါတာ။ |
| **401 Unauthorized** | “သင် ဘယ်သူလဲဆိုတာ အတည်မပြုနိုင်သေးပါဘူး။” | Token မပါ၊ token မမှန်၊ token သက်တမ်းကုန်တဲ့အခါ။ Client က login သို့မဟုတ် token refresh လုပ်ရပါမယ်။ |
| **403 Forbidden** | “သင် ဘယ်သူလဲ သိပါတယ်။ ဒါပေမယ့် ဒီအလုပ်ကို ခွင့်မပြုပါဘူး။” | Login ဝင်ထားပေမယ့် permission မရှိတာ၊ admin မဟုတ်တာ၊ subscription plan မကိုက်တာ။ |
| **404 Not Found** | ဒီ resource မရှိပါဘူး၊ သို့မဟုတ် ဒီ user အတွက် မတွေ့နိုင်ပါဘူး။ | ID မရှိတဲ့အခါ။ သူများပိုင် resource ရှိကြောင်း မဖော်ပြချင်တဲ့အခါလည်း သုံးနိုင်ပါတယ်။ |
| **409 Conflict** | လုပ်ချင်တဲ့ action က လက်ရှိ state နဲ့ မကိုက်ပါဘူး။ | Email ကို တခြားသူ သုံးထားပြီးသား၊ version မတူ၊ order က shipped ဖြစ်ပြီးသား။ |
| **422 Unprocessable Content** | JSON syntax မှန်ပေမယ့် စည်းမျဉ်းတစ်ခုနဲ့ မကိုက်ပါဘူး။ | Validation error အတွက် တချို့ team က 422 သုံးပြီး တချို့က 400 သုံးပါတယ်။ တစ်မျိုးကိုရွေးပြီး API တစ်လျှောက် တစ်သမတ်တည်းသုံးပါ။ |
| **429 Too Many Requests** | Request ပို့တာ လျှော့ဖို့လိုပါတယ်။ | Rate limit ပြည့်သွားတဲ့အခါ။ `Retry-After` header ထည့်ပေးပါ။ |
| **500 Internal Server Error** | Server ဘက်က မမျှော်လင့်ထားတဲ့ failure ဖြစ်ပါတယ်။ | အသေးစိတ်ကို server log မှာရေးပြီး internal detail တွေကို client ဆီ မပြန်ပေးပါနဲ့။ |
| **503 Service Unavailable** | လောလောဆယ် service မပေးနိုင်ပါဘူး။ | Overload, maintenance သို့မဟုတ် dependency down ဖြစ်နေတဲ့အခါ။ သင့်တော်ရင် `Retry-After` ထည့်ပေးပါ။ |

**Background job**

HTTP request တစ်ခုကို ဖွင့်ထားပြီး အလုပ်ပြီးတဲ့အထိ စောင့်မယ့်အစား နောက်ကွယ်က worker ကို လွှဲပေးတဲ့ အလုပ်ပါ။ ဥပမာ report အကြီးကြီး generate လုပ်တာမျိုးမှာ 202 နဲ့ လက်ခံကြောင်းပြန်ပြီး job status ကို နောက်မှ စစ်နိုင်အောင် design လုပ်နိုင်ပါတယ်။

**Rate limit / Retry-After**

Rate limit က user, API key သို့မဟုတ် IP တစ်ခုအတွက် သတ်မှတ်ထားတဲ့အချိန်အတွင်း request ဘယ်လောက်ပို့ခွင့်ရှိမလဲ ကန့်သတ်တာပါ။ `Retry-After` က ဘယ်လောက်စောင့်ပြီးမှ ပြန်ကြိုးစားသင့်သလဲဆိုတာ client ကို ပြောတဲ့ HTTP header ပါ။



### မှားသုံးမိတတ်တဲ့ 401 နဲ့ 403

**401** က “login အချက်အလက် မရှိဘူး သို့မဟုတ် မမှန်ဘူး” ဆိုတာပါ။ App က token refresh လုပ်ဖို့ သို့မဟုတ် login screen ပြဖို့ လိုပါတယ်။ **403** က “login က မှန်ပါတယ်။ ဒါပေမယ့် ဒီ action ကို လုပ်ခွင့်မရှိပါဘူး” ဆိုတာပါ။ App က “လုပ်ဆောင်ခွင့်မရှိပါ” လို့ပြသင့်ပြီး user ကို logout မလုပ်သင့်ပါဘူး။

Permission ပြဿနာကို 401 ပြန်လိုက်ရင် admin button ကို နှိပ်မိတဲ့ user တိုင်း logout ဖြစ်သွားနိုင်ပါတယ်။

**Authentication vs authorization**

**Authentication** က “ဒီ request ပို့သူဟာ ဘယ်သူလဲ” ဆိုတာ အတည်ပြုခြင်းပါ။ **Authorization** က “အဲဒီသူဟာ ဒီ resource ကို ဖတ်ခွင့်၊ ပြင်ခွင့် ရှိသလား” ဆိုတာ ဆုံးဖြတ်ခြင်းပါ။ Login ဝင်ပြီးသား ဖြစ်နေရုံနဲ့ resource အားလုံးကို access လုပ်ခွင့်ရသွားတာ မဟုတ်ပါဘူး။



### သူများပိုင်တဲ့ data အတွက် 403 လား၊ 404 လား

User A က user B ပိုင်တဲ့ `/v1/invoices/123` ကို တောင်းတယ်ဆိုပါစို့။ 403 ပြန်လိုက်ရင် “ဒီ invoice တကယ်ရှိတယ်” ဆိုတဲ့ အချက်ကို ဖော်ထုတ်သလို ဖြစ်နိုင်ပါတယ်။ Resource ရှိကြောင်းပါ မဖော်ပြလိုတဲ့ design မှာ **404** ကိုပြန်ပြီး “သင့်အတွက်တော့ ဒီ resource ကို မတွေ့ပါဘူး” လို့ တုံ့ပြန်နိုင်ပါတယ်။

### AI မှားရေးမိတတ်တဲ့ နေရာများ

```go
// BAD: always 200, error hidden in the body
json.NewEncoder(w).Encode(map[string]any{"success": false, "error": "not found"})

// BAD: every error is a 500, even user mistakes
http.Error(w, "error", http.StatusInternalServerError)

// GOOD: map known errors to codes, everything else is 500
switch {
case errors.Is(err, note.ErrNotFound):
    writeError(w, http.StatusNotFound, "note_not_found", "Note not found")
case errors.Is(err, note.ErrTitleTaken):
    writeError(w, http.StatusConflict, "title_taken", "A note with this title exists")
default:
    h.log.Error("update note", "err", err)
    writeError(w, http.StatusInternalServerError, "internal", "Something went wrong")
}
```

### Review rules — စစ်ဆေးရန်အချက်များ

- `200` ပြန်ပြီး body ထဲမှာ `success:false` ထည့်ထားတာကို သတိထားပါ။ Status code က တကယ့်အခြေအနေကို မှန်မှန်ကန်ကန် ဖော်ပြရပါမယ်။
- User input မှားတာကို 5xx မပြန်ပါနဲ့။ Monitoring alert တွေကို 5xx နဲ့ ချိတ်ထားတတ်လို့ မမှန်တဲ့ 500 response တွေကြောင့် မလိုအပ်ဘဲ alert တက်နိုင်ပါတယ်။
- 401 နဲ့ 403 ကို နေရာမှန်မှာ သုံးထားသလား စစ်ပါ။ မှားရွေးထားရင် mobile app မှာ user ကို မလိုအပ်ဘဲ logout လုပ်စေနိုင်ပါတယ်။

## Part 4. Request နဲ့ Response shape

Mobile team အလုပ်ရှုပ်တာ လျှော့ပေးနိုင်တဲ့ JSON rules · 9 min

API bug အတော်များများက logic ကြောင့်မဟုတ်ဘဲ data shape ကြောင့် ဖြစ်ပါတယ်။ String ဖြစ်သင့်တာကို number ပြန်တာ၊ date format ထူးထူးခြားခြား ပြန်တာ၊ array ဖြစ်သင့်တဲ့နေရာမှာ `null` ပြန်တာမျိုးပါ။

### JSON rules ၈ ချက်

| # | Rule | Good | Bad |
| --- | --- | --- | --- |
| 1 | Naming style တစ်မျိုးတည်းကို API တစ်လျှောက် သုံးပါ။ | `created_at` သို့မဟုတ် `createdAt` တစ်မျိုးရွေးပါ။ | နှစ်မျိုးရောသုံးခြင်း |
| 2 | Time ကို RFC 3339 format၊ UTC နဲ့ ပို့ပါ။ | `"2026-11-09T10:18:48Z"` | `"09/11/2026"`, `1731147528` |
| 3 | Money ကို integer minor unit နဲ့ currency တွဲပို့ပါ။ | `{"amount":1999,"currency":"USD"}` | Float `19.99` |
| 4 | ID တွေကို string အဖြစ်ပို့ပါ။ | `"id":"01JC3X..."` | `"id":9007199254740993` |
| 5 | Empty list ကို `[]` ပြန်ပါ။ | `"items":[]` | `"items":null` |
| 6 | Enum တွေကို lowercase string အဖြစ်ပို့ပါ။ | `"status":"shipped"` | `"status":3` |
| 7 | List ကို object ထဲမှာ ထည့်ပို့ပါ။ | `{"items":[...],"next_cursor":"..."}` | Top level မှာ `[...]` ပဲပို့ခြင်း |
| 8 | Boolean ကို boolean type အတိုင်းပို့ပါ။ | `"done":true` | `"done":"yes"`, `1` |

**ဘာကြောင့် ဒီလိုသတ်မှတ်ထားသလဲ။** Float က 0.1 ကို အတိအကျ မသိမ်းနိုင်လို့ money တွက်ချက်မှုမှာ အလွဲတွေ စုပေါင်းလာနိုင်ပါတယ်။ JavaScript number က integer အကြီးတွေကို အတိအကျ မကိုယ်စားပြုနိုင်တဲ့အတွက် 253 - 1 ထက်ကျော်တဲ့ numeric ID တွေ web ပေါ်မှာ တိတ်တိတ်လေး ပြောင်းသွားနိုင်ပါတယ်။ Top-level array သက်သက် ပို့ထားရင် နောက်ပိုင်း `next_cursor` လို metadata field ထပ်ထည့်စရာနေရာ မရှိတော့ပါဘူး။ Enum ကို number နဲ့ပို့ရင် log ဖတ်တဲ့အခါ ဘာ status လဲ တန်းနားမလည်နိုင်ပါဘူး။

**Minor unit**

Currency တစ်ခုရဲ့ အသေးဆုံးငွေယူနစ်ကို ဆိုလိုပါတယ်။ ဥပမာ USD အတွက် 1999 cents ကို `{"amount":1999,"currency":"USD"}` လို့ပို့ပြီး UI မှာ $19.99 လို့ပြနိုင်ပါတယ်။ Currency အားလုံးမှာ decimal နှစ်နေရာရှိတယ်လို့ မယူဆပါနဲ့။ Currency ရဲ့ သတ်မှတ်ချက်အတိုင်း unit ကို သဘောတူထားရပါတယ်။

### Database struct ကို တိုက်ရိုက် မပို့ပါနဲ့

AI ရေးပေးတဲ့ API ကို review လုပ်တဲ့အခါ အထူးသတိထားရမယ့် security ပြဿနာတစ်ခုပါ။ Database model ကို JSON အဖြစ် တိုက်ရိုက် encode လုပ်တာ၊ request JSON ကို database model ထဲ တိုက်ရိုက် decode လုပ်တာတွေက မလိုလားတဲ့ field တွေကို ဖော်ထုတ်မိတာ၊ ပြင်ခွင့်ပေးမိတာ ဖြစ်စေနိုင်ပါတယ်။

```go
// The DB model
type User struct {
    ID           string
    Email        string
    PasswordHash string
    Role         string // "user" or "admin"
}

// BAD 1: response leaks the password hash
json.NewEncoder(w).Encode(user)

// BAD 2: "mass assignment". Client sends {"role":"admin"} and becomes admin
var u User
json.NewDecoder(r.Body).Decode(&u)
store.UpdateUser(u)
```

**Mass assignment**

Client ပို့တဲ့ field တွေကို storage model ထဲ တိုက်ရိုက်ကူးပြီး save လုပ်တာကြောင့် client မပြင်သင့်တဲ့ field ကိုပါ ပြင်နိုင်သွားတာပါ။ Profile edit endpoint တစ်ခုက `role` ကို လက်ခံမိရင် request ကို ပြောင်းပို့သူက မိမိကိုယ်ကို admin ဖြစ်အောင် လုပ်နိုင်ပါတယ်။

ဖြေရှင်းနည်းက **request type နဲ့ response type ကို ခွဲရေးခြင်း** ဖြစ်ပါတယ်။ ဒီ type တွေကို DTO လို့လည်း ခေါ်ပါတယ်။ Request DTO မှာ client က ပို့ခွင့်ရှိတဲ့ field တွေပဲ ပါရပြီး response DTO မှာ client က မြင်ခွင့်ရှိတဲ့ field တွေပဲ ပါရပါမယ်။

```go
type updateProfileRequest struct {
    Name *string `json:"name"` // only fields the user may change
    Bio  *string `json:"bio"`
}

type userResponse struct {
    ID        string    `json:"id"`
    Email     string    `json:"email"`
    Name      string    `json:"name"`
    CreatedAt time.Time `json:"created_at"` // Go writes RFC 3339 for you
}

func toUserResponse(u User) userResponse { ... }
```

Code ပိုရေးရတာ မှန်ပါတယ်။ ဒါပေမယ့် AI ကို ဒီလို mapping code တွေ ရေးခိုင်းလို့ရပြီး database မှာ column အသစ်တိုးလိုက်တာနဲ့ response ထဲ မတော်တဆ ပါသွားမယ့် အန္တရာယ်ကိုလည်း လျှော့ပေးပါတယ်။ အထက်က code တွေဟာ သဘောတရားပြတဲ့ extract တွေဖြစ်ပြီး `toUserResponse` mapping implementation ကို ချန်ထားပါတယ်။

### Request body ကို အကန့်အသတ်နဲ့ ဖတ်ပါ

```go
func decodeJSON(w http.ResponseWriter, r *http.Request, dst any) error {
    r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // max 1 MB
    dec := json.NewDecoder(r.Body)
    if err := dec.Decode(dst); err != nil {
        return fmt.Errorf("decode body: %w", err) // handler returns 400
    }
    return nil
}
```

`MaxBytesReader` မရှိရင် တစ်ယောက်ယောက်က 2 GB body ပို့လာတဲ့အခါ server က အကုန်ဖတ်ဖို့ ကြိုးစားနေမှာပါ။ Decode လုပ်ပြီးရင် required field, length, range နဲ့ format တွေကို **validate** လုပ်ပါ။ App မှာ စစ်ထားပြီးသားဆိုရင်တောင် server မှာ ထပ်စစ်ရပါတယ်။ Mobile app ကို မသုံးဘဲ `curl` နဲ့ တိုက်ရိုက်ခေါ်လို့ရလို့ပါ။

### ထပ်ဆောင်းရှင်းလင်းချက်: ဒီ decoding example ရဲ့ အကန့်အသတ်

မူရင်း code က size limit နဲ့ ပထမ JSON value ကို decode လုပ်တာကိုပဲ ပြထားပါတယ်။ `1<<20` ဟာ အတိအကျ 1 MiB ဖြစ်ပါတယ်။ Production helper မှာ trailing JSON value မရှိကြောင်းလည်း စစ်ပါ။ Body size ကျော်တာကို သီးသန့်ခွဲပြီး **413 Content Too Large** ပြန်သင့်သလို malformed JSON ကိုတော့ 400 ပြန်နိုင်ပါတယ်။ အမှားအားလုံးကို တစ်မျိုးတည်းအဖြစ် မပေါင်းမိဖို့ သတိထားပါ။

ကိုးကားချက်: [2] · [3] · [1]



### Go မှာ JSON နဲ့ပတ်သက်ပြီး မှားတတ်တဲ့နေရာများ

- `nil` slice ကို encode လုပ်ရင် `null` ဖြစ်ပါတယ်။ Empty list အတွက် `make([]T, 0)` ကို သုံးပါ။ Day 1 မှာလည်း တွေ့ခဲ့ပြီးပါပြီ။
- `omitempty` က `false`, `0`, `""` လို value တွေကို ဖြုတ်ပစ်ပါတယ်။ `"done":false` ဆိုတဲ့ field က response ထဲက ပျောက်သွားနိုင်ပါတယ်။ Field မပါခြင်းက “မသတ်မှတ်ရသေး” ဆိုတဲ့ အဓိပ္ပာယ်ကို တကယ်လိုချင်တဲ့နေရာမှာပဲ သုံးပါ။
- `json:"..."` tag မပါတဲ့ field က `"CreatedAt"` လို Go field name အတိုင်း encode ဖြစ်ပါတယ်။ Response field တိုင်းမှာ ရည်ရွယ်ထားတဲ့ JSON tag ရှိသလား စစ်ပါ။


### Mobile ဘက်မှာလည်း သုံးဖူးတဲ့ နည်းလမ်း

Server က တစ်ရက်မှာ `"price":"19.99"` ပို့ပြီး နောက်တစ်ရက်မှာ number `19.99` ပို့လို့ Swift သို့မဟုတ် Kotlin မှာ custom decoder ရေးခဲ့ရဖူးသလား။ အဲဒါ server team မှာ JSON rule တစ်သမတ်တည်း မရှိလို့ပါ။ ဒီတစ်ခါ အဲဒီ rules တွေကို ကိုယ်တိုင် သတ်မှတ်ရမယ့်သူ ဖြစ်လာပါပြီ။



### Review rules — စစ်ဆေးရန်အချက်များ

- Request ကို DB model ထဲ တိုက်ရိုက် decode လုပ်တာ၊ DB model ကို response အဖြစ် တိုက်ရိုက် encode လုပ်တာ တွေ့ရင် review မှာ ပြန်ပြင်ခိုင်းပါ။
- Price, amount, balance လို field တွေနားမှာ `float64` သုံးထားသလား စစ်ပါ။ Money အတွက် integer minor unit ကို သုံးဖို့ တောင်းဆိုပါ။
- Request body ဖတ်တဲ့နေရာတိုင်းမှာ size limit ရှိရပါမယ်။ Input တိုင်းကို server မှာ validate လုပ်ရပါမယ်။

## Part 5. Client က အသုံးချနိုင်တဲ့ Errors

Error format တစ်မျိုးတည်း၊ stable machine codes၊ internal details မပေါက်ကြားစေခြင်း — 7 မိနစ်

Error response ကောင်းတစ်ခုက မေးခွန်းသုံးခုကို ဖြေနိုင်ရပါမယ်။ App code အတွက် **ဘာမှားသွားသလဲ**၊ user အတွက် **ဘာပြသသင့်သလဲ**၊ developer အတွက် **logs ထဲမှာ ဘယ်လိုပြန်ရှာမလဲ** ဆိုတာတွေပါ။

### API တစ်ခုလုံးမှာ Error format တစ်မျိုးတည်း သုံးပါ

ဒီအတွက် **Problem Details (RFC 9457)** ဆိုတဲ့ standard ရှိပါတယ်။ Content type က `application/problem+json` ဖြစ်ပါတယ်။ မူရင်းသင်ခန်းစာရဲ့ အဓိကအချက်က API တစ်ခုလုံးမှာ error shape တစ်မျိုးတည်း သုံးဖို့ပါ။ Standard ကိုသုံးမယ်ဆိုရင် သူ့ရဲ့ field meanings နဲ့ content type rules တွေကိုလည်း လိုက်နာရပါတယ်။

**Problem Details**

HTTP error တစ်ခုကို JSON object ပုံစံတူတူနဲ့ ဖော်ပြဖို့ သတ်မှတ်ထားတဲ့ format ပါ။ Mobile app မှာ endpoint တစ်ခုချင်းစီအတွက် error parser သီးသန့်မရေးဘဲ common parser တစ်ခုနဲ့ ကိုင်တွယ်နိုင်စေပါတယ်။ `code`၊ `request_id`၊ `errors` တို့က ဒီဥပမာမှာ ထည့်သုံးထားတဲ့ extension fields တွေပါ။

ကိုးကားချက်: [4]

```json
{
  "type": "https://api.example.com/errors/validation",
  "title": "Some fields are invalid",
  "status": 400,
  "code": "validation_failed",
  "request_id": "req_8f2a91c4",
  "errors": [
    { "field": "title", "code": "too_long", "message": "Max 200 characters" },
    { "field": "due_date", "code": "in_past", "message": "Must be in the future" }
  ]
}
```

| Field | ဘယ်သူသုံးမလဲ | ဘာအတွက်လဲ |
| --- | --- | --- |
| `code` | App code | `switch` နဲ့ branch ခွဲနိုင်တဲ့ stable string ပါ။ Message ကို ပြင်နိုင်ပေမဲ့ code ကို အလွယ်တကူ မပြောင်းရပါ။ |
| `title` / `message` | Developers၊ တစ်ခါတစ်ရံ users | လူဖတ်ဖို့ text ပါ။ App က `code` ကိုကြည့်ပြီး ကိုယ့်ဘာသာစကားအလိုက် localized message ပြနိုင်ပါတယ်။ |
| `errors[]` | Form screens | သက်ဆိုင်ရာ input field အောက်မှာ error text ကို မှန်မှန်ပြနိုင်စေပါတယ်။ |
| `request_id` | Developer၊ support team | User ပို့လာတဲ့ screenshot ထဲက `req_8f2a91c4` ကို logs ထဲမှာရှာပြီး သက်ဆိုင်ရာ request ကို မြန်မြန်တွေ့နိုင်ပါတယ်။ |

**Request ID**

Request တစ်ခုကို server ဘက် logs နဲ့ response ကြား ချိတ်ဆက်ပေးတဲ့ identifier ပါ။ User ID နဲ့ မတူပါ။ User တစ်ယောက်ရဲ့ request တစ်ကြိမ်ချင်းစီကို ခွဲရှာဖို့ သုံးတာဖြစ်ပါတယ်။

### Helper တစ်ခုကို နေရာတိုင်းမှာ သုံးပါ

```go
type problem struct {
    Title     string       `json:"title"`
    Status    int          `json:"status"`
    Code      string       `json:"code"`
    RequestID string       `json:"request_id,omitempty"`
    Errors    []fieldError `json:"errors,omitempty"`
}

func writeError(w http.ResponseWriter, r *http.Request,
    status int, code, title string) {
    w.Header().Set("Content-Type", "application/problem+json")
    w.WriteHeader(status)
    json.NewEncoder(w).Encode(problem{
        Title: title, Status: status, Code: code,
        RequestID: requestIDFrom(r.Context()), // set by a middleware
    })
}
```

**Middleware**

Handler မရောက်ခင် သို့မဟုတ် response ပြန်မပို့ခင် common logic ကို လုပ်ပေးတဲ့ အလွှာပါ။ ဒီဥပမာမှာ request ID ထည့်ပေးပါတယ်။ Authentication၊ logging တို့ကိုလည်း middleware နဲ့ လုပ်လေ့ရှိပါတယ်။ Mobile networking interceptor နဲ့ ဆင်တူတဲ့ နေရာတချို့ရှိပေမဲ့ ဒီမှာ server ပေါ်မှာ run နေတာပါ။

Handler တစ်ခုက `{"error":"..."}` ပြန်ပေးပြီး နောက်တစ်ခုက `{"message":"..."}`၊ တခြားတစ်ခုက plain text ပြန်ပေးနေမယ်ဆိုရင် mobile team က parser သုံးခုရေးရပါလိမ့်မယ်။ Endpoint တွေကို တစ်ခုချင်းစီ AI နဲ့ရေးခိုင်းရင် ဒီလိုမတူညီတာတွေ ဖြစ်လာတတ်ပါတယ်။ Common helper တစ်ခုကို အားလုံးသုံးစေခြင်းက အဲဒီပြဿနာကို ကာကွယ်ပေးပါတယ်။

### Internal details မပေါက်ကြားစေပါနဲ့

`http.Error(w, err.Error(), 500)` လို့ရေးထားရင် `pq: duplicate key value violates unique constraint "users_email_key"` လို internal error ကို user ဆီ တိုက်ရိုက်ပို့မိနိုင်ပါတယ်။ အဲဒီ message က attacker ကို database၊ table၊ column နာမည်တွေ သိသွားစေနိုင်ပါတယ်။ **Error အစစ်ကို log လုပ်ပါ။ Client ဆီကို generic message နဲ့ request ID ပဲ ပြန်ပို့ပါ။**

**Unique constraint**

Column တစ်ခု သို့မဟုတ် column ပေါင်းစပ်မှုမှာ value ထပ်မနေစေဖို့ database က စစ်ပေးတဲ့ rule ပါ။ ဥပမာ user နှစ်ယောက်က email တစ်ခုတည်းကို တစ်ပြိုင်တည်း register လုပ်ရင်တောင် DB က duplicate ကို တားပေးနိုင်ပါတယ်။

### Expected နဲ့ Unexpected errors

- **Expected errors** — not found၊ invalid input၊ conflict၊ not allowed စတာတွေပါ။ သင့်တော်တဲ့ 4xx နဲ့ ရှင်းလင်းတဲ့ error code ပြန်ပေးပါ။ မူရင်းသင်ခန်းစာက Info level နဲ့ log လုပ်ရန် သို့မဟုတ် မလိုအပ်ရင် log မလုပ်ရန် အကြံပြုထားပါတယ်။
- **Unexpected errors** — DB down၊ nil pointer၊ bug စတာတွေပါ။ 500 နဲ့ generic message ပြန်ပေးပြီး Error level မှာ လိုအပ်တဲ့ details ကို log လုပ်ပါ။ ဒီလို failure တွေအတွက် monitoring alerts စီစဉ်ထားသင့်ပါတယ်။

### Review rules — စစ်ဆေးရန်အချက်များ

- Diff ထဲမှာ `err.Error()` ကို response ထဲ ထည့်ထားသလား ရှာပါ။ အများအားဖြင့် internal details ပေါက်ကြားစေနိုင်ပါတယ်။
- Error အားလုံးကို helper တစ်ခု၊ response shape တစ်မျိုးတည်းကနေ ထုတ်ပါ။
- Error `code` တွေက API contract ရဲ့ အစိတ်အပိုင်းပါ။ Code ကို rename လုပ်တာကို response field rename လုပ်သလို သဘောထားပါ။

## Part 6. Lists: Pagination, Filtering, Sorting

List endpoint တိုင်းမှာ data ပမာဏ တိုးလာမယ်လို့ တွေးထားပါ — 8 မိနစ်

ပထမဆုံး rule က **list endpoint တစ်ခုက “အကုန်လုံး” ပြန်မပေးရပါ**။ ဒီနေ့ rows 50 ပဲရှိတဲ့ table က နောက်တစ်နှစ်မှာ rows 5 million ဖြစ်နေနိုင်ပါတယ်။ အဲဒီအခါ `GET /notes` တစ်ခါခေါ်တာနဲ့ 30 seconds ကြာပြီး memory အများကြီး သုံးနေရနိုင်ပါတယ်။

### Pagination လုပ်နည်း နှစ်မျိုး

| အချက် | Offset — page numbers | Cursor — keyset |
| --- | --- | --- |
| Request | `?limit=20&offset=40` | `?limit=20&cursor=eyJ0IjoiMj...` |
| သင့်တော်တဲ့နေရာ | Admin tables၊ “page 7 ကို ခုန်သွားမယ်” ဆိုတဲ့ UI | Feeds၊ infinite scroll၊ sync၊ tables ကြီးတွေ |
| Speed | နောက်ကျတဲ့ page တွေမှာ နှေးလာတတ်ပါတယ်။ DB က ရှေ့ rows 100,000 ကို ဖတ်ပြီး skip လုပ်နေရနိုင်ပါတယ်။ | သင့်တော်တဲ့ index ရှိရင် နောက် page တွေမှာလည်း efficient ဖြစ်နိုင်ပါတယ်။ |
| Rows အသစ်ဝင်လာတဲ့အခါ | Item position တွေ ရွေ့သွားပြီး duplicates သို့မဟုတ် skipped items ဖြစ်နိုင်ပါတယ်။ | တည်ငြိမ်တဲ့ sort keys သုံးထားရင် offset ရွေ့ခြင်းကြောင့် ဖြစ်တဲ့ duplicates/skips ကို ရှောင်နိုင်ပါတယ်။ |
| Page N ကို တိုက်ရိုက်သွားခြင်း | လွယ်ပါတယ်။ | ရိုးရိုး cursor chain နဲ့တော့ မလုပ်နိုင်ပါ။ |

**Keyset pagination / opaque cursor**

Keyset pagination က “ရှေ့က rows ဘယ်နှခု ကျော်မလဲ” လို့မတွက်ဘဲ နောက်ဆုံးဖတ်ခဲ့တဲ့ item ရဲ့ sort values နောက်ကနေ ဆက်ဖတ်တာပါ။ Cursor က အဲဒီ position ကို encode လုပ်ထားတဲ့ token ဖြစ်ပါတယ်။ *Opaque* ဆိုတာ client က token အတွင်းက structure ကို မသိဘဲ server ပြန်ပေးတဲ့အတိုင်း နောက် request မှာ ပြန်ပို့ရမယ်ဆိုတဲ့ သဘောပါ။

Infinite scroll ပါတဲ့ mobile app အတွက် **cursor ကို default ရွေးချယ်မှုအဖြစ် စဉ်းစားနိုင်ပါတယ်**။ Client developer အနေနဲ့ “load more” လုပ်တဲ့အခါ `next` token ပြန်ပို့ဖူးပြီးသားဖြစ်ပါလိမ့်မယ်။

### Cursor pagination အလုပ်လုပ်ပုံ

Cursor က “ဘယ်နေရာမှာ ရပ်ခဲ့သလဲ” ဆိုတဲ့အချက်ကို encode လုပ်ထားတာပါ။ ပုံမှန်အားဖြင့် နောက်ဆုံး item ရဲ့ **sort value နဲ့ ID နှစ်ခုလုံး** ပါပါတယ်။

```sql
-- First page
SELECT id, title, created_at FROM notes
WHERE user_id = $1
ORDER BY created_at DESC, id DESC
LIMIT 21;                -- ask for limit + 1

-- Next page: continue after the last item (created_at, id)
SELECT id, title, created_at FROM notes
WHERE user_id = $1 AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC
LIMIT 21;
```

ဒီမှာ အသုံးဝင်တဲ့ နည်းလမ်းနှစ်ခုရှိပါတယ်။

1. **လိုချင်တဲ့အရေအတွက်ထက် row တစ်ခု ပိုတောင်းပါ။** Rows 21 ရလာရင် နောက် page ရှိတယ်ဆိုတာ သိနိုင်ပါတယ်။ Client ဆီကို rows 20 နဲ့ `next_cursor` ပြန်ပေးပါ။ Rows 20 သို့မဟုတ် အဲဒီထက်နည်းရင် `next_cursor` က `null` ဖြစ်ပါတယ်။ Next page ရှိမရှိသိဖို့ သီးခြား `COUNT(*)` query ခေါ်စရာမလိုပါ။

   ဒီမှာ next_cursor ကို client ဆီ ပြန်ပေးတဲ့ နောက်ဆုံး row (row 20) ကနေ ဖန်တီးရပါတယ်။ ပိုယူထားတဲ့ row 21 ကနေ မဖန်တီးရပါ။ Row 21 က နောက် page ရှိကြောင်း စစ်ဖို့သာ ဖြစ်ပါတယ်။
2. **ID ကို tie-breaker အဖြစ် အမြဲထည့်ပါ။** Notes နှစ်ခုမှာ `created_at` တူနေနိုင်ပါတယ်။ `id` မပါဘဲ timestamp တစ်ခုတည်းနဲ့ ဆက်ဖတ်ရင် တချို့ item တွေကို လွတ်သွားနိုင်ပါတယ်။

**Tie-breaker / database index**

**Tie-breaker** က sort value တူတဲ့ items တွေကြား order ကို တိတိကျကျ ဆုံးဖြတ်ပေးတဲ့ နောက်ထပ် field ပါ။ ဒီမှာ unique ID ကို သုံးပါတယ်။ **Database index** က DB ကို rows အားလုံး လိုက်ရှာစရာမလိုဘဲ သက်ဆိုင်ရာ data ဆီ ပိုမြန်မြန်ရောက်အောင် ကူညီပေးတဲ့ structure ပါ။ Query ရဲ့ filter နဲ့ sort order ကို ထောက်ပံ့ပေးနိုင်တဲ့ index လိုအပ်ပါတယ်။



### ဖြည့်စွက်ရှင်းလင်းချက် — cursor ရဲ့ ကန့်သတ်ချက်

မူရင်း table မှာ cursor ကို “no duplicates, no skips” လို့ အကျဉ်းရေးထားပါတယ်။ တကယ်တော့ sort values မပြောင်းလဲဘဲ unique ordering ရှိနေဖို့ လိုပါတယ်။ Pagination လုပ်နေတုန်း sort field တွေ ပြောင်းသွားရင် cursor သုံးထားလည်း duplicates/skips ဖြစ်နိုင်ပါတယ်။ Cursor က database snapshot တစ်ခုကို အလိုအလျောက် အာမခံပေးတာ မဟုတ်ပါ။

ကိုးကားချက်: [6]

```json
{
  "items": [
    { "id": "n_91", "title": "Buy milk", "created_at": "2026-11-09T08:00:00Z" }
  ],
  "next_cursor": "eyJ0IjoiMjAyNi0xMS0wOVQwODowMDowMFoiLCJpZCI6Im5fOTEifQ"
}
```

### Limits, Filters နဲ့ Sorting

```go
limit := 20                                 // default
if v := r.URL.Query().Get("limit"); v != "" {
    n, err := strconv.Atoi(v)
    if err != nil || n < 1 {
        writeError(w, r, 400, "invalid_limit",
            "limit must be a positive number")
        return
    }
    limit = min(n, 100)                      // clamp: never trust the client
}
```

- **Default limit နဲ့ max limit သတ်မှတ်ပါ။** `?limit=1000000` ပို့လိုက်ရုံနဲ့ items တစ်သန်းပြန်မပေးရပါ။ ဒီဥပမာက allowed maximum အထိ clamp လုပ်ထားပါတယ်။
- **Filters ကို query params အဖြစ်ပို့ပါ။** ဥပမာ `?status=open&created_after=2026-01-01T00:00:00Z`။
- **Sort fields ကို allow-list နဲ့ ကန့်သတ်ပါ။** ဥပမာ `?sort=-created_at` မှာ minus က descending ကိုဆိုလိုပါတယ်။ ကိုယ်သတ်မှတ်ထားပြီး database support ရှိတဲ့ fields တွေကိုပဲ လက်ခံပါ။ Client ပို့တဲ့ sort value ကို SQL ထဲ တိုက်ရိုက်ထည့်မရေးပါနဲ့။ အဲဒါ SQL injection ဖြစ်နိုင်ပါတယ်။
- ခွင့်ပြုထားတဲ့ filter နဲ့ sort queries တွေအတွက် သင့်တော်တဲ့ **database index** ရှိမရှိ စစ်ပါ။ Data ကြီးလာမှ နှေးသွားတာ မဖြစ်စေဖို့ပါ။ Day 4 မှာ databases ကို ဆက်လေ့လာပါမယ်။

**Allow-list / SQL injection**

**Allow-list** ဆိုတာ လက်ခံမယ့် values ကို ကြိုတင်စာရင်းသတ်မှတ်ထားတာပါ။ ဥပမာ `created_at` နဲ့ `title` ကိုပဲ sort field အဖြစ် ခွင့်ပြုတာမျိုးပါ။ **SQL injection** က client ပို့တဲ့ text ကို SQL command ရဲ့ အစိတ်အပိုင်းအဖြစ် ဆက်ရေးမိလို့ attacker က query ရဲ့လုပ်ဆောင်ပုံကို ပြောင်းနိုင်သွားတာပါ။ Values အတွက် parameters သုံးပါ။ Column နာမည်နဲ့ sort direction အတွက်တော့ server က သတ်မှတ်ထားတဲ့ safe SQL fragment ကို allow-list ကနေ ရွေးပေးပါ။



### Review rules — စစ်ဆေးရန်အချက်များ

- Limit မပါတဲ့ list endpoint ကို အနာဂတ် outage တစ်ခုဖြစ်လာနိုင်တယ်လို့ သဘောထားပါ။
- Cursor query ရဲ့ ordering က unique ဖြစ်ရပါမယ်။ ဥပမာ sort value + ID ဖြစ်ပါတယ်။
- Sort နဲ့ filter fields တွေကို allow-list ကနေ ရွေးပါ။ Client text ကို SQL string ထဲ တိုက်ရိုက်မထည့်ပါနဲ့။

## Part 7. Safe writes: Idempotency, PATCH, Conflicts

တစ်ခါတလေ ကျော်သွားမိပေမဲ့ production မှာ ပြဿနာကြီးဖြစ်စေတဲ့အပိုင်း — 8 မိနစ်

User က “Pay” ကိုနှိပ်လိုက်တယ်လို့ စဉ်းစားကြည့်ပါ။ Request က server ဆီရောက်ပြီး payment လည်း အောင်မြင်ပါတယ်။ ဒါပေမဲ့ user က လိုဏ်ခေါင်းထဲရောက်သွားလို့ response ပျောက်သွားပါတယ်။ App က timeout ဖြစ်ပြီး retry လုပ်ပါတယ်။ အဲဒီအခါ **ငွေကို နှစ်ကြိမ်ဖြတ်မိနိုင်ပါတယ်**။ Mobile API တွေမှာ သတိထားရတဲ့ ကြီးမားတဲ့ bug တစ်မျိုးပါ။

### Idempotency keys

ဒီပြဿနာကိုဖြေရှင်းဖို့ Stripe နဲ့ payment APIs တွေမှာ တွေ့ရတဲ့ pattern က အောက်ပါအတိုင်းပါ။

1. Client က **user action တစ်ကြိမ်အတွက် key တစ်ခု** (ဥပမာ UUID) ထုတ်ပါတယ်။ HTTP attempt တစ်ကြိမ်တိုင်းအတွက် key အသစ်ထုတ်တာ မဟုတ်ပါ။
2. Retry တိုင်းမှာ အဲဒီ key ကိုပဲ ပြန်ပို့ပါတယ် — `Idempotency-Key: 7c9e6679-7425-40de-944b-e07fc1f90ae7`။
3. Server က key နဲ့ result ကို သိမ်းထားပါတယ်။ Key တူတူ ပြန်လာရင် **သိမ်းထားတဲ့ response** ကို ပြန်ပေးပြီး action ကို နောက်တစ်ခါ ထပ်မလုပ်ပါ။

**Idempotency key**

Network retry တွေကို “ဒါဟာ မူလ user action ကို ထပ်ကြိုးစားတာပဲ” လို့ server က ခွဲသိဖို့ identifier ပါ။ Mobile ဘက်မှာ payment action တစ်ကြိမ်စတုန်းက key ကို သိမ်းထားပြီး အဲဒီ action ရဲ့ retry အားလုံးမှာ ပြန်သုံးရပါတယ်။ Server ဘက်ကလည်း key ကို atomic ပုံစံနဲ့ claim လုပ်ပြီး duplicate work ကို တားရပါတယ်။ Header တစ်ခု ထည့်ပို့ရုံနဲ့ အလိုအလျောက် idempotent ဖြစ်မသွားပါ။

အောက်က code က မူရင်းသင်ခန်းစာရဲ့ simplified excerpt ပါ။ Production payment implementation အဖြစ် တိုက်ရိုက်မသုံးမီ အောက်ပါ correction ကိုဖတ်ပါ။

```go
key := r.Header.Get("Idempotency-Key")
if key == "" {
    writeError(w, r, 400, "missing_idempotency_key",
        "Idempotency-Key is required")
    return
}
// Saved per user, so two users can't clash on the same key.
if saved, ok, err := h.idem.Get(ctx, userID, key); err == nil && ok {
    writeSaved(w, saved)     // same status + body as the first time
    return
}
// ... charge the card, then save (userID, key, status, body) for 24h.
// A UNIQUE index on (user_id, key) stops two parallel retries both running.
```

### မူရင်း code အတွက် အရေးကြီးတဲ့ correction

**Charge လုပ်ပြီးမှ result သိမ်းရာမှာ UNIQUE index စစ်တာက parallel charges နှစ်ခုကို မတားနိုင်ပါ။** Request နှစ်ခုလုံးက saved result မတွေ့ဘဲ charge အရင်လုပ်သွားနိုင်ပါတယ်။ Side effect မလုပ်ခင် `(user_id, key)` ကို atomic claim လုပ်ရပါမယ်။ In-progress၊ completed၊ failed အခြေအနေတွေနဲ့ process ပြတ်သွားရင် recovery လုပ်ပုံကို သတ်မှတ်ပြီး key တူပေမဲ့ request payload မတူတာကိုလည်း စစ်ရပါတယ်။ Payment provider ကိုခေါ်တဲ့အခါ provider ရဲ့ idempotency support ကိုပါ အသုံးပြုရပါတယ်။ Idempotency store error တက်ရင်လည်း “result မရှိဘူး” လို့သတ်မှတ်ပြီး charge ဆက်မလုပ်သင့်ပါ။ မူရင်း comment ထဲက 24h က ဥပမာ retention period ဖြစ်ပြီး API contract အလိုက် သတ်မှတ်ရပါတယ်။

ကိုးကားချက်: [5]

**Atomic claim / race condition**

**Atomic claim** က key တစ်ခုကို request တစ်ခုပဲ လုပ်ခွင့်ရအောင် database operation တစ်ခုအဖြစ် စစ်ပြီး မှတ်ယူတာပါ။ “ရှိသလားကြည့်၊ မရှိရင် လုပ်” ဆိုတဲ့ အဆင့်နှစ်ခုကြား request တခြားတစ်ခု ဝင်လာနိုင်တာကို **race condition** လို့ခေါ်ပါတယ်။

နှစ်ခါလုပ်မိရင် ထိခိုက်စေတဲ့ POST action တွေမှာ ဒီ pattern ကိုသုံးပါ — payments၊ orders၊ messages ပို့ခြင်း၊ booking စတာတွေပါ။ “Create a note” လိုမျိုးမှာ duplicate က စိတ်ရှုပ်စေပေမဲ့ payment လောက် မပြင်းထန်နိုင်ပါ။ ဘယ်နေရာမှာ ဘာ trade-off ယူမလဲဆိုတာကို ရှင်းပြနိုင်ခြင်းက senior review ရဲ့ အစိတ်အပိုင်းပါ။

### PUT နဲ့ PATCH

- **PUT** က resource ရဲ့ representation တစ်ခုလုံးကို replace လုပ်တဲ့ semantics ပါ။ ဒီသင်ခန်းစာရဲ့ design မှာ မပို့လိုက်တဲ့ fields တွေ reset ဖြစ်နိုင်ပါတယ်။ Mobile APIs မှာ full replacement ထက် partial edit ကို ပိုလိုတတ်ပါတယ်။
- **PATCH** က ပို့လိုက်တဲ့ fields တွေကိုပဲ ပြင်တာပါ။ “Edit profile” မှာ လိုချင်တာက ဒီပုံစံဖြစ်လေ့ရှိပါတယ်။

Go မှာ **“မပို့လိုက်ဘူး”** နဲ့ **“empty value အဖြစ် ပြောင်းချင်တယ်”** ကို ခွဲသိဖို့လိုပါတယ်။ Day 1 က zero values ကို သတိရပါ။ ဒီအတွက် pointer fields သုံးနိုင်ပါတယ်။

```go
type patchNoteRequest struct {
    Title *string `json:"title"`
    Done  *bool   `json:"done"`
}
// {"done": false} -> Title is nil (leave it),
// Done points to false (change it)
if req.Title != nil { note.Title = *req.Title }
if req.Done  != nil { note.Done  = *req.Done }
```

Plain fields သုံးပြီး request values အားလုံးကို ပြန်ကူးရေးမိရင် `{"done": false}` ပို့ရုံနဲ့ `Title` ရဲ့ zero value `""` ကိုပါ သိမ်းမိပြီး မူလ title ပျက်သွားနိုင်ပါတယ်။

### ဖြည့်စွက်ရှင်းလင်းချက် — omitted နဲ့ null

Pointer fields က omitted value နဲ့ explicit `false`၊ `""` တို့ကို ခွဲပေးပါတယ်။ ဒါပေမဲ့ ပုံမှန် Go JSON decoding မှာ omitted နဲ့ explicit `null` နှစ်မျိုးလုံးက pointer `nil` ဖြစ်နိုင်ပါတယ်။ “မပို့”၊ “null သတ်မှတ်”၊ “value သတ်မှတ်” သုံးမျိုးလုံး ခွဲရတဲ့ API ဆိုရင် presence tracking ပါတဲ့ custom type သို့မဟုတ် သင့်တော်တဲ့ PATCH format လိုပါတယ်။

ကိုးကားချက်: [2]

### Lost updates: လူနှစ်ယောက် တစ်ပြိုင်တည်း ပြင်တဲ့အခါ

Admin A နဲ့ admin B က product တစ်ခုတည်းကို ဖွင့်ထားပါတယ်။ A က price ပြင်တယ်၊ B က name ပြင်တယ်။ B က နောက်ဆုံး save လုပ်ပြီး သူဖတ်ခဲ့တုန်းက price အဟောင်းနဲ့ A ရဲ့ price အသစ်ကို overwrite လုပ်မိပါတယ်။ Error လည်း မပြပါဘူး။ ဒီလိုဖြစ်တာကို **lost update** လို့ခေါ်ပါတယ်။

**Optimistic concurrency** နဲ့ ကာကွယ်နိုင်ပါတယ်။ Resource တစ်ခုစီမှာ `version` number သို့မဟုတ် `ETag` header တစ်ခုရှိစေပါ။

**Optimistic concurrency / ETag / If-Match**

**Optimistic concurrency** က user edit လုပ်နေတုန်း resource ကို lock မချထားဘဲ save ချိန်မှာ “သင်ဖတ်ခဲ့တဲ့ version ပဲ ရှိသေးလား” လို့စစ်တာပါ။ **ETag** က representation တစ်ခုရဲ့ version ကို ကိုယ်စားပြုနိုင်တဲ့ HTTP validator ပါ။ Client က **If-Match** header နဲ့ မူလ ETag ကိုပြန်ပို့ရင် server က တူသေးမှ update ခွင့်ပြုနိုင်ပါတယ်။ မတူတော့ရင် client က reload သို့မဟုတ် conflict resolution လုပ်ရပါတယ်။

```sql
UPDATE products SET name = $1, version = version + 1
WHERE id = $2 AND version = $3;    -- the version the client read
-- 0 rows changed? Someone saved first. Return 409 Conflict
-- (or 412 Precondition Failed when using an If-Match header).
```

App က “ဒီ item ကို တခြားနေရာက ပြင်ပြီးသွားပါပြီ။ Reload လုပ်ပေးပါ” လို့ပြနိုင်ပါတယ်။ User အတွက် နည်းနည်းအနှောင့်အယှက်ရှိပေမဲ့ data တိတ်တိတ်ပျောက်သွားတာထက် ပိုကောင်းပါတယ်။ Row မရှိတော့ခြင်းနဲ့ version မတူခြင်းကို ဘယ်လိုခွဲပြမလဲဆိုတာလည်း API contract မှာ သတ်မှတ်ပါ။

### ကြာမယ့်အလုပ်အတွက် 202 Accepted

Report export၊ video processing လို seconds အတော်ကြာနိုင်တဲ့အလုပ်ကို HTTP request ဖွင့်ထားပြီး စောင့်ခိုင်းမယ့်အစား **202 Accepted** နဲ့ job reference ပြန်ပေးနိုင်ပါတယ်။ Client က job status ကို နောက်မှ စစ်ပါ။

```http
POST /v1/reports     -> 202  {"job_id":"job_42","status":"pending"}
GET /v1/jobs/job_42  -> 200  {"status":"done","result_url":"..."}
```

**Background job / queue**

**Background job** က မူလ HTTP request ပြီးသွားပြီးနောက် worker က ဆက်လုပ်တဲ့အလုပ်ပါ။ **Queue** က လုပ်ရမယ့် jobs တွေကို worker ဆီ အစီအစဉ်တကျ ပို့ပေးဖို့ သုံးပါတယ်။ `202` ဆိုတာ request ကို လက်ခံထားပြီလို့သာ ဆိုလိုပြီး အလုပ်ပြီးပြီ၊ အောင်မြင်ပြီလို့ မဆိုလိုပါ။

အလုပ်ပြီးတဲ့အခါ push notification ပို့လည်းရပါတယ်။ Background processing ဘက်ကို Day 8 ရဲ့ queues အပိုင်းမှာ ဆက်လေ့လာပါမယ်။

### Review rules — စစ်ဆေးရန်အချက်များ

- Payment၊ order၊ message POST မှာ duplicate action က ပြဿနာဖြစ်နိုင်ပြီး idempotency design မပါရင် PR ကို block လုပ်ပါ။
- PATCH request မှာ field presence ကို ခွဲသိနိုင်ရပါမယ်။ ဒီဥပမာမှာ pointer fields သုံးထားပါတယ်။ Plain zero values ကို အကုန်ကူးရေးရင် data ပျက်နိုင်ပါတယ်။
- လူအများတစ်ပြိုင်တည်း edit လုပ်နိုင်တဲ့ resource မှာ version check ထည့်ပါ။
- မူရင်းသင်ခန်းစာက ခန့်မှန်း 5 seconds ထက်ကြာနိုင်တဲ့အလုပ်ကို `202 + job` အဖြစ်ပြောင်းရန် အကြံပြုထားပါတယ်။ ဒီအချိန်က universal HTTP rule မဟုတ်ဘဲ UI needs၊ timeout budget နဲ့ workload အပေါ်မူတည်တဲ့ design guideline ဖြစ်ပါတယ်။

## Part 8. App မပျက်အောင် API version ပြောင်းခြင်း

Users ရဲ့ဖုန်းထဲက app အဟောင်းတွေကို မပျက်စေဘဲ API ပြောင်းခြင်း — 7 မိနစ်

Web frontend မှာ version အသစ် deploy လုပ်ပြီး users ဆီ မြန်မြန်ရောက်စေနိုင်ပါတယ်။ Mobile မှာတော့ လွန်ခဲ့တဲ့ 18 လက app version က အခုထိ API ကို ခေါ်နေနိုင်ပါတယ်။ ဒါကြောင့် API change တိုင်းမှာ **old clients တွေ ဆက်အလုပ်လုပ်မလား** စဉ်းစားရပါတယ်။

### Breaking change ဖြစ်သလား

| ပုံမှန်အားဖြင့် non-breaking | Breaking change |
| --- | --- |
| Endpoint အသစ်ထည့်ခြင်း | ရှိပြီးသား endpoint ကို remove / rename လုပ်ခြင်း |
| Optional request field အသစ်ထည့်ခြင်း | Required request field အသစ်ထည့်ခြင်း |
| Response field အသစ်ထည့်ခြင်း | Response field ကို remove / rename လုပ်ခြင်း |
| Optional query param အသစ်ထည့်ခြင်း | Field type ပြောင်းခြင်း၊ ဥပမာ `"5"` မှ `5` |
| Validation ကို ပိုလျော့ပေးခြင်း | Validation ကို ပိုတင်းကျပ်ခြင်း |
| — | Field သို့မဟုတ် status code ရဲ့ meaning ကို ပြောင်းခြင်း |
| — | Old clients က unknown values မကိုင်တွယ်နိုင်ဘဲ enum value အသစ်ထည့်ခြင်း |

### The enum trap — mobile ဘက်က ပြန်ကြည့်ခြင်း

Server က `"status":"refunded"` ထည့်လိုက်ပါတယ်။ iOS app အဟောင်းရဲ့ Swift `enum` မှာ unknown case မရှိရင် decoder fail ဖြစ်ပြီး orders screen တစ်ခုလုံး empty ဖြစ်သွားနိုင်ပါတယ်။ နှစ်ဘက်လုံးက ကာကွယ်ရပါမယ်။ Client မှာ unknown fallback ထည့်ပြီး server team က enum values အသစ်ကို compatibility risk အဖြစ် သဘောထားရပါတယ်။ Mobile developer အနေနဲ့ ဒီအချက်ကို team နှစ်ဘက်လုံးမှာ အလေးထားစေနိုင်ပါတယ်။



### ဖြည့်စွက်ရှင်းလင်းချက် — additive change လည်း assumptions ရှိပါတယ်

Response field အသစ်ထည့်တာ non-breaking ဖြစ်ဖို့ old client က unknown fields ကို လက်ခံနိုင်ရပါတယ်။ Validation လျော့ပေးတာက input လက်ခံနိုင်မှုကို တိုးစေပေမဲ့ output meanings သို့မဟုတ် behavior ပြောင်းသွားရင် compatibility ကို ပြန်စစ်ရပါတယ်။

### Version ဘယ်လိုသတ်မှတ်မလဲ

Major version ကို URL ထဲ `/v1/notes` လိုထည့်တာက ရိုးရှင်းပြီး logs ထဲမှာမြင်ရလွယ်သလို route ခွဲရလည်းလွယ်ပါတယ်။ Header-based versioning လည်းရှိပါတယ်။ ဒီသင်ခန်းစာမှာ URL versioning ကို လက်တွေ့အသုံးချရလွယ်တဲ့ default အဖြစ် ယူထားပါတယ်။

- Safe changes တွေပဲလုပ်ပြီး **v1** ကို တတ်နိုင်သလောက် ဆက်ထိန်းပါ။
- Redesign ကြီးမှ **v2** ထုတ်ပါ။ ထုတ်ပြီးရင် v1 နဲ့ v2 နှစ်ခုလုံးကို လပေါင်းများစွာ ထိန်းရနိုင်တဲ့ maintenance cost ရှိပါတယ်။
- တစ်ခုခုဖယ်ချင်ရင် docs မှာ deprecated လို့ကြေညာပါ။ သင့်တော်တဲ့ `Deprecation` သို့မဟုတ် `Sunset` header ထည့်ပြီး traffic နည်းသွားပြီလား logs နဲ့စောင့်ကြည့်ပါ။ Clients ရွှေ့ပြောင်းနိုင်တဲ့ အစီအစဉ်နဲ့အတူမှ ဖယ်ပါ။

**Deprecation / Sunset**

**Deprecation** က “ဒီ API ကို အနာဂတ်အတွက် ဆက်မမှီခိုတော့ဘဲ version အသစ်ဆီ ရွှေ့ဖို့ စီစဉ်ပါ” လို့အသိပေးတာပါ။ **Sunset** က resource သို့မဟုတ် API ကို ဘယ်အချိန်နောက်ပိုင်း မရတော့မလဲဆိုတာ အသိပေးဖို့ သုံးတဲ့ header ပါ။ Deprecated ဆိုတာ ချက်ချင်းပျက်သွားပြီလို့ မဆိုလိုပါ။

### Minimum app version ကို ကြိုစီစဉ်ထားခြင်း

App အဟောင်းကို “update လုပ်ပေးပါ” လို့ အသိပေးနိုင်တဲ့ mechanism ကို ပထမ release ကတည်းက စီစဉ်ထားပါ။ ဥပမာ request တိုင်းမှာ `X-App-Version: 3.4.1` ပို့ပြီး server က အရမ်းဟောင်းတဲ့ version ကို stable error code `app_update_required` နဲ့ ပြန်ပေးနိုင်ပါတယ်။ မူရင်းစာမှာ `426` သို့မဟုတ် `400` ကို ဥပမာပေးထားပေမဲ့ `426` ရဲ့ meaning အတွက် အောက်က correction ကိုကြည့်ပါ။

အခြားပုံစံက `GET /v1/config` response မှာ `min_version` ထည့်ပေးတာပါ။ Launch မလုပ်ခင် app ထဲမှာ update flow မထည့်ထားရင် ထွက်ပြီးသား binary ကို နောက်မှ အလိုအလျောက် update UI လုပ်ခိုင်းဖို့ မဖြစ်နိုင်ပါ။ Server က request တားနိုင်ပေမဲ့ user ကို ကောင်းကောင်း update လမ်းညွှန်နိုင်ဖို့ client က ကြိုတင် support လုပ်ထားရပါတယ်။

### မူရင်း status-code ဥပမာအတွက် correction

**426 Upgrade Required** ရဲ့ HTTP meaning က protocol upgrade ဖြစ်ပါတယ်။ App Store / Play Store မှာ app version update လုပ်ခိုင်းဖို့ သီးသန့် status မဟုတ်ပါ။ Minimum-app-version policy အတွက် documented error contract၊ stable `app_update_required` code နဲ့ client update flow ကို သတ်မှတ်ပါ။ မူရင်း `400` ဥပမာလို ရွေးထားတဲ့ status ကို app နဲ့ server နှစ်ဘက်လုံး သဘောတူထားဖို့ လိုပါတယ်။

ကိုးကားချက်: [1]

### Production API မှာ လိုအပ်တဲ့ အခြားအချက်များ

| အချက် | ဘာကြောင့် လိုသလဲ |
| --- | --- |
| Rate limits — `429` + `Retry-After` | Buggy app loop တစ်ခု သို့မဟုတ် attacker တစ်ယောက်က requests အများကြီးပို့ပြီး API ကို ထိခိုက်စေတာကို ကန့်သတ်ပေးပါတယ်။ |
| HTTPS only | Traffic ကို ကာကွယ်ဖို့ပါ။ “Internal API” ဆိုတာနဲ့ unencrypted traffic ကို အလိုအလျောက် safe လို့ မယူဆပါနဲ့။ |
| Response တိုင်းမှာ request ID | User ရဲ့ bug report နဲ့ server logs ကို ချိတ်ဆက်ပေးပါတယ်။ |
| Server timeouts | ဥပမာ `http.Server{ReadHeaderTimeout: 5 * time.Second, ...}`။ Go HTTP server ရဲ့ timeout fields တွေကို default zero အတိုင်းထားရင် သက်ဆိုင်ရာ timeout မရှိနိုင်ပါ။ |
| Spec ကနေ docs ထုတ်ခြင်း | OpenAPI file ကနေ docs page နဲ့ client code ထုတ်ပါ။ Wiki အဟောင်းထက် spec ကို source of truth အဖြစ် ထိန်းပါ။ |

**Rate limiting / Retry-After**

**Rate limiting** က user၊ API key၊ IP စတဲ့ scope တစ်ခုအလိုက် အချိန်ကာလတစ်ခုအတွင်း requests ဘယ်နှကြိမ် လက်ခံမလဲ သတ်မှတ်တာပါ။ Limit ကျော်ရင် `429` ပြန်ပေးနိုင်ပါတယ်။ **Retry-After** က client ကို ဘယ်လောက်ကြာမှ ပြန်ကြိုးစားသင့်သလဲ အသိပေးပါတယ်။ Mobile app က ချက်ချင်းအဆက်မပြတ် retry မလုပ်ဘဲ ဒီညွှန်ကြားချက်ကို လေးစားရပါတယ်။



### Review rules — စစ်ဆေးရန်အချက်များ

- API ကိုထိတဲ့ PR တိုင်းမှာ “လွန်ခဲ့တဲ့တစ်နှစ်က app က ဆက်အလုပ်လုပ်မလား” လို့မေးပါ။
- ရှိပြီးသား response field ကို rename / remove လုပ်ထားရင် version အသစ်နဲ့ migration plan မရှိသေးသရွေ့ PR ကိုတားပါ။
- ပထမ release မတိုင်မီ update လုပ်ခိုင်းနိုင်တဲ့ client flow ရှိထားပါစေ။

## API review checklist

ဒီ checklist ကို ထုတ်ထားပြီး ကိုယ်ရေးတဲ့ PR ဖြစ်ဖြစ် AI ရေးတဲ့ PR ဖြစ်ဖြစ် API review တိုင်းမှာ သုံးပါ။

### Design

- Code မရေးခင် endpoint ကို spec (OpenAPI) ထဲ ရေးထားပြီးပြီလား။
- URL က plural noun၊ lowercase ဖြစ်သလား။ Nesting ကို လိုအပ်သလောက်ပဲထားပြီး ဒီသင်ခန်းစာရဲ့ guideline အရ one level ထက် မများအောင် စဉ်းစားထားသလား။
- Method မှန်သလား — GET က read၊ POST က create/action၊ PATCH က edit၊ DELETE က delete ဖြစ်သလား။
- Screen တစ်ခုအတွက် network round trips နည်းသလား။ Home screen တစ်ခုကို calls 9 ခု ခေါ်ခိုင်းနေတာမျိုး မရှိဘူးလား။

### Responses

- Status code က အခြေအနေအမှန်ကို ပြသလား။ `200 + success:false` နဲ့ error ဖုံးထားတာ မရှိဘူးလား။
- 401 ကို authentication ပြဿနာ၊ 403 ကို permission ပြဿနာအတွက် သုံးထားသလား။ တခြား user ရဲ့ data ရှိ/မရှိ ဖုံးကွယ်ဖို့ သင့်တော်ရာမှာ 404 သုံးထားသလား။
- Response အတွက် သီးခြား struct ရှိသလား။ DB model ကို တိုက်ရိုက် encode မလုပ်ထားဘူးလား။
- Times က RFC 3339 UTC၊ money က integer + currency၊ IDs က strings ဖြစ်သလား။
- Empty lists က `[]` ဖြစ်သလား၊ `null` မဖြစ်ဘူးလား။ List response ကို object ထဲ wrap လုပ်ထားသလား။

### Input

- Request အတွက် သီးခြား struct သုံးပြီး allowed fields တွေပဲ လက်ခံသလား။ Mass assignment မဖြစ်ဘူးလား။
- `http.MaxBytesReader` နဲ့ body size ကန့်သတ်ထားသလား။
- Input အားလုံးကို server ဘက်မှာ validate လုပ်သလား။
- PATCH မှာ pointer fields သို့မဟုတ် field presence ခွဲနိုင်တဲ့နည်း သုံးထားသလား။

### Errors

- နေရာတိုင်းမှာ error shape တူပြီး stable `code` နဲ့ `request_id` ပါသလား။
- Response ထဲမှာ `err.Error()`၊ SQL၊ stack trace တွေ မပေါက်ကြားဘူးလား။
- User input mistakes ကို 4xx နဲ့ပြပြီး 5xx လို့ မမှားသတ်မှတ်ထားဘူးလား။

### Lists

- Pagination မှာ default limit နဲ့ max limit ရှိသလား။
- Cursor ordering က value + ID ပါသလား။
- Sort/filter fields တွေ allow-list ကလာပြီး queries ကို သင့်တော်တဲ့ index က support လုပ်သလား။

### Writes and change

- Money၊ orders၊ messages လို duplicate မဖြစ်သင့်တဲ့ action တွေမှာ idempotency key နဲ့ atomic duplicate protection ပါသလား။
- Shared edits မှာ version / ETag check ပါသလား။ Conflict ကို 409 သို့မဟုတ် `If-Match` failure အတွက် 412 နဲ့ ကိုင်တွယ်သလား။
- Slow work အတွက် `202 + job` pattern သင့်တော်သလား။
- Change က app အဟောင်းတွေအတွက် safe ဖြစ်သလား၊ မဖြစ်ရင် version အသစ်နဲ့ ထုတ်ထားသလား။
- Rate limits နဲ့ server timeouts သတ်မှတ်ထားသလား။

## Quiz: API owner တစ်ယောက်လို စဉ်းစားကြည့်ပါ

မေးခွန်း 30 — 30 မိနစ် — မေးခွန်းတစ်ခုလျှင် အကောင်းဆုံးအဖြေတစ်ခုကို ရွေးပါ

သင်ခန်းစာကို ပြန်မကြည့်သေးဘဲ real code review မှာ senior တစ်ယောက် ရွေးမယ့်အဖြေကို စဉ်းစားပါ။ မှားတဲ့ရွေးချယ်စရာတချို့က “အလုပ်ဖြစ်” ပေမဲ့ နောက်မှ ပြဿနာတက်စေပါတယ်။ အဖြေတွေကို အောက်က sheet မှာ မှတ်ပြီး နောက်ဆုံးပိုင်းက answer key နဲ့ စစ်ပါ။

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| 1 ____ | 2 ____ | 3 ____ | 4 ____ | 5 ____ | 6 ____ |
| 7 ____ | 8 ____ | 9 ____ | 10 ____ | 11 ____ | 12 ____ |
| 13 ____ | 14 ____ | 15 ____ | 16 ____ | 17 ____ | 18 ____ |
| 19 ____ | 20 ____ | 21 ____ | 22 ____ | 23 ____ | 24 ____ |
| 25 ____ | 26 ____ | 27 ____ | 28 ____ | 29 ____ | 30 ____ |

### Section A. URLs နဲ့ Methods

Q1–Q5

### 1. “User 42 ရဲ့ orders list ကိုယူမယ်” ဆိုရင် ဘယ် endpoint design က အကောင်းဆုံးလဲ။

- A. `GET /getOrders?userId=42`
- B. `POST /orders/list` နဲ့ `{"user_id":42}`
- C. `GET /v1/users/42/orders`
- D. `GET /v1/Order/User/42/All`

### 2. ဘယ် method အုပ်စုက idempotent ဖြစ်သလဲ။ ဆိုလိုတာက တူညီတဲ့ request ကို retry လုပ်လည်း ရည်ရွယ်ထားတဲ့ နောက်ဆုံး state က မပြောင်းတာပါ။

- A. GET, POST, PUT
- B. POST, PATCH
- C. HTTP methods အားလုံး
- D. GET, PUT, DELETE

### 3. AI က `GET /v1/notes/{id}/delete` လို့ရေးထားတယ်။ အဓိကပြဿနာက ဘာလဲ။

- A. GET က data မပြောင်းသင့်ပါ။ Link preview၊ prefetch၊ retry တို့က note ကို မရည်ရွယ်ဘဲ ဖျက်မိစေနိုင်ပါတယ်။
- B. URL ရှည်လွန်းတယ်။
- C. GET requests မှာ path parameters ထည့်လို့မရဘူး။
- D. ပြဿနာမရှိဘူး။ Postman မှာ အလုပ်ဖြစ်တယ်။

### 4. “Cancel order” feature လုပ်ဖို့ ဘယ် design က အရှင်းလင်းဆုံးလဲ။

- A. `POST /v1/orders/{id}/cancel`
- B. `GET /v1/cancelOrder?id=5`
- C. `DELETE /v1/orders/{id}` ခေါ်ပြီး order ကို cancelled state နဲ့ ဆက်သိမ်းထားခြင်း
- D. `PUT /v1/orders` နဲ့ orders list အကုန်ပို့ခြင်း

### 5. Go 1.22+ routing မှာ အောက်က route တစ်ခုပဲ register လုပ်ထားပါတယ်။ Client က `DELETE /v1/notes/5` ပို့လာရင် ဘာဖြစ်မလဲ။

```go
mux.HandleFunc("GET /v1/notes/{id}", h.getNote)
```

- A. `getNote` က ဆက် run သွားမယ်။
- B. Server က panic ဖြစ်မယ်။
- C. Go က `405 Method Not Allowed` ကို အလိုအလျောက် ပြန်ပေးမယ်။
- D. Go က body အလွတ်နဲ့ `200` ပြန်ပေးမယ်။

### Section B. Status codes

မေးခွန်း 6 မှ 11 အထိ

### 6. `POST /v1/users` က user အသစ်တစ်ယောက်ကို ဖန်တီးပြီးသွားပြီ။ ဘယ် response က အသင့်တော်ဆုံးလဲ။

- A. `200` နဲ့ body ထဲမှာ `"ok"` ပြန်ပေးမယ်။
- B. `201` နဲ့ user အသစ်ရဲ့ data၊ `Location` header တို့ကို ပြန်ပေးမယ်။
- C. Body မပါဘဲ `204` ပြန်ပေးမယ်။
- D. `202 Accepted` ပြန်ပေးမယ်။

### 7. User ရဲ့ access token က expire ဖြစ်နေပြီ။ ဘယ် status ကို သုံးသင့်လဲ။

- A. `400`
- B. `403`
- C. `500`
- D. `401`

### 8. Login ဝင်ထားတဲ့ ပုံမှန် user တစ်ယောက်က admin-only endpoint ကို ခေါ်လိုက်တယ်။ ဘယ် status ပြန်ပေးသင့်ပြီး app က ဘာလုပ်သင့်လဲ။

- A. `403` ပြန်ပေးမယ်။ App က “ခွင့်ပြုချက်မရှိပါ” လို့ ပြပြီး user ကို login ဝင်ထားဆဲအတိုင်း ထားမယ်။
- B. `401` ပြန်ပေးမယ်။ App က user ကို logout လုပ်မယ်။
- C. `500` ပြန်ပေးမယ်။ App က “server error” လို့ ပြမယ်။
- D. `200` နဲ့ `{"allowed":false}` ပြန်ပေးမယ်။

### 9. User A က User B ပိုင်တဲ့ `/v1/invoices/123` ကို request ပို့လာတယ်။ Senior developer အများစုက ဘာပြန်ပေးမလဲ။

- A. `200` နဲ့ invoice ကို ပြန်ပေးပြီး client ဘက်မှာ ဖျောက်ထားမယ်။
- B. `403` ပြန်ပေးမယ်။ ဒါဆို A က ဒီ invoice ဟာ private ဖြစ်ကြောင်း သိမယ်။
- C. `404` ပြန်ပေးမယ်။ ဒါဆို A က invoice 123 ရှိနေတာကိုပါ မသိနိုင်တော့ဘူး။
- D. `409 Conflict` ပြန်ပေးမယ်။

### 10. Client က `{"title":` ဆိုတဲ့ မပြည့်စုံတဲ့ JSON ကို ပို့လာတယ်။ AI ရေးပေးထားတဲ့ handler က `500` ပြန်ပေးတယ်။ ဒါက ဘာကြောင့် ပြဿနာဖြစ်တာလဲ။

- A. ပြဿနာမရှိပါဘူး။ Error ဘာပဲဖြစ်ဖြစ် `500` သုံးလို့ရတယ်။
- B. ဒါက client input မှားတာဖြစ်လို့ `400` ဖြစ်သင့်တယ်။ မလိုအပ်ဘဲ `500` ပြန်ပေးနေရင် alert တွေ တက်လာပြီး တကယ့် server bug တွေကို ရှာရခက်စေတယ်။
- C. `404` ပြန်ပေးသင့်တယ်။
- D. App မ crash အောင် `200` ပြန်ပေးသင့်တယ်။

### 11. Client တစ်ခုက သတ်မှတ်ထားတဲ့ limit ကို ကျော်ပြီး တစ်စက္ကန့်မှာ request 50 ပို့နေတယ်။ ဘယ် response က အသင့်တော်ဆုံးလဲ။

- A. `403 Forbidden`
- B. Header မပါဘဲ `503`
- C. `Retry-After` header ပါတဲ့ `429 Too Many Requests`
- D. Response မပေးဘဲ connection ကို ပိတ်ချမယ်။

### Section C. Request နဲ့ Response shape

မေးခွန်း 12 မှ 18 အထိ

### 12. Product price ကို JSON မှာ ဘယ်လိုပို့သင့်လဲ။

- A. `"price": 19.99`
- B. `"price": "$19.99"`
- C. `"price": {"amount": 1999, "currency": "USD"}`
- D. `"price": 20` — ပိုလွယ်အောင် round လုပ်ထားမယ်။

### 13. ဘယ် time value က ဒီသင်ခန်းစာရဲ့ senior review rule နဲ့ ကိုက်ညီလဲ။

- A. `"09/11/2026 10:18"`
- B. Server ရဲ့ local time zone နဲ့ `"2026-11-09 10:18:48"`
- C. `"Nov 9, 2026"`
- D. `"2026-11-09T10:18:48Z"`

### 14. Database မှာ big integer သုံးထားရင်တောင် ID တွေကို API မှာ string အနေနဲ့ ပို့လေ့ရှိတာ ဘာကြောင့်လဲ။

- A. JavaScript က `2^53` အထက်က integer တွေကို တိတိကျကျ မထိန်းသိမ်းနိုင်လို့ ID ကြီးတွေ တန်ဖိုးပြောင်းသွားနိုင်တယ်။ String သုံးထားရင် နောက်ပိုင်း ID type ပြောင်းရတာလည်း လွယ်တယ်။
- B. String တွေက ပို့ရတာ ပိုမြန်တယ်။
- C. JSON က number ကို support မလုပ်ဘူး။
- D. Go က `int64` ကို encode မလုပ်နိုင်ဘူး။

### 15. ဒီ handler မှာ အဓိကအန္တရာယ်က ဘာလဲ။

```go
type User struct {
    ID           string `json:"id"`
    Email        string `json:"email"`
    PasswordHash string `json:"password_hash"`
    Role         string `json:"role"`
}

func (h *Handler) getMe(w http.ResponseWriter, r *http.Request) {
    u, _ := h.store.GetUser(r.Context(), userIDFrom(r))
    json.NewEncoder(w).Encode(u)
}
```

- A. JSON tags တွေမှာ `snake_case` သုံးထားတယ်။
- B. `password_hash` ကို client ဆီ ထုတ်ပေးမိတယ်။ Error ကိုလည်း လျစ်လျူရှုထားတယ်။ သီးခြား response struct သုံးသင့်တယ်။
- C. `json.NewEncoder` က နှေးတယ်။
- D. Method ကို `POST` ပြောင်းသင့်တယ်။

### 16. အပေါ်က `User` struct ကိုပဲ သုံးထားတယ်။ ဒီ “edit profile” handler ကို attacker က ဘယ်လို အလွဲသုံးစားလုပ်နိုင်လဲ။

```go
var u User
json.NewDecoder(r.Body).Decode(&u)
u.ID = userIDFrom(r)
h.store.SaveUser(r.Context(), u)
```

- A. ဘာမှလုပ်လို့မရဘူး။ ID ကို server က သတ်မှတ်ထားပြီးသား။
- B. Server ကို `405` ပြန်ပေးအောင် လုပ်နိုင်တယ်။
- C. တခြား user တွေရဲ့ email တွေကို ဖတ်နိုင်တယ်။
- D. `{"role":"admin"}` ပို့ပြီး admin ဖြစ်အောင် လုပ်နိုင်တယ်။ ဒါကို mass assignment လို့ ခေါ်တယ်။

### 17. Note မရှိတဲ့ user အတွက် `{"items": null}` ပြန်လာပြီး Android app က crash ဖြစ်သွားတယ်။ Go ဘက်က အကြောင်းရင်းနဲ့ ဖြေရှင်းနည်းက ဘာလဲ။

- A. Nil slice ကို encode လုပ်ရင် `null` ဖြစ်တယ်။ `make([]Note, 0)` ကို သုံးမယ်။
- B. DB ပျက်နေတယ်။ Restart လုပ်မယ်။
- C. Field မှာ `omitempty` ထည့်မယ်။
- D. List အလွတ်ဖြစ်ရင် `404` ပြန်ပေးမယ်။

### 18. Request body ကို decode မလုပ်ခင် `http.MaxBytesReader` ထည့်သုံးရတာ ဘာကြောင့်လဲ။

- A. JSON parsing ကို ပိုမြန်စေတယ်။
- B. HTTPS အတွက် မဖြစ်မနေလိုတယ်။
- C. JSON fields တွေကို validate လုပ်ပေးတယ်။
- D. Server memory အများကြီး သုံးမိစေနိုင်တဲ့ body အကြီးကြီးကို client က ပို့လာတာမျိုးကို တားဆီးပေးတယ်။

### Section D. Errors

မေးခွန်း 19 မှ 21 အထိ

### 19. Handler ထဲက ဒီတစ်ကြောင်းမှာ ဘာပြဿနာရှိလဲ။

```go
http.Error(w, err.Error(), http.StatusInternalServerError)
```

- A. ပြဿနာမရှိဘူး။ ဒါက ပုံမှန်သုံးနေကျနည်းပဲ။
- B. SQL၊ table names၊ file paths လို internal details တွေ client ဆီ ပေါက်ကြားသွားနိုင်တယ်။
- C. `500` ဆိုတာ တကယ့် status code မဟုတ်ဘူး။
- D. Go မှာ `http.Error` မရှိဘူး။

### 20. Mobile app အတွက် ဘယ် error response က အသင့်တော်ဆုံးလဲ။

- A. Plain text နဲ့ `Error!`
- B. Status `200` နဲ့ `{"success": false}`
- C. `{"code":"validation_failed","title":"...","request_id":"req_8f2a","errors":[{"field":"email","code":"invalid"}]}`
- D. Endpoint တစ်ခုချင်းစီမှာ အဆင်ပြေသလို JSON shape မတူတာတွေ သုံးမယ်။

### 21. App က error message ကို မကြည့်ဘဲ error `code` အပေါ်မှာ `switch` လုပ်သင့်တာ ဘာကြောင့်လဲ။

- A. Message စာသားကို ပြန်ရေးတာ၊ ဘာသာပြန်တာ လုပ်နိုင်တယ်။ Code ကတော့ contract ရဲ့ တည်ငြိမ်တဲ့ အစိတ်အပိုင်းဖြစ်တယ်။
- B. Code တွေက ပိုတိုတယ်။
- C. Message တွေကို JSON မှာ မပို့ဘူး။
- D. ဘာကွာခြားချက်မှ မရှိဘူး။

### Section E. Lists

မေးခွန်း 22 မှ 25 အထိ

### 22. Social feed တစ်ခုမှာ စက္ကန့်တိုင်း post အသစ်တွေ ဝင်နေတယ်။ Pagination ကို `?page=3&size=20` ဆိုတဲ့ offset နည်းနဲ့ လုပ်ထားရင် user က ဘာတွေ သတိထားမိမလဲ။

- A. ဘာမှမဖြစ်ဘူး။ Feed တွေအတွက် offset က အကောင်းဆုံးပဲ။
- B. API က `409` ပြန်ပေးမယ်။
- C. App က ပုံတွေ ပြလို့မရတော့ဘူး။
- D. Scroll လုပ်နေတုန်း post တွေ ထပ်လာတာ၊ ပျောက်သွားတာတွေ ဖြစ်နိုင်ပြီး နောက်ပိုင်း page တွေ နှေးလာမယ်။ Cursor pagination က ဒီပြဿနာနှစ်ခုကို ဖြေရှင်းပေးတယ်။

### 23. Cursor query က `ORDER BY created_at DESC` နဲ့ `WHERE created_at < $cursor` နှစ်ခုပဲ သုံးထားတယ်။ ဘာမှားနိုင်လဲ။

- A. ဘာမှမမှားနိုင်ဘူး။
- B. Page အကူးမှာ `created_at` တူတဲ့ row နှစ်ခုရှိရင် တစ်ခုကို လုံးဝကျော်သွားနိုင်တယ်။ Tie-breaker အဖြစ် `id` ထည့်သုံးရမယ်။
- C. Query က row တွေကို random order နဲ့ ပြန်ပေးမယ်။
- D. Cursor တွေက UUID နဲ့ပဲ အလုပ်လုပ်တယ်။

### 24. Client က `GET /v1/notes?limit=500000` ကို ခေါ်လာတယ်။ Server က ဘာလုပ်သင့်လဲ။

- A. Client တောင်းထားတဲ့အတိုင်း item 500,000 လုံးကို ပြန်ပေးမယ်။
- B. `500 Internal Server Error` ပြန်ပေးမယ်။
- C. သတ်မှတ်ထားတဲ့ maximum — ဥပမာ 100 — အထိပဲ ခွင့်ပြုမယ်၊ ဒါမှမဟုတ် `400` နဲ့ reject လုပ်မယ်။
- D. ဒီ request အတွက် pagination ကို လျစ်လျူရှုမယ်။

### 25. Sorting အတွက် AI က ဒီလိုရေးပေးထားတယ်။ ဘာပြဿနာရှိလဲ။

```go
sort := r.URL.Query().Get("sort")
q := "SELECT * FROM notes ORDER BY " + sort
```

- A. SQL injection ဖြစ်နိုင်တယ်။ Input value ကို ခွင့်ပြုထားတဲ့ column တွေပါတဲ့ allow-list ကနေ map လုပ်ရမယ်။
- B. `SELECT *` က နည်းနည်းနှေးတာကလွဲရင် အဆင်ပြေတယ်။
- C. Sorting ကို SQL မှာမလုပ်ဘဲ Go မှာပဲ လုပ်ရမယ်။
- D. Sorting အတွက် query params သုံးလို့မရဘူး။

### Section F. Safe writes နဲ့ Versioning

မေးခွန်း 26 မှ 30 အထိ

### 26. Timeout ဖြစ်သွားလို့ app က `POST /v1/payments` ကို retry လုပ်တယ်။ User ကို ငွေနှစ်ခါ ဖြတ်မိသွားတယ်။ ဘယ်လိုဖြေရှင်းတာ အကောင်းဆုံးလဲ။

- A. Mobile team ကို ဘယ်တော့မှ retry မလုပ်ဖို့ ပြောမယ်။
- B. Timeout ကို ပိုရှည်အောင်ထားမယ်။
- C. User action တစ်ကြိမ်အတွက် တစ်ခါပဲဖန်တီးထားတဲ့ `Idempotency-Key` ကို မဖြစ်မနေ ပို့ခိုင်းမယ်။ ထပ်လာတဲ့ request တွေအတွက် server က သိမ်းထားပြီးသား result ကို ပြန်ပေးမယ်။
- D. Method ကို `PUT` ပြောင်းမယ်။

### 27. `PATCH /v1/me` မှာ “bio ကို မပို့ထားဘူး” နဲ့ “bio ကို empty string ပြောင်းချင်တယ်” ဆိုတာ ဘယ်လိုခွဲမလဲ။

- A. `Bio *string` သုံးမယ်။ `nil` ဆိုရင် မပို့ထားတာလို့ သတ်မှတ်မယ်။
- B. `Bio string` သုံးပြီး `if Bio == ""` နဲ့ စစ်မယ်။
- C. `omitempty` သုံးမယ်။
- D. ခွဲလို့မရဘူး။ `PUT` ပြောင်းသုံးမယ်။

### 28. Admin နှစ်ယောက်က product တစ်ခုတည်းကို တစ်ပြိုင်နက် edit လုပ်ကြတယ်။ နောက်ဆုံး save လုပ်တဲ့အခါ ပထမတစ်ယောက်ရဲ့ ပြင်ဆင်ချက်တွေကို မသိလိုက်ဘဲ overwrite လုပ်မိတယ်။ ဘယ်လိုဖြေရှင်းတာ အကောင်းဆုံးလဲ။

- A. Admin တစ်ယောက်ပဲ ခွင့်ပြုမယ်။
- B. Update အောင်မြင်တဲ့အထိ retry လုပ်မယ်။
- C. Go handler ထဲမှာ mutex ထည့်မယ်။
- D. Update လုပ်ချိန်မှာ `version` ဒါမှမဟုတ် `ETag` စစ်မယ်။ Data ပြောင်းသွားပြီဆိုရင် `409`/`412` ပြန်ပေးပြီး app က reload လုပ်ဖို့ တောင်းဆိုမယ်။

### 29. ဘယ်ပြောင်းလဲမှုက app version အဟောင်းတွေအတွက် breaking change ဖြစ်မလဲ။

- A. User response မှာ optional field အသစ် `avatar_url` ထည့်တာ။
- B. Endpoint အသစ် `GET /v1/tags` ထည့်တာ။
- C. User response ထဲက `name` ကို `full_name` လို့ rename လုပ်တာ။
- D. Optional query param `?include_archived=true` ထည့်တာ။

### 30. ကိုယ့် app အတွက် API အသစ်တည်ဆောက်ပေးဖို့ AI ကို ခိုင်းတော့မယ်။ ဘယ်နည်းက အကောင်းဆုံး result ရစေမလဲ။

- A. Contract ကို အရင်ရေးမယ်။ OpenAPI မှာ endpoints၊ fields၊ errors တွေ သတ်မှတ်မယ်။ AI ကို ပေးပြီး contract မပြောင်းဖို့ ပြောမယ်။
- B. “Build me a backend for a notes app” လို့ပဲ ပြောပြီး AI လုပ်ပေးလာတာကို လက်ခံမယ်။
- C. Database table တစ်ခုချင်းစီကို endpoint တစ်ခုချင်းစီအဖြစ် ကူးပေးဖို့ ခိုင်းမယ်။
- D. Endpoint တစ်ခုချင်းစီအတွက် framework အသစ်တစ်ခုစီကို AI စိတ်ကြိုက် ရွေးခိုင်းမယ်။

## Answer key နဲ့ အကြောင်းပြချက်များ

**မေးခွန်း 30 လုံး ဖြေပြီးမှ ဒီအပိုင်းကို ဖတ်ပါ။**

| Q | ANS | အကြောင်းရင်း | Part |
| --- | --- | --- | --- |
| 1 | C | Plural noun၊ version prefix နဲ့ nesting တစ်ဆင့်ကို သုံးထားတယ်။ A မှာ verb ပါတယ်။ B က data ဖတ်ဖို့ `POST` သုံးထားတယ်။ D က lowercase မဟုတ်သလို plural လည်း မဟုတ်ဘူး။ | 2 |
| 2 | D | `GET`၊ `PUT`၊ `DELETE` တွေကို ထပ်ပို့ရင် intended final state က တူနေတယ်။ `POST` က ပို့တိုင်း အသစ်ထပ်ဖန်တီးနိုင်တယ်။ `PATCH` ကတော့ idempotent ဖြစ်ဖို့ အာမခံမထားဘူး။ | 2 |
| 3 | A | `GET` ဟာ safe ဖြစ်ရမယ်။ Crawler၊ link preview၊ prefetch နဲ့ proxy retry တွေက `GET` ကို အလိုအလျောက် ပို့နိုင်တယ်။ | 2 |
| 4 | A | Action sub-resource ကို ရှင်းရှင်းလင်းလင်း သတ်မှတ်ထားတယ်။ B က data ပြောင်းတဲ့အလုပ်ကို `GET` နဲ့ လုပ်ထားတယ်။ C က “cancel” ဆိုတဲ့ action ကို “delete” ထဲမှာ ထည့်ဖုံးထားလို့ အဓိပ္ပာယ်ရှုပ်စေတယ်။ | 2 |
| 5 | C | Method က route pattern ရဲ့ အစိတ်အပိုင်းဖြစ်တယ်။ Path ကိုသိပေမယ့် method မကိုက်ရင် Go ရဲ့ mux က `Allow` header နဲ့အတူ `405` ပြန်ပေးတယ်။ | 2 |
| 6 | B | `201 Created`၊ အသစ်ဖန်တီးထားတဲ့ object နဲ့ အဲဒီ resource ဆီညွှန်းတဲ့ `Location` ကို ပြန်ပေးတယ်။ Object ပါပြီးသားဖြစ်လို့ app က နောက်ထပ် `GET` တစ်ခါ ခေါ်စရာ မလိုတော့ဘူး။ | 3 |
| 7 | D | `401` ဆိုတာ authentication မရှိတာ၊ ဒါမှမဟုတ် မမှန်တော့တာကို ဆိုလိုတယ်။ App က token refresh လုပ်သင့်တယ်၊ မရရင် login ပြန်ဝင်ခိုင်းသင့်တယ်။ | 3 |
| 8 | A | `403` ဆိုတာ user ဘယ်သူလဲ သိပြီးသားပေမယ့် ဒီအလုပ်အတွက် permission မရှိတာကို ဆိုလိုတယ်။ ဒီနေရာမှာ `401` ပို့ရင် app က user ကို အကြောင်းမဲ့ logout လုပ်မိနိုင်တယ်။ | 3 |
| 9 | C | `404` ပြန်ပေးခြင်းက resource ရှိနေတာကိုပါ မဖော်ပြဘူး။ ဒီ scenario မှာ `403` ပြန်ပေးရင် resource ရှိတယ်ဆိုတဲ့ အချက်အလက်ကို တစ်ဖက်က ခန့်မှန်းနိုင်တယ်။ | 3 |
| 10 | B | Input ပျက်နေတာက client ဘက်ကအမှားဖြစ်လို့ `400` သုံးရမယ်။ Alert တွေ အဓိပ္ပာယ်ရှိနေဖို့ `5xx` ကို server ဘက်က failure တွေအတွက် သုံးသင့်တယ်။ | 3 |
| 11 | C | `429` က ဘာဖြစ်သွားလဲဆိုတာ client ကို တိတိကျကျ ပြောပေးတယ်။ `Retry-After` က ဘယ်အချိန်မှာ ပြန်ကြိုးစားသင့်လဲဆိုတာ ပြောပေးတယ်။ | 3, 8 |
| 12 | C | Floating-point number က decimal ငွေကြေးပမာဏတွေကို အမြဲ တိတိကျကျ မသိမ်းနိုင်ဘူး။ Integer minor units — USD အတွက် cents — နဲ့ ISO currency code တွဲသုံးတာက ရှင်းလင်းပြီး ပိုစိတ်ချရတယ်။ | 4 |
| 13 | D | UTC ကို `Z` နဲ့ဖော်ပြထားတဲ့ RFC 3339 format ဖြစ်တယ်။ Time zone မရှုပ်ထွေးဘဲ parse လုပ်ရလွယ်တယ်။ App ဘက်မှာ user ရဲ့ local time ကို ပြောင်းပြမယ်။ | 4 |
| 14 | A | JavaScript ရဲ့ ပုံမှန် `Number` မှာ integer ကြီးတွေ precision ပျောက်နိုင်တယ်။ String သုံးရင် ID တန်ဖိုးကို ထိန်းထားနိုင်ပြီး နောက်ပိုင်း UUID ပြောင်းသုံးဖို့လည်း လွယ်တယ်။ | 4 |
| 15 | B | DB model ကို client ဆီ တိုက်ရိုက်ပို့လိုက်လို့ password hash ပေါက်ကြားသွားတယ်။ Error ကိုလည်း `_` နဲ့ လျစ်လျူရှုထားတယ်။ သီးခြား `userResponse` struct သုံးရမယ်။ | 4 |
| 16 | D | Full model ထဲကို တိုက်ရိုက် decode လုပ်ရင် client က `role` အပါအဝင် field တွေကို ကိုယ်တိုင်သတ်မှတ်နိုင်တယ်။ ပြင်ခွင့်ရှိတဲ့ field တွေပဲ ပါတဲ့ request struct သုံးရမယ်။ | 4 |
| 17 | A | Nil slice ကို JSON marshal လုပ်ရင် `null` ဖြစ်တယ်။ `make([]Note, 0)` သုံးရင် `[]` ရမယ်။ D မမှန်ဘူး။ List အလွတ်ဖြစ်လည်း list request က အောင်မြင်တာဖြစ်လို့ `200` ပဲ ဖြစ်တယ်။ | 4 |
| 18 | D | Limit မရှိရင် 2 GB လောက်ကြီးတဲ့ body ကို ပို့ပြီး server က memory အများကြီး သုံးမိအောင် လုပ်နိုင်တယ်။ Attacker ဘက်က လုပ်ရလွယ်ပြီး server ဘက်မှာ ကုန်ကျစရိတ်ကြီးနိုင်တဲ့ attack တစ်မျိုးဖြစ်တယ်။ | 4 |
| 19 | B | Raw error text ထဲမှာ SQL၊ constraint names၊ file paths တွေ ပါနိုင်တယ်။ အသေးစိတ်ကို log ထဲမှာထားပြီး client ကို generic message နဲ့ request ID ပဲ ပြန်ပေးရမယ်။ | 5 |
| 20 | C | Response shape တစ်မျိုးတည်း၊ တည်ငြိမ်တဲ့ code၊ လူဖတ်နိုင်တဲ့ title၊ form အတွက် field errors နဲ့ support လုပ်ဖို့ request ID တို့ ပါတယ်။ | 5 |

| Q | ANS | အကြောင်းရင်း | Part |
| --- | --- | --- | --- |
| 21 | A | Code က contract ရဲ့ အစိတ်အပိုင်းဖြစ်ပြီး message က လူဖတ်မယ့် စာသားဖြစ်တယ်။ App က code အလိုက် localized message ပြနိုင်တယ်။ | 5 |
| 22 | D | Row အသစ်တွေဝင်လာတာက offset နေရာတွေကို ရွှေ့သွားစေလို့ item တွေ ထပ်တာ၊ ကျန်ခဲ့တာ ဖြစ်နိုင်တယ်။ Offset ကြီးလာရင် DB က row အများကြီးကို ကျော်ဖတ်ရလို့ နှေးတယ်။ Cursor က နောက်ဆုံးဖတ်ထားတဲ့ sort key ကနေ ဆက်ဖတ်နိုင်တယ်။ | 6 |
| 23 | B | Sort key က unique ဖြစ်ရမယ်။ `(created_at, id)` ကို တွဲသုံးရင် တူညီတဲ့ timestamp ရှိတဲ့ row တွေကိုလည်း သီးခြားစီ ခွဲနိုင်လို့ page အကူးမှာ ကျန်ခဲ့တာကို ရှောင်နိုင်တယ်။ | 6 |
| 24 | C | Client ပို့လာတဲ့ `limit` ကို အကန့်အသတ်မရှိ မယုံကြည်ရဘူး။ Maximum အထိ clamp လုပ်မလား၊ `400` နဲ့ reject လုပ်မလား နှစ်နည်းလုံး ရတယ်။ Endpoint တွေမှာ တစ်သမတ်တည်း ဖြစ်ဖို့လိုတယ်။ | 6 |
| 25 | A | `?sort=id;DROP TABLE notes` လို input ပို့လာနိုင်တယ်။ `$1` placeholder နဲ့ column name ကို တိုက်ရိုက် အစားထိုးလို့မရဘူး။ User value ကို ကြိုသတ်မှတ်ထားတဲ့ column names တွေဆီ map လုပ်ရမယ်။ | 6 |
| 26 | C | Mobile မှာ retry ဖြစ်တာ ပုံမှန်ပါပဲ။ Idempotency key ကို server ဘက်မှာ မှန်မှန်ကန်ကန် ကိုင်တွယ်ထားရင် retry အတွက် ငွေထပ်မဖြတ်ဘဲ ပထမ result ကို ပြန်ပေးနိုင်တယ်။ | 7 |
| 27 | A | Pointer field သုံးရင် မပို့ထားတာက `nil`၊ `""` ကိုညွှန်းတဲ့ pointer ဖြစ်ရင် bio ကို ရှင်းချင်တာလို့ ခွဲနိုင်တယ်။ ရိုးရိုး `string` တစ်ခုတည်းနဲ့ ဒီနှစ်မျိုးကို မခွဲနိုင်ဘူး။ Explicit JSON `null` အတွက် အောက်က ဖြည့်စွက်ချက်ကို ကြည့်ပါ။ | 7 |
| 28 | D | ဒါကို optimistic concurrency လို့ ခေါ်တယ်။ Mutex သုံးတဲ့ C က server process တစ်ခုအတွင်းပဲ ကာကွယ်နိုင်တယ်။ User က လွန်ခဲ့တဲ့ 5 မိနစ်က ဖတ်ထားတဲ့ data အဟောင်းနဲ့ update လုပ်လာတာကိုလည်း မတားနိုင်ဘူး။ | 7 |
| 29 | C | App အဟောင်းတွေက `name` ကိုပဲ ဆက်ဖတ်နေမှာဖြစ်လို့ field မတွေ့တော့ဘူး။ ရှိပြီးသား contract ကို မပြောင်းဘဲ optional data ထပ်ထည့်တာက ပုံမှန်အားဖြင့် compatible ဖြစ်တယ်။ Field ကို rename လုပ်တာ၊ ဖြုတ်တာက breaking change ဖြစ်တယ်။ | 8 |
| 30 | A | Contract ကို သတ်မှတ်ဖို့က ကိုယ့်တာဝန်ဖြစ်ပြီး အဲဒီ contract အတိုင်း code ရေးဖို့ AI ကို ခိုင်းနိုင်တယ်။ Spec ရှင်းလင်းရင် endpoints၊ errors နဲ့ response shapes တွေ တစ်သမတ်တည်း ရလာမယ်။ | 1 |

### ဘာသာပြန်မူအတွက် ဖြည့်စွက်ရှင်းလင်းချက်

- **Q14 — JavaScript safe integer:** Integer အားလုံးကို အတိအကျ ခွဲခြားနိုင်တဲ့ positive maximum က `2^53 - 1` ဖြစ်ပါတယ်။ ID ကို number အနေနဲ့တွက်ချက်ဖို့ မလိုတဲ့အခါ string ပို့ခြင်းက ပိုလုံခြုံပါတယ်။
- **Q22 — Cursor pagination:** Stable sort key၊ index နဲ့ data ပြောင်းလဲမှုအတွက် ကန့်သတ်ချက်တွေကို Part 6 ရဲ့ ဖြည့်စွက်ရှင်းလင်းချက်မှာ ပြန်ကြည့်ပါ။
- **Q25 — SQL placeholder:** `$1` က value အတွက်ဖြစ်ပြီး column name၊ table name၊ `ASC`/`DESC` တို့အတွက် အစားထိုးစရာ မဟုတ်ပါဘူး။ `ORDER BY` ထဲက column ရွေးချယ်မှုကို server သတ်မှတ်ထားတဲ့ allow-list ကနေ map လုပ်ရပါတယ်။
- **Q27 — Absent နဲ့ null:** Go ရဲ့ `*string` မှာ field မပါလာတာနဲ့ explicit JSON `null` ပို့လာတာ နှစ်မျိုးလုံးက `nil` ဖြစ်နိုင်ပါတယ်။ “မပို့ထား”၊ “null လို့ပို့ထား”၊ “value ပို့ထား” ဆိုတဲ့ state သုံးမျိုး ခွဲဖို့လိုရင် presence ကိုပါ မှတ်ထားတဲ့ wrapper ဒါမှမဟုတ် custom unmarshal လိုပါတယ်။

ကိုးကားချက်: [7] · [8] · [2]



### ကိုယ့်အဖြေကို အကဲဖြတ်ကြည့်ပါ

- **27 မှ 30 မှန်:** API owner တစ်ယောက်လို စဉ်းစားတတ်နေပြီ။ Day 3 ကို ဆက်သွားနိုင်ပါတယ်။
- **21 မှ 26 မှန်:** မမှန်တဲ့ မေးခွန်းတွေရဲ့ **Part** column ကိုကြည့်ပြီး သက်ဆိုင်ရာအပိုင်းတွေ ပြန်ဖတ်ပါ။ ပြီးရင် ဆက်သွားပါ။
- **21 အောက်:** မနက်ဖြန်မနက် Part 3၊ 4၊ 7 ကို ပြန်ဖတ်ပြီး quiz ကို ပြန်ဖြေပါ။ ဒီသုံးပိုင်းနဲ့ဆိုင်တဲ့ အမှားတွေက လက်တွေ့ incident တွေ အများကြီး ဖြစ်စေတတ်ပါတယ်။

**15၊ 16၊ 19၊ 25၊ 26** ကို မှန်ခဲ့ရင် လက်တွေ့မှာ ထိခိုက်မှုကြီးစေနိုင်တဲ့ API bug ငါးမျိုးကို review မှာ ဖမ်းနိုင်နေပြီ။ အဲဒါတွေက data leak၊ privilege escalation၊ internal details leak၊ SQL injection နဲ့ double charge တို့ဖြစ်ပါတယ်။


**Privilege escalation**

User တစ်ယောက်က မိမိရသင့်တဲ့ permission ထက် ပိုမြင့်တဲ့ permission ကို ရသွားတာပါ။ ဒီ quiz မှာ `{"role":"admin"}` ပို့ပြီး ပုံမှန် user က admin ဖြစ်သွားတဲ့ case ကို ဆိုလိုပါတယ်။ Mobile UI မှာ admin button ဖျောက်ထားရုံနဲ့ မကာကွယ်နိုင်လို့ server ဘက်မှာ permission နဲ့ ခွင့်ပြုထားတဲ့ input fields ကို စစ်ရပါတယ်။



### စမ်းလုပ်ကြည့်ရန် — 10 မိနစ်

AI ကို အောက်ပါ prompt နဲ့ ခိုင်းကြည့်ပါ။

> Design a REST API for a simple notes app with users. Give me the OpenAPI spec.

ပြီးရင် ဒီစာတမ်းထဲက checklist နဲ့ AI အဖြေကို review လုပ်ပါ။ ဘယ်နှချက် လွတ်နေသလဲ ရေတွက်ပါ။ Pagination limits၊ idempotency နဲ့ consistent error shape တို့ကို AI က မထည့်ပေးမိတတ်ပါတယ်။



### နောက်သင်ခန်းစာ: Day 3

**Architecture and project structure:** Handler၊ service၊ repository တို့ကို ဘယ်လိုခွဲမလဲဆိုတာ လေ့လာမယ်။ ဒီနေ့ design လုပ်ထားတဲ့ API ကို feature တွေ ပိုများလာချိန်မှာလည်း နားလည်ရလွယ်ပြီး ပြင်ဆင်ရလွယ်အောင် ထိန်းထားနိုင်ဖို့ ဖြစ်ပါတယ်။

## ကိုးကားချက်များ

အဓိကမူရင်း: **Day2-API-Design.pdf**၊ စာမျက်နှာ 1–28။ မူရင်း lesson sequence၊ code examples နဲ့ quiz/answer key ကို အခြေခံပြီး မြန်မာလို ပြန်ရေးထားပါတယ်။

အောက်ပါ primary sources တွေက ဖြည့်စွက်ရှင်းလင်းချက်နဲ့ technical correction တွေအတွက် ကိုးကားထားတာဖြစ်ပါတယ်။ Cursor တည်ငြိမ်မှုနဲ့ concurrency အတွက် မှတ်ချက်အချို့က သက်ဆိုင်ရာ behavior ကို အခြေခံပြီး ဆက်လက်ရှင်းပြထားတဲ့ engineering reasoning ဖြစ်ပါတယ်။

1. **[1] RFC 9110 — HTTP Semantics**  
   Safe/idempotent methods၊ 202၊ 413၊ 426၊ conditional requests  
   https://www.rfc-editor.org/rfc/rfc9110.html
2. **[2] Go — encoding/json**  
   Decoder၊ nil slices၊ pointer နဲ့ JSON null  
   https://pkg.go.dev/encoding/json
3. **[3] Go — net/http MaxBytesReader**  
   Request body limit နဲ့ MaxBytesError  
   https://pkg.go.dev/net/http#MaxBytesReader
4. **[4] RFC 9457 — Problem Details**  
   Error format နဲ့ extension fields  
   https://www.rfc-editor.org/rfc/rfc9457.html
5. **[5] Stripe — Idempotent requests**  
   Retry keys၊ parameters တူညီမှု၊ concurrent requests  
   https://docs.stripe.com/api/idempotent_requests
6. **[6] PostgreSQL — LIMIT and OFFSET**  
   Unique ordering နဲ့ large OFFSET ကုန်ကျစရိတ်  
   https://www.postgresql.org/docs/current/queries-limit.html
7. **[7] ECMAScript — Number.MAX_SAFE_INTEGER**  
   2^53 - 1 safe integer boundary  
   https://tc39.es/ecma262/#sec-number.max_safe_integer
8. **[8] PostgreSQL — PREPARE**  
   SQL parameters က value တွေအတွက် ဖြစ်ခြင်း  
   https://www.postgresql.org/docs/current/sql-prepare.html
