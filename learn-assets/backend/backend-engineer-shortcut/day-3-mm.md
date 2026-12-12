---
title: "Go Backend Architecture & Project Structure"
---

Backend code ကို  
တာဝန်အလိုက် ခွဲစီခြင်း

HTTP၊ business rules နဲ့ storage တာဝန်တွေကို senior developer တစ်ယောက်လို ခွဲစီတတ်ဖို့ လေ့လာပါမယ်။ မနေ့က design လုပ်ထားတဲ့ API ကို feature တွေ ပိုများလာချိန်မှာလည်း ပြင်ဆင်ရလွယ်အောင် တည်ဆောက်ဖို့ ဖြစ်ပါတယ်။

**ဒီနေ့ရဲ့ ရည်မှန်းချက်**  
AI ရေးပေးတဲ့ backend ကိုကြည့်ပြီး code တစ်ခုစီ ဘယ်မှာရှိသင့်လဲ၊ ဘာက ဘာကိုမှီခိုသလဲ၊ review မှာ ဘာတွေပြင်ခိုင်းသင့်လဲဆိုတာ ရှင်းပြနိုင်ရပါမယ်။

| Block | Time | |
| --- | --- | --- |
| Read | 60 min | Parts 1–8 နဲ့ code |
| Break | 10 min | ခဏအနားယူပါ |
| Quiz | 30 min | မေးခွန်း 30 ခု |

**OPTIONAL PRACTICE / 45 MIN**  
Notes API ရဲ့ contract ကို ဆက်ထိန်းထားပြီး code ကို refactor လုပ်ကြည့်ပါ။

Mobile developer အတွက် မြန်မာပြန်မူ  
Technical terms ကို English အတိုင်း ထိန်းထားသည်

## မစခင် ဖတ်ရန်

### ဒီမြန်မာပြန်မူအကြောင်း

Technical terms၊ code၊ file paths နဲ့ API contract ကို English အတိုင်း ထိန်းထားပါတယ်။ Backend-specific concepts တွေအောက်မှာ ရှင်းလင်းချက်တိုနဲ့ လိုအပ်တဲ့ဥပမာတွေ ထည့်ထားပါတယ်။ မူရင်း lesson၊ checklist၊ လေ့ကျင့်ခန်းနဲ့ quiz/answer key အားလုံး ပါဝင်ပါတယ်။ ထပ်ဖြည့်ထားတဲ့ ရှင်းလင်းချက်တွေကို သီးခြားမှတ်သားထားပါတယ်။

Go syntax ကနေ API ownership၊ အဲဒီကနေ architecture ဆီ · 3 min

Day 1 မှာ Go code ဖတ်တတ်ဖို့၊ error တွေကို စစ်တတ်ဖို့နဲ့ မလုံခြုံတဲ့ shared state ကို သတိထားတတ်ဖို့ လေ့လာခဲ့ပါတယ်။ Day 2 မှာ code မရေးခင် HTTP contract ကို အရင် design လုပ်ခဲ့ပါတယ်။ ဒီနေ့တော့ အဲဒီ contract နောက်ကွယ်က implementation ကို ဘယ်လိုစုဖွဲ့မလဲဆိုတာ လေ့လာပါမယ်။

### ဒီနေ့ ဖြေရှင်းမယ့် ပြဿနာ

ကိုယ့် app က `POST /v1/notes` ကို ခေါ်နေပြီး အခုတော့ အလုပ်လုပ်ပါတယ်။ ခြောက်လအကြာမှာ web client တစ်ခု၊ background job တစ်ခုနဲ့ database query အသစ်တစ်ခု ထပ်လိုလာတယ်ဆိုပါစို့။ Feature တစ်ခုလုံးကို handler တစ်ခုထဲ ထည့်ရေးထားရင် တစ်နေရာပြင်တိုင်း တခြားနေရာတွေပါ ပျက်သွားနိုင်ပါတယ်။

### မာတိကာ

| Part | သင်ခန်းစာ | Time |
| --- | --- | --- |
| 1 | Folder ထက် တာဝန်ခွဲပုံကို အရင်စဉ်းစားခြင်း | 7 min |
| 2 | HTTP handler: request နဲ့ result ကို ပြောင်းလဲချိတ်ဆက်ပေးခြင်း | 8 min |
| 3 | Service နဲ့ domain: business rules ကို တာဝန်ယူခြင်း | 8 min |
| 4 | Repository: storage details ကို ခွဲထားပြီး လိုအပ်တဲ့ guarantees ကို ထိန်းခြင်း | 8 min |
| 5 | Dependency injection နဲ့ project structure | 8 min |
| 6 | Request တစ်ခုကို အစကနေ အဆုံးအထိ လိုက်ကြည့်ခြင်း | 7 min |
| 7 | Transactions၊ boundaries နဲ့ production မှာ မှားတတ်တာများ | 7 min |
| 8 | Architecture ကို test လုပ်ခြင်းနဲ့ review လုပ်ခြင်း | 7 min |
| Checklist + Lab | Architecture checklist နဲ့ optional practice | 45 min |
| Quiz | မေးခွန်း 30 ခုနဲ့ Answer key | 30 min |

### AI နဲ့အလုပ်လုပ်တဲ့အခါ ကိုယ့်တာဝန်

AI က ကိုယ့် design အတိုင်း implement လုပ်ပေးနိုင်ပါတယ်။ ဒါပေမယ့် **layer တစ်ခုစီက ဘာကို တာဝန်ယူမလဲ၊ ဘယ် dependency တွေကို သုံးခွင့်ရှိမလဲ၊ ဘယ် invariant တွေကို အမြဲထိန်းထားရမလဲ** ဆိုတဲ့ boundaries ကိုတော့ ကိုယ်က ဆုံးဖြတ်ရပါတယ်။ Code မရေးခိုင်းခင် boundary တစ်ခုချင်းစီကို AI က ရှင်းပြပေးဖို့ တောင်းဆိုပါ။

**Invariant**

ဥပမာ “note တစ်ခုရဲ့ title က blank မဖြစ်ရဘူး” ဆိုတဲ့ စည်းမျဉ်းပါ။ ဘယ် caller ကလာလာ၊ ဘယ် code path ကနေ ဝင်လာလာ အမြဲမှန်နေရမယ့် အခြေအနေကို invariant လို့ ခေါ်ပါတယ်။ Architecture ခွဲတဲ့အခါ ဒီစည်းမျဉ်းကို ဘယ်နေရာက ထိန်းမလဲဆိုတာ ရှင်းရပါမယ်။

ဥပမာတွေမှာ Go 1.23+ နဲ့ Days 1–2 က Notes API ကို သုံးထားပါတယ်။ Code block တွေက သဘောတရားပြတဲ့ extracts တွေပါ။ တချို့နေရာမှာ imports, middleware နဲ့ shared HTTP helpers တွေကို ချန်ထားပါတယ်။ Optional exercise မှာ အဲဒီအပိုင်းတွေကို ဆက်စပ်ပြီး runnable project ဖြစ်အောင် လုပ်ရပါမယ်။

## Part 1. Component တစ်ခုစီရဲ့ တာဝန်ကို အရင်စဉ်းစားပါ

ပြင်ဆင်ရတဲ့အခါ ဘယ်လောက်ခက်မလဲဆိုတာကို စဉ်းစားခြင်း · 7 min

Architecture ကောင်းခြင်းကို folder အရေအတွက်နဲ့ မတိုင်းတာပါဘူး။ Feature ပြောင်းတဲ့အခါ code ဘယ်လောက်ပြင်ရမလဲ၊ ဘယ်အပိုင်းတွေ ထိခိုက်မလဲဆိုတာက ပိုအရေးကြီးပါတယ်။

Note အသစ်ဖန်တီးတဲ့ mobile screen တစ်ခုကို စဉ်းစားကြည့်ပါ။ UI, state management, repositories နဲ့ API clients တွေကို ကိုယ်သိပြီးသားပါ။ Backend မှာလည်း အလားတူ တာဝန်ခွဲထားနိုင်ပါတယ်။ ဒါပေမယ့် backend ရဲ့ business rules က client ဘက် validation ကို ကျော်လာတဲ့ request ကိုပါ စစ်ပေးနိုင်ရပါမယ်။ ပြုပြင်ထားတဲ့ mobile app တစ်ခုက client-side validation ကို ကျော်သွားလို့ရပါတယ်။

**Handler**HTTP request နဲ့ response

**Service**Use case နဲ့ business rules

**Repository**Data ဖတ်ခြင်း၊ ရေးခြင်း

**Database**Data ကို အမြဲတမ်းသိမ်းဆည်းခြင်း

ဒီ flow က **runtime မှာ ဘယ် component က ဘယ် component ကို ခေါ်သလဲ** ဆိုတာကို ပြထားပါတယ်။ Handler က request ကို လက်ခံတယ်၊ service က ဘာလုပ်ရမလဲ ဆုံးဖြတ်တယ်၊ repository က storage operation ကို လုပ်တယ်။ Result နဲ့ error တွေက ခေါ်လာတဲ့ဘက်ဆီ ပြန်သွားပါတယ်။ Database က infrastructure ဖြစ်ပါတယ်။ Use case တိုင်းရဲ့ ဆုံးဖြတ်ချက်အားလုံးကို database ထဲမှာပဲ ထည့်ထားရမယ်လို့ မဆိုလိုပါဘူး။

### Layer တစ်ခုစီမှာ ဘာတွေပါသင့်သလဲ

| Layer | ပါသင့်တာ | မပါသင့်တာ |
| --- | --- | --- |
| **Handler** | Routing, JSON DTOs, status codes, authentication context နဲ့ error mapping | SQL, pricing rules နဲ့ transaction အတွင်း လုပ်ဆောင်ချက်တွေ စီမံခြင်း |
| **Service / domain** | Use cases, business decisions, invariants နဲ့ resource access policy | HTTP response writers, JSON decoding နဲ့ SQL details |
| **Repository** | Queries, persistence mapping, storage errors နဲ့ atomic writes | HTTP status codes, UI responses နဲ့ product policy |
| **Composition root** | Config, constructors, connection pools, routes နဲ့ server startup | Request တစ်ခုချင်းစီအတွက် business rules |

**Composition root / connection pool**

App စဖွင့်ချိန်မှာ API client, repository နဲ့ view model တွေကို တည်ဆောက်ပြီး ဆက်ပေးသလို backend မှာလည်း dependencies တွေကို တစ်နေရာတည်းမှာ တည်ဆောက်ချိတ်ဆက်ပေးပါတယ်။ အဲဒီနေရာကို composition root လို့ ခေါ်ပါတယ်။ Database connection တွေကို request တိုင်းအတွက် အသစ်ဖွင့်မယ့်အစား ပြန်သုံးနိုင်အောင် စီမံပေးတာက connection pool ပါ။

ကိုးကားချက်: [7]

**Atomic write**

လုပ်ဆောင်ချက်တစ်ခုအဖြစ် သတ်မှတ်ထားတဲ့ data change ဟာ အကုန်အောင်မြင်မှ အတည်ဖြစ်ရပြီး တစ်ဝက်တစ်ပျက် မကျန်စေရဘူးဆိုတဲ့ အာမခံချက်ပါ။ ဥပမာ ဆက်စပ် data နှစ်ခုကို တစ်ခုတည်းသော transaction ထဲ ရေးတဲ့အခါ နှစ်ခုလုံး အောင်မြင်မှ commit လုပ်တာမျိုးပါ။ အသေးစိတ်ကို Part 7 မှာ ဆက်လေ့လာပါမယ်။



### Mobile ဘက်နဲ့ နှိုင်းယှဉ်ကြည့်ရင်

Handler က ပြင်ပ request နဲ့ use case ကြား ချိတ်ဆက်ပေးတဲ့ adapter လိုပါ။ ဒီသင်ခန်းစာက service ဆိုတာ Flutter data-source class ထက် domain use case နဲ့ ပိုနီးစပ်ပါတယ်။ Repository implementation ကလည်း ကိုယ်သုံးဖူးတဲ့ data adapter နဲ့ ဆင်တူပြီး ဒီမှာတော့ server storage ကို ဖတ်၊ ရေးပေးတာ ဖြစ်ပါတယ်။

### Folder မခွဲခင် တာဝန်ကို ခွဲပါ

Package တစ်ခုထဲမှာ responsibility အမျိုးမျိုး ရှိနေနိုင်ပါတယ်။ File တွေကို နေရာပြောင်းမခွဲခင် behavior တစ်ခုချင်းစီရဲ့ တာဝန်ကို အရင်ခွဲပါ။

### မကောင်းတဲ့ပုံစံ: အလုပ်အားလုံးလုပ်တဲ့ handler

```go
func (h *Handler) createNote(w http.ResponseWriter, r *http.Request) {
    // decode JSON, check title, check subscription, generate ID
    // INSERT INTO notes ...; calculate remaining note quota
    // send notification; format HTTP response
}
```

ဒီ handler ထဲမှာ မတူတဲ့အကြောင်းရင်းတွေကြောင့် ပြင်ရနိုင်တဲ့ အလုပ်တွေ ရောနေပါတယ်။ Policy အသစ်တိုးရင် HTTP code ကို ပြင်ရတယ်။ Worker သို့မဟုတ် CLI ကနေ ဒီ feature ကို ခေါ်ချင်ရင် rule ကို ပြန်ကူးရေးရတယ်။ Storage ပြောင်းရင်လည်း public API adapter ကို ဝင်ပြင်ရပါတယ်။

### ပိုကောင်းတဲ့ပုံစံ: Caller အမျိုးမျိုးက ခေါ်နိုင်တဲ့ use case

```go
// HTTP adapter
n, err := h.service.Create(r.Context(), actorID, req.Title)

// A scheduled import could call the same use case:
n, err := service.Create(ctx, actorID, importedTitle)
```

Caller နှစ်ခုလုံးက business rules တူတူကို သုံးပါတယ်။ Input/output format မတူနိုင်ပေမယ့် caller တစ်ခုက business policy ကို မသိမသာ ကျော်သွားခွင့်မရှိပါဘူး။ Service ဆိုတာ method တိုင်းကို နောက် layer ဆီ ဆက်ခေါ်ပေးရုံ folder တစ်ခု ဖန်တီးထားတာ မဟုတ်ပါဘူး။ လုပ်ဆောင်ချက်အဆင့်တွေကို ချိတ်ဆက်စီမံပေးဖို့ သို့မဟုတ် policy ကို တာဝန်ယူဖို့ တကယ်လိုတဲ့အခါ အသုံးဝင်ပါတယ်။

### ကိုယ့် project အတွက် အသုံးဝင်ပြီး အရိုးရှင်းဆုံးပုံစံကို ရွေးပါ

| Style | ဘယ်အခါ သုံးမလဲ |
| --- | --- |
| **Small feature package** | Feature တစ်ခု၊ file အနည်းငယ်နဲ့ တာဝန်တွေ ရှင်းလင်းနေတဲ့အခါ။ ဒီကနေ စပါ။ |
| **Layered architecture** | Service ကြီးလာတဲ့အခါ handler, service, repository အဖြစ် တာဝန်ခွဲထားဖို့။ |
| **Clean / hexagonal principles** | Core policy ကို external adapters တွေနဲ့ ခွဲထားခြင်းက သီးခြား test လုပ်ဖို့ သို့မဟုတ် adapter အမျိုးမျိုးသုံးဖို့ အကျိုးရှိတဲ့အခါ။ |

### Review rules — စစ်ဆေးရန်အချက်များ

- Component တစ်ခုစီရဲ့ အလုပ်ကို စာကြောင်းတစ်ကြောင်းနဲ့ ရှင်းပြနိုင်သလား။
- Business rule တစ်ခုကို test လုပ်ဖို့ HTTP request တစ်ခု တည်ဆောက်ရမှ ဖြစ်နေသလား။ Rule ကို တိုက်ရိုက် test လုပ်နိုင်သင့်ပါတယ်။
- Diagram နဲ့တူချင်ရုံကြောင့် အဓိပ္ပာယ်ရှိတဲ့ တာဝန်မရှိသော layer တွေ ထပ်မထည့်ပါနဲ့။

## Part 2. HTTP handler ရဲ့ တာဝန်

HTTP contract နဲ့ use case ကို ချိတ်ဆက်ပေးခြင်း · 8 min

Handler က transport adapter ပါ။ HTTP request/response ကို ကိုင်တွယ်ပြီး business policy ဆိုင်ရာ ဆုံးဖြတ်ချက်တွေကို service/domain ဆီ ပို့ပေးပါတယ်။ မနေ့က design လုပ်ထားတဲ့ `POST /v1/notes` contract ကို handler က service call အဖြစ် ပြောင်းပေးရပြီး ရလာတဲ့ result ကို HTTP response အဖြစ် ပြန်ပြောင်းပေးရပါတယ်။ Service က HTTP ကို သိထားစရာ မလိုပါဘူး။

**Transport adapter**

ဥပမာ request body ထဲက JSON title ကို ဖတ်ပြီး `service.Create(ctx, actorID, title)` လို့ ခေါ်ပေးတာ၊ ပြန်လာတဲ့ `Note` ကို JSON နဲ့ 201 response ပြောင်းပေးတာမျိုးပါ။ ပြင်ပဆက်သွယ်ရေးပုံစံနဲ့ use case ရဲ့ input/output ကြား ချိတ်ဆက်ပေးတဲ့ component ကို transport adapter လို့ ခေါ်ပါတယ်။

### Handler က တကယ်ဘာတွေ လုပ်ရသလဲ

- Authentication middleware က အတည်ပြုပေးထားတဲ့ identity ကို ဖတ်ပါ။
- Request ကို လုံခြုံစွာ decode လုပ်ပြီး JSON types, body size နဲ့ required format လို transport shape ကို စစ်ပါ။
- `r.Context()` နဲ့ ပုံမှန် Go values တွေကို ပေးပြီး use case ကို ခေါ်ပါ။
- သိပြီးသား error တွေကို Day 2 က status codes နဲ့ shared problem response အဖြစ် map လုပ်ပါ။
- Result ကို response DTO အဖြစ် map လုပ်ပြီး headers သတ်မှတ်ကာ JSON encode လုပ်ပါ။

```go
type createNoteRequest struct {
    Title string `json:"title"`
}

type noteResponse struct {
    ID        string    `json:"id"`
    Title     string    `json:"title"`
    Done      bool      `json:"done"`
    CreatedAt time.Time `json:"created_at"`
}

func toResponse(n note.Note) noteResponse {
    return noteResponse{
        ID: n.ID, Title: n.Title, Done: n.Done,
        CreatedAt: n.CreatedAt.UTC(),
    }
}
```

### သတိထားရန်: Mass assignment

Request ကို `note.Note` သို့မဟုတ် database row model ထဲ တိုက်ရိုက် decode မလုပ်ပါနဲ့။ Caller က owner ID သို့မဟုတ် တခြား internal field တွေကို ထည့်ပို့လာနိုင်ပါတယ်။ Request DTO မှာ client က ပို့ခွင့်ရှိတဲ့ fields ပဲ ပါရပြီး response DTO မှာ client ဆီ ပြန်ပေးခွင့်ရှိတဲ့ fields ပဲ ပါရပါမယ်။

### တာဝန်ကို ရှင်းရှင်းလင်းလင်း ခွဲထားတဲ့ create handler

ဒီဥပမာက `notehttp` package ထဲမှာ ရှိပါတယ်။ ဖတ်ရလွယ်ဖို့ shared HTTP helpers တွေရဲ့ implementation ကို ချန်ထားပါတယ်။

```go
func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
    actorID, ok := actorFromContext(r.Context())
    if !ok {
        writeError(w, r, 401, "unauthenticated", "Log in")
        return
    }

    var req createNoteRequest
    if err := decodeJSON(w, r, &req); err != nil {
        writeError(w, r, 400, "invalid_json", "Invalid request")
        return
    }

    n, err := h.service.Create(r.Context(), actorID, req.Title)
    switch {
    case errors.Is(err, note.ErrInvalidTitle):
        writeError(w, r, 400, "invalid_title", "Invalid title")
        return
    case err != nil:
        h.log.Error("create note", "err", err)
        writeError(w, r, 500, "internal", "Something went wrong")
        return
    }
    w.Header().Set("Location", "/v1/notes/"+n.ID)
    writeJSON(w, 201, toResponse(n))
}
```

`actorFromContext` က အတည်ပြုပြီးသား identity ကို ဖတ်တာပါ။ Client က ပို့လိုက်တဲ့ user ID ကို အတည်ပြုထားခြင်းမရှိဘဲ ယူသုံးတာ မဟုတ်ပါဘူး။ `decodeJSON` က body size ကို ကန့်သတ်ပြီး invalid JSON နဲ့ နောက်ထပ်ဆက်ပါလာတဲ့ trailing JSON ကို ပယ်ချပါတယ်။ `writeJSON` က content type သတ်မှတ်ပြီး encoding failures ကို ကိုင်တွယ်ပေးပါတယ်။

**Actor / trusted identity**

User A ရဲ့ token ကို server က verify လုပ်ပြီးရင် အဲဒီ user ကို ဒီ request ရဲ့ actor အဖြစ် သတ်မှတ်နိုင်ပါတယ်။ Actor ဆိုတာ လုပ်ဆောင်ချက်ကို လုပ်နေတဲ့ user သို့မဟုတ် system ကို ဆိုလိုတာပါ။ Body ထဲမှာ `owner_id` တစ်ခု ရေးပို့ထားရုံနဲ့ အဲဒီ owner ဖြစ်ကြောင်း အတည်ပြုပြီးသား မဖြစ်ပါဘူး။



### ထပ်ဆောင်းရှင်းလင်းချက်: Decode error အမျိုးအစား

အထက်က မူရင်း example က decoding error အားလုံးကို 400 နဲ့ ပြထားပါတယ်။ Day 2 မှာ ဆွေးနွေးခဲ့သလို production helper မှာ body size ကျော်တာကို သီးသန့်ခွဲပြီး `413 Content Too Large` ပြန်နိုင်ပါတယ်။ ဒီအမှားအမျိုးအစားကို သတ်မှတ်ပြီး map လုပ်ရမယ့်နေရာကလည်း HTTP layer ပဲ ဖြစ်ပါတယ်။

ကိုးကားချက်: [6]

### Validation တစ်မျိုးစီကို ဘယ် layer က တာဝန်ယူမလဲ

| စစ်ရမယ့် မေးခွန်း | တာဝန်ယူတဲ့နေရာ |
| --- | --- |
| Body က valid JSON လား။ Title က string type လား။ | Handler — transport validation |
| Title က product ရဲ့ rules နဲ့ ကိုက်သလား။ | Service / domain — semantic validation |
| `UNIQUE` constraint ကို ချိုးဖောက်နေသလား။ | Repository / database — atomic enforcement |

**Semantic validation / UNIQUE constraint**

JSON ထဲက title က string ဖြစ်ပေမယ့် spaces တွေချည်းဆိုရင် “အသုံးပြုနိုင်တဲ့ title မဟုတ်ဘူး” လို့ စစ်တာက semantic validation ပါ။ `UNIQUE` constraint ကတော့ သတ်မှတ်ထားတဲ့ database column သို့မဟုတ် columns ပေါင်းစပ်မှုမှာ value ထပ်မနေစေတဲ့ rule ဖြစ်ပါတယ်။ Request နှစ်ခု တစ်ပြိုင်တည်းဝင်လာရင်လည်း database က အဲဒီ uniqueness rule ကို ထိန်းပေးရပါတယ်။



### Review rules — စစ်ဆေးရန်အချက်များ

- ဒီ design မှာ HTTP handler ကနေ SQL သို့မဟုတ် DB ကို တိုက်ရိုက်မခေါ်ပါနဲ့။
- Error response ရေးပြီးရင် return လုပ်ပါ။ Day 2 API contract ကို ဆက်ထိန်းထားပါ။
- Client က ပို့လိုက်တဲ့ identity ကို အတည်မပြုဘဲ resource ownership ဆုံးဖြတ်ဖို့ မသုံးပါနဲ့။

## Part 3. Service နဲ့ domain ရဲ့ တာဝန်

Use case ကို service က စီမံပြီး business meaning ကို domain က ထိန်းခြင်း · 8 min

Business rule ဆိုတာ request ဘယ်ကလာသလဲနဲ့ မဆိုင်ဘဲ **ဘယ်အရာကို လုပ်ခွင့်ရှိသလဲ** ဆိုတာ သတ်မှတ်ပေးတဲ့ rule ပါ။ ဥပမာ note title က blank မဖြစ်ရဘူး၊ shipped ဖြစ်ပြီးသား order ကို cancel မလုပ်ရဘူးဆိုတာမျိုး ဖြစ်ပါတယ်။ HTTP endpoint အစား background job ကနေ ခေါ်တဲ့အခါလည်း ဒီ rules တွေ ဆက်ရှိနေရပါမယ်။

### Domain နဲ့ application service ကို ခွဲကြည့်ခြင်း

| Core concept | ဥပမာ |
| --- | --- |
| **Domain model / rule** | Note တစ်ခုမှာ title နဲ့ owner ရှိပါတယ်။ Title ကို trim လုပ်ပြီးတဲ့အခါ character 1 ကနေ 200 အတွင်း ရှိရပါမယ်။ ဒီ code မှာ character ကို ဘယ်လိုရေတွက်ထားသလဲဆိုတာ အောက်မှာ ရှင်းပြထားပါတယ်။ |
| **Application service** | Note ဖန်တီးခြင်း: title ကို validate လုပ်၊ authenticated owner အတွက် storage ကိုရေးခိုင်း၊ result ပြန်ပေး။ |
| **Infrastructure** | ဒီဥပမာမှာ PostgreSQL က ID နဲ့ timestamp ကို ထုတ်ပေးပြီး record ကို သိမ်းပါတယ်။ |
| **Transport** | သိမ်းပြီးသား note ကို API က JSON နဲ့ status 201 အဖြစ် ပြန်ပေးပါတယ်။ |

```go
// internal/note/note.go (package note)
type Note struct {
    ID        string
    OwnerID   string
    Title     string
    Done      bool
    CreatedAt time.Time
}

var ErrInvalidTitle = errors.New("invalid note title")
var ErrNotFound = errors.New("note not found")

func NormalizeTitle(raw string) (string, error) {
    title := strings.TrimSpace(raw)
    if title == "" || utf8.RuneCountInString(title) > 200 {
        return "", ErrInvalidTitle
    }
    return title, nil
}
```

ဒီ design မှာ core model အတွက် JSON tags သို့မဟုတ် database tags မလိုပါဘူး။ Title rule အတွက် ဒီ code က **Unicode code points** ကို ရေတွက်ထားပါတယ်။ Product requirement က user မြင်ရတဲ့ characters ကို ရေတွက်ဖို့ သတ်မှတ်ထားတာဖြစ်စေ၊ bytes ကို ရေတွက်ဖို့ သတ်မှတ်ထားတာဖြစ်စေ အဲဒီ requirement အတိုင်း implement လုပ်ရပါမယ်။ “Character 200” လို့ပဲ ရေးထားပြီး counting rule ကို မရှင်းမလင်း မထားပါနဲ့။

### မှတ်ထားရန်

Project သေးရင် `note.go` နဲ့ `service.go` ကို package တစ်ခုထဲ ထားလို့ရပါတယ်။ `domain` package သီးသန့် ခွဲမခွဲဆိုတာ ကိုယ့်လိုအပ်ချက်နဲ့ ဆုံးဖြတ်နိုင်ပါတယ်။ မဖြစ်မနေ ခွဲရမယ့် requirement မဟုတ်ပါဘူး။

### ရှင်းလင်းတဲ့ တာဝန်ရှိတဲ့ service တစ်ခု

Repository contract ကို သုံးမယ့်နေရာမှာ define လုပ်ပါ။ ဒီဥပမာမှာ `note` package ထဲမှာ ဖြစ်ပါတယ်။

```go
// internal/note/service.go (package note)
type Repository interface {
    Insert(ctx context.Context, ownerID, title string) (Note, error)
    GetForOwner(ctx context.Context, ownerID, id string) (Note, error)
}

type Service struct {
    repo Repository
}

func NewService(repo Repository) *Service {
    return &Service{repo: repo}
}

func (s *Service) Create(ctx context.Context,
    actorID, rawTitle string) (Note, error) {
    title, err := NormalizeTitle(rawTitle)
    if err != nil {
        return Note{}, err
    }
    n, err := s.repo.Insert(ctx, actorID, title)
    if err != nil {
        return Note{}, fmt.Errorf("insert note: %w", err)
    }
    return n, nil
}

func (s *Service) Get(ctx context.Context,
    actorID, id string) (Note, error) {
    return s.repo.GetForOwner(ctx, actorID, id)
}
```

`actorID` ဟာ authentication လုပ်ပြီးသား caller ဆီက ယူထားတဲ့ trusted identity ဖြစ်ပါတယ်။ Production service မှာ typed actor ကို လက်ခံပြီး နောက်ထပ် permissions တွေကိုပါ တိတိကျကျ စစ်နိုင်ပါတယ်။ Repository query ကို actor ရဲ့ scope ထဲမှာပဲ ရှာဖို့ သတ်မှတ်ထားပါတယ်။ Note ကို owner မခွဲဘဲ အရင်ယူပြီးမှ access check လုပ်ဖို့ မေ့သွားတာမျိုးကို ရှောင်နိုင်ပါတယ်။

**Owner-scoped query**

“Note ID က 123 ဖြစ်တဲ့ record ကိုယူ” လို့သာမက “Note ID က 123 ဖြစ်ပြီး owner က လက်ရှိ actor ဖြစ်တဲ့ record ကိုယူ” လို့ query မှာ ကန့်သတ်ထားတာပါ။ Note ID သိနေရုံနဲ့ သူများပိုင် note ကို ရသွားတာမျိုးကို တားဆီးဖို့ ဒီ scope က ကူညီပေးပါတယ်။ Part 4 မှာ အဲဒီ query ကို SQL နဲ့ ပြထားပါတယ်။



### Review rules — စစ်ဆေးရန်အချက်များ

- Caller ဘယ်သူဖြစ်ဖြစ် ဆက်သုံးရမယ့် product rules ကို core ထဲမှာ ထားပါ။ Handler သို့မဟုတ် client ဘက်မှာပဲ မထားပါနဲ့။
- Service က Go values နဲ့ errors ကိုပဲ ပြန်ပေးပါ။ `http.ResponseWriter`, HTTP status နဲ့ JSON DTOs တွေကို service ဆီ မရောက်စေပါနဲ့။
- Service က မိမိလိုအပ်တဲ့ storage behavior ကိုပဲ depend လုပ်သင့်ပါတယ်။ Concrete SQL database implementation ကို depend မလုပ်သင့်ပါဘူး။

## Part 4. Repository ရဲ့ တာဝန်

Core က storage ကို အသုံးပြုနိုင်အောင် ချိတ်ဆက်ပေးခြင်း · 8 min

Repository က core အတွက် storage operations တွေကို လုပ်ပေးနိုင်အောင် ချိတ်ဆက်ထားတဲ့ adapter ပါ။ Day 1 မှာ interface သုံးထားရင် in-memory store ကို database implementation နဲ့ အစားထိုးနိုင်တာ လေ့လာခဲ့ပြီးပါပြီ။ ဒီနေ့မှာ interface ရဲ့ ရည်ရွယ်ချက်ကို တစ်ဆင့်ထပ်ကြည့်ပါမယ်။ Service က **မိမိလိုအပ်တဲ့ behavior** ကို ဖော်ပြတာပါ။ Database အတွင်း ဘယ်လိုအလုပ်လုပ်သလဲဆိုတာကို service က သိထားစရာမလိုပါဘူး။

### Generic CRUD interface တစ်ခုတည်းနဲ့ မပြီးပါနဲ့

```go
// WEAK: storage API tells the caller nothing about access policy.
type Store interface {
    Get(id string) (Note, error)
    Save(n Note) error
}

// BETTER for this use case: make the scope explicit.
GetForOwner(ctx context.Context, ownerID, id string) (Note, error)
```

Repository အတွင်း SQL ကိုသုံးလည်းရ၊ in-memory map ကိုသုံးလည်းရ၊ တခြား storage service ကို ခေါ်လည်းရပါတယ်။ ဘာကိုသုံးသုံး contract ကိုတော့ ထိန်းရပါမယ်။ ဒီ feature မှာ ownership ကို မစစ်ပေးတဲ့ memory implementation ဟာ test အတွက် အသုံးဝင်တဲ့ fake မဖြစ်နိုင်ပါဘူး။

**Fake repository**

Service test မှာ database အစစ်မချိတ်ဘဲ memory ထဲမှာ note သိမ်းပေးတဲ့ implementation ကို သုံးနိုင်ပါတယ်။ အဲဒါ fake repository ဥပမာတစ်ခုပါ။ Database အစစ်နဲ့ code တူစရာမလိုပေမယ့် owner scoping လို service က အားကိုးထားတဲ့ behavior ကိုတော့ မှန်မှန်လိုက်နာရပါမယ်။

### Repository က လုပ်ရမယ့်အရာများ

- Input တွေကို parameterized database operations အဖြစ် ပြောင်းပြီး ပြန်လာတဲ့ data ကို `note.Note` အဖြစ် map လုပ်ပါ။
- `QueryRowContext`, `QueryContext` နဲ့ `ExecContext` တို့မှာ request context ကို ဆက်ပေးပါ။ လိုအပ်တဲ့နေရာမှာ rows ကို close လုပ်ပြီး iteration အတွင်း error ရှိမရှိ စစ်ပါ။
- သိပြီးသား storage outcome တွေကို core နားလည်တဲ့ error အဖြစ် ပြောင်းပါ။ ဥပမာ `sql.ErrNoRows` ကို `note.ErrNotFound` အဖြစ် ပြောင်းပါ။
- Request တွေ တစ်ပြိုင်တည်းဝင်လာရင်လည်း ထိန်းထားရမယ့် guarantees အတွက် constraints, conditional updates နဲ့ transactions တွေကို သုံးပါ။

**Parameterized query / conditional update**

`WHERE id = $1` လို placeholder ရေးပြီး user input ကို သီးခြား argument အဖြစ်ပေးတာက parameterized query ပါ။ `UPDATE ... WHERE version = $1` လို လက်ရှိအခြေအနေ ကိုက်မှ ပြင်တာက conditional update ပါ။ Request data ကို SQL string ထဲ ဆက်ရေးမယ့်အစား query နဲ့ value ကို ခွဲထားပြီး ပြင်ခွင့်ရမယ့် condition ကိုလည်း ရှင်းရှင်းလင်းလင်း သတ်မှတ်ထားတာပါ။



### သတိထားရန်: Business rule နဲ့ storage enforcement ကို ခွဲနားလည်ပါ

“Note ကို owner ပဲ access လုပ်ခွင့်ရှိမယ်” ဆိုတဲ့ policy ကို service က ဆုံးဖြတ်ပါတယ်။ Repository က အဲဒီ scope ကို SQL query ထဲမှာ ထိန်းပေးပါတယ်။ Database ကလည်း foreign keys, uniqueness နဲ့ တခြား invariants တွေကို atomically ထိန်းပေးနိုင်ပါတယ်။ Layer ခွဲထားတယ်ဆိုတာ security နဲ့ correctness အားလုံးကို layer တစ်ခုတည်းကပဲ တာဝန်ယူရမယ်လို့ မဆိုလိုပါဘူး။

**Foreign key**

ဥပမာ `notes.owner_id` က `users.id` ကို reference လုပ်ထားရင် မရှိတဲ့ user ကို owner အဖြစ် ချိတ်မိတာကို database က ပယ်ချနိုင်ပါတယ်။ Table တစ်ခုက reference လုပ်ထားတဲ့ record တကယ်ရှိရမယ်ဆိုတဲ့ ဆက်စပ်မှုကို foreign key က ထိန်းပေးတာပါ။

### PostgreSQL adapter ဥပမာ

ဒီ code က `internal/postgres` ထဲမှာ ရှိပါတယ်။ Database နဲ့ `notes` table ကို configure လုပ်ထားပြီးသားလို့ ယူဆထားပါတယ်။

```go
type NoteRepo struct {
    db *sql.DB
}

func NewNoteRepo(db *sql.DB) *NoteRepo {
    return &NoteRepo{db: db}
}

func (r *NoteRepo) GetForOwner(ctx context.Context,
    ownerID, id string) (note.Note, error) {
    var n note.Note
    err := r.db.QueryRowContext(ctx, `
        SELECT id, owner_id, title, done, created_at
        FROM notes WHERE id = $1 AND owner_id = $2`,
        id, ownerID,
    ).Scan(&n.ID, &n.OwnerID, &n.Title, &n.Done, &n.CreatedAt)
    if errors.Is(err, sql.ErrNoRows) {
        return note.Note{}, note.ErrNotFound
    }
    if err != nil {
        return note.Note{}, fmt.Errorf("query note: %w", err)
    }
    return n, nil
}

var _ note.Repository = (*NoteRepo)(nil) // once Insert exists
```

နောက်ဆုံးက assertion ဟာ `*NoteRepo` က core ရဲ့ `Repository` interface ကို satisfy လုပ်သလားဆိုတာ compile time မှာ စစ်ပေးပါတယ်။ Interface ထဲက `Insert` method လည်း implement လုပ်ထားဖို့ လိုပါတယ်။ ဒီနေရာမှာတော့ `Insert` code ကို မပြထားပါဘူး။ Database ထုတ်ပေးတဲ့ ID နဲ့ timestamp ကို ရဖို့ `INSERT ... RETURNING` သုံးနိုင်ပါတယ်။ ဒီ package မှာ `net/http` ကို import လုပ်စရာ မလိုပါဘူး။

### Storage က ဘယ်လို error ကို ပြန်ပေးသင့်သလဲ

| Storage result | Core နဲ့ handler ဘက်က အဓိပ္ပာယ် |
| --- | --- |
| `sql.ErrNoRows` | `note.ErrNotFound` အဖြစ်ပြောင်းပြီး handler က HTTP 404 ပြန်ပေးပါတယ်။ Owner မကိုက်တဲ့အခြေအနေလည်း ဒီထဲပါပါတယ်။ |
| သိပြီးသား unique-constraint violation | Feature နဲ့ဆိုင်တဲ့ conflict error အဖြစ်ပြောင်းပြီး သင့်တော်တဲ့အခြေအနေမှာ 409 ပြန်ပေးပါတယ်။ |
| မသိထားတဲ့ database failure | Error ကို wrap လုပ်ပြီး ပြန်ပေးပါတယ်။ HTTP boundary က generic 500 ပြန်ပေးကာ unexpected error ကို တစ်နေရာမှာပဲ log လုပ်ပါတယ်။ |

### Review rules — စစ်ဆေးရန်အချက်များ

- User input ကို SQL string ထဲ တိုက်ရိုက် ဆက်မရေးပါနဲ့။
- Database ရဲ့ internal details ကို HTTP response ထဲ မပါစေပါနဲ့။
- Query တစ်ခုချင်းစီမှာ owner scope, context နဲ့ error conversion မှန်သလား စစ်ပါ။

## Part 5. Project ကြီးလာတဲ့အခါ ထိန်းရလွယ်တဲ့ structure

8 မိနစ် — Go မှာ မဖြစ်မနေလိုက်နာရမယ့် folder architecture တစ်မျိုးတည်း မရှိပါ။ Package နာမည်က သူ့တာဝန်ကို ဖော်ပြနိုင်ဖို့ ပိုအရေးကြီးပါတယ်။

### Feature package တစ်ခုနဲ့ ရိုးရိုးစပါ

```text
notes-api/
  go.mod
  cmd/api/main.go         # startup and wiring
  internal/note/
    note.go               # model + rules
    service.go            # use cases + storage interface
    store.go              # small in-memory implementation
    handler.go            # HTTP adapter (for now)
    service_test.go
    handler_test.go
```

Service သေးသေးလေးဆိုရင် package တစ်ခုတည်းနဲ့ လုံလောက်ပါတယ်။ Folder တစ်ခုထဲက Go files တွေက package scope တူတူကို သုံးကြတာပါ။ File နာမည်ကို `service.go` နဲ့ `handler.go` လို့ ခွဲပေးရုံနဲ့ boundary ကို အလိုအလျောက် enforce လုပ်ပေးသွားတာ မဟုတ်ပါဘူး။ Design အစစ်ကို သိချင်ရင် imports နဲ့ function signatures တွေကို ဖတ်ပါ။

### လိုအပ်လာမှ adapters တွေကို ခွဲထုတ်ပါ

```text
notes-api/
  go.mod
  cmd/api/main.go
  internal/
    note/                 # core: Note, rules, Service, Repository
      note.go
      service.go
      service_test.go
    notehttp/             # HTTP handler, DTOs, error mapping
      handler.go
      dto.go
      handler_test.go
    postgres/             # database adapter
      notes.go
      notes_test.go
    memory/               # optional in-memory adapter
      notes.go
  migrations/             # schema changes
  api/openapi.yaml        # Day 2 contract
```

### Go convention

Server project တစ်ခုမှာ application packages တွေကို `internal/` အောက်၊ executable entry points တွေကို `cmd/` အောက်မှာ ထားလေ့ရှိပါတယ်။ ဒါတွေက အသုံးများတဲ့ conventions တွေပါ။ မဖြစ်မနေလိုက်နာရမယ့် Clean Architecture template မဟုတ်ပါ။ သို့သော် `internal` အတွက်တော့ Go က သီးသန့် import restriction ကို enforce လုပ်ပေးပါတယ်။

ကိုးကားချက်: [1]

**Migrations**

Database schema ပြောင်းလဲမှုတွေကို အစဉ်လိုက် မှတ်တမ်းတင်ပြီး apply လုပ်ဖို့ files တွေပါ။ ဥပမာ `notes` table မှာ `done` column ထပ်ထည့်တာကို migration တစ်ခုအဖြစ် ရေးထားနိုင်ပါတယ်။ App version ပြောင်းတိုင်း schema ကို လက်နဲ့ပြင်နေရမယ့်အစား ဘယ်ပြောင်းလဲမှုတွေ လုပ်ပြီးပြီလဲ ခြေရာခံနိုင်စေပါတယ်။

### Dependency injection

Dependencies တွေကို startup မှာ တစ်ခါတည်း ဆက်သွယ်တည်ဆောက်ပါ။ Service က သူသုံးမယ့် database ကို method အတွင်းမှာ ကိုယ်တိုင်ဖွင့်မနေသင့်ပါ။

**Dependency injection**

Component တစ်ခုလိုအပ်တဲ့ dependency ကို အပြင်ကနေ ထည့်ပေးတာပါ။ ဒီဥပမာမှာ `NewService(repo)` က service ထဲကို repository ထည့်ပေးပါတယ်။ Mobile app မှာ ViewModel constructor ကနေ repository လက်ခံသလိုပါပဲ။ Test ရေးတဲ့အခါ real DB အစား fake repository ထည့်ပေးရလည်း လွယ်ပါတယ်။

### Runtime calls နဲ့ source-code imports ကို ခွဲကြည့်ပါ

| Runtime အစဉ် | Component | လုပ်ဆောင်ချက် |
| --- | --- | --- |
| 1 | HTTP adapter | Core service ကို ခေါ်ပါတယ်။ |
| 2 | Core service | Repository interface ကနေ storage operation ကို ခေါ်ပါတယ်။ |
| 3 | Storage adapter | တကယ့် storage operation ကို လုပ်ပေးပါတယ်။ |

Runtime မှာ အထက်ပါအတိုင်း call တွေ ဆက်သွားပါတယ်။ **Imports ရဲ့ direction ကတော့ အဲဒီ call order နဲ့ မတူပါဘူး။** Adapter နှစ်ခုလုံးက core package ကို import လုပ်ပါတယ်။ Core က adapter နှစ်ခုထဲက တစ်ခုကိုမှ import မလုပ်ပါ။ `Repository` interface ကို core က သတ်မှတ်ထားပြီး `NoteRepo` ရဲ့ methods တွေက interface နဲ့ကိုက်ညီတဲ့အတွက် Go က အလိုအလျောက် ချိတ်ဆက်အသုံးပြုနိုင်ပါတယ်။ Composition root ကတော့ သုံးခုလုံးကို import လုပ်ပါတယ်။

**Composition root**

Application အစိတ်အပိုင်းတွေကို ဖန်တီးပြီး အချင်းချင်း ဆက်ပေးတဲ့ startup နေရာပါ။ ဒီ project မှာ `cmd/api/main.go` က DB → repository → service → handler ဆိုပြီး dependencies တွေကို ဆက်ပေးပါတယ်။ Business rule ကို ဆုံးဖြတ်တဲ့နေရာမဟုတ်ဘဲ ဘယ် implementation ကို ဘယ်နေရာမှာသုံးမလဲ သတ်မှတ်တဲ့နေရာပါ။

```go
// cmd/api/main.go (startup extract)
// db is an opened, configured *sql.DB, shared for the process.
repo := postgres.NewNoteRepo(db)
svc := note.NewService(repo)
h := notehttp.NewHandler(svc, logger)

mux := http.NewServeMux()
mux.HandleFunc("POST /v1/notes", h.Create)
mux.HandleFunc("GET /v1/notes/{id}", h.Get)

// Wrap routes with verified authentication middleware.
server := &http.Server{
    Addr:              ":8080",
    Handler:           authenticate(mux),
    ReadHeaderTimeout: 5 * time.Second,
}
```

Configuration၊ DB connection setup၊ logging၊ shutdown နဲ့ HTTP server timeouts တွေကို startup က တာဝန်ယူပါတယ်။ `Create` နဲ့ `Get` က exported route methods တွေပါ။ အဓိက wiring ကိုပြဖို့ authentication implementation နဲ့ server lifecycle code ကို ဒီ excerpt မှာ ချန်ထားပါတယ်။

**Connection pool**

Go ရဲ့ `*sql.DB` က connection တစ်ချောင်းတည်းကိုပဲ ကိုယ်စားပြုတာ မဟုတ်ဘဲ database connections တွေကို စီမံပေးတဲ့ pool handle ပါ။ Process အတွက် ဖွင့်ပြီးသား handle ကို dependencies တွေဆီ မျှဝေပေးနိုင်ပါတယ်။ Request တိုင်းမှာ pool အသစ် ဖွင့်နေတာမျိုးကို ရှောင်ဖို့ပါ။

ကိုးကားချက်: [7]

### မသင့်တော်တဲ့ပုံစံ — use case ထဲမှာ dependency ကို တိတ်တဆိတ်ဖန်တီးခြင်း

```go
func (s *Service) Create(ctx context.Context, title string) {
    db := openDatabase() // BAD: hidden config, pool per call
    // ...
}
```

### Review rules — စစ်ဆေးရန်အချက်များ

- Dependencies တွေကို constructor arguments အဖြစ် ရှင်းရှင်းလင်းလင်း ထည့်ပေးထားသလား။ Hidden globals နဲ့ ယူသုံးနေတာ မရှိဘူးလား။
- Import cycle မရှိဘူးလား။ Core က HTTP adapter သို့မဟုတ် SQL adapter ကို မမှီခိုဘူးလား။
- Concrete types နဲ့ ရိုးရိုးစပါ။ Consumer က တကယ်လိုအပ်တဲ့အခါမှ interface သေးသေးတစ်ခု ထည့်ပါ။

## Part 6. Request တစ်ခုရဲ့ လမ်းကြောင်းကို လိုက်ကြည့်ပါ

7 မိနစ် — Folder နာမည်နဲ့ naming convention တွေ မစစ်ခင် တကယ့် call တစ်ခု ဘယ်လိုအလုပ်လုပ်သလဲ အရင်လိုက်ကြည့်ပါ။

### `POST /v1/notes` အောင်မြင်တဲ့အခါ

1. **Router + authentication:** Method နဲ့ path ကို match လုပ်ပါတယ်။ Credentials ကို verify လုပ်ပြီး actor ID သတ်မှတ်ပါတယ်။
2. **HTTP handler:** `{"title":" Buy milk "}` ကို decode လုပ်ပြီး `r.Context()` ကို ယူပါတယ်။
3. **Service / domain:** Title ကို normalize လုပ်လို့ `"Buy milk"` ရပါတယ်။ Blank ဖြစ်နေရင် သို့မဟုတ် ရှည်လွန်းရင် reject လုပ်ပါတယ်။
4. **Repository / database:** ယုံကြည်စိတ်ချရတဲ့ owner ID နဲ့ record ကို insert လုပ်ပါတယ်။ Generate လုပ်ထားတဲ့ ID နဲ့ time ကို ပြန်ပေးပါတယ်။
5. **HTTP handler:** `Note` ကို response DTO ပြောင်းပြီး `201` နဲ့ `Location` header ပြန်ပေးပါတယ်။

### Response ဥပမာ

```http
HTTP/1.1 201 Created
Location: /v1/notes/n_91
Content-Type: application/json

{"id":"n_91","title":"Buy milk","done":false,
 "created_at":"2026-12-05T08:00:00Z"}
```

DB adapter ပြောင်းလိုက်တာနဲ့ public JSON response ကို လိုက်ပြောင်းဖို့ မလိုပါ။ Service က HTTP `201` ကို ထုတ်ပေးတာ မဟုတ်ပါဘူး။ ဒီ transport အတွက် result ကို ဘယ်လို serialize လုပ်မလဲဆိုတာ handler က တာဝန်ယူပါတယ်။

### Mobile developer အမြင်နဲ့ ကြည့်မယ်ဆိုရင်

Service က ရိုးရိုး Go inputs ကို လက်ခံပြီး ရိုးရိုး Go results ပြန်ပေးလို့ CLI သို့မဟုတ် background job ကလည်း ပြန်သုံးနိုင်ပါတယ်။ Caller တစ်မျိုးချင်းစီက output format ကို သူ့လိုအပ်ချက်နဲ့အညီ ရွေးနိုင်ပါတယ်။

### Failure ဖြစ်တဲ့လမ်းကြောင်းကိုလည်း လိုက်ကြည့်ပါ

အသုံးဝင်တဲ့ architecture မှာ error flow၊ cancellation နဲ့ identity ကို ဘယ်နေရာက ယုံကြည်နိုင်သလဲဆိုတဲ့ boundary တွေ ရှင်းနေရပါမယ်။

### Failure ကို HTTP response အဖြစ် ဘယ်နေရာမှာ ပြောင်းသလဲ

| Failure | တွေ့ရှိတဲ့နေရာ | Client ရတဲ့ result |
| --- | --- | --- |
| Malformed JSON | Handler | `400 / invalid_json` |
| Blank title | Domain / service | `400 / invalid_title` |
| Credentials မပါခြင်း | Authentication middleware / handler | `401 / unauthenticated` |
| တခြား user ပိုင်တဲ့ note | Owner နဲ့ scope ကန့်သတ်ထားတဲ့ repository query | `404 / note_not_found` |
| Database outage | Repository က error ပြန်ပေးပြီး handler က log လုပ်ပါတယ်။ | `500 / internal` |

### Request context ကို အောက် layer တွေဆီ ဆက်ပေးပါ

```go
// GOOD: same cancellation and deadline through the chain.
ctx := r.Context()
n, err := h.service.Get(ctx, actorID, id)
// service -> repo.GetForOwner(ctx, actorID, id)
// repo    -> db.QueryRowContext(ctx, query, id, actorID)

// BAD: discards the incoming cancellation signal.
n, err := h.service.Get(context.Background(), actorID, id)
```

ဒီ code block က good နဲ့ bad ရွေးချယ်မှုနှစ်ခုကို ယှဉ်ပြထားတာပါ။ နှစ်ခုလုံးကို function တစ်ခုထဲ ဆက်ရေးဖို့ မဟုတ်ပါ။ Client disconnect ဖြစ်သွားတာ သို့မဟုတ် deadline ကျော်သွားတာနဲ့ context က cancelled ဖြစ်နိုင်ပါတယ်။ အဲဒီအခါ database call ကလည်း လိုက်ရပ်နိုင်ဖို့ context ကို ဆက်ပေးရပါတယ်။ Request တစ်ခုအတွက် context သို့မဟုတ် actor data ကို process တစ်လျှောက်အသုံးပြုနေတဲ့ handler / service struct ထဲ မသိမ်းပါနဲ့။ Call တစ်ကြိမ်စီမှာ argument အဖြစ် ပေးပါ။

**Context cancellation / deadline**

**Cancellation** က “ဒီအလုပ်ကို ဆက်မလုပ်ဖို့ အကြောင်းရှိပြီ” ဆိုတဲ့ signal ပါ။ **Deadline** က အလုပ်ပြီးဖို့ နောက်ဆုံးအချိန်ကို သတ်မှတ်တာပါ။ ဥပမာ mobile client က request ကိုရပ်လိုက်ရင် HTTP handler ကရတဲ့ context ကို DB query အထိ ဆက်ပေးထားမှ အောက်မှာ ဆက်လုပ်နေတဲ့အလုပ်လည်း ရပ်နိုင်ပါတယ်။ Context က operation ကို အလိုအလျောက် အတင်းဖြတ်တာမဟုတ်ဘဲ ခေါ်ထားတဲ့ code သို့မဟုတ် driver က signal ကို လေးစားပြီး ရပ်ပေးဖို့ လိုပါတယ်။

ကိုးကားချက်: [4]



### သတိထားရန် — error တစ်ခုကို layer တိုင်းမှာ log မလုပ်ပါနဲ့

Repository က unexpected error ကို wrap လုပ်ပြီး ပြန်ပေးနိုင်ပါတယ်။ Service က လိုအပ်ရင် ဘယ်အလုပ်လုပ်ရင်း fail ဖြစ်သလဲဆိုတဲ့ အသေးစိတ်ကို ထပ်ဖြည့်နိုင်ပါတယ်။ နောက်ဆုံး boundary မှာ တစ်ခါပဲ log လုပ်ပြီး stable public error ပြန်ပေးပါ။ Error တစ်ခုတည်းကို layer သုံးခုလုံးမှာ ထပ်တူ log လုပ်နေတာနဲ့ raw SQL သို့မဟုတ် sensitive data ပေါက်ကြားတာကို ရှောင်ပါ။



### Review rules — စစ်ဆေးရန်အချက်များ

- အောင်မြင်တဲ့ request တစ်ခုနဲ့ fail ဖြစ်တဲ့ request တစ်ခုကို layer အားလုံးဖြတ်ပြီး လိုက်ကြည့်ပါ။
- Context ကို အောက်ဆီ ဆက်ပေးပါ။ Error cause ကို `%w` နဲ့ ထိန်းထားပြီး boundary မှာ `errors.Is` နဲ့ စစ်ပါ။
- Use case က client ပို့တဲ့ မယုံကြည်ရသေးတဲ့ body ကိုကြည့်ပြီး user identity မဆုံးဖြတ်ရပါ။

## Part 7. Transactions နဲ့ invariants

7 မိနစ် — ဘယ် changes တွေ အတူတူဖြစ်ရမလဲဆိုတာ service က ဆုံးဖြတ်ပါတယ်။ အဲဒီ changes တွေ atomic ဖြစ်အောင် storage adapter က လုပ်ပေးပါတယ်။

User က order တင်လိုက်တဲ့အခါ stock ကို reserve လုပ်ပြီး order ကို insert လုပ်ရမယ်ဆိုပါစို့။ ပထမအဆင့် အောင်မြင်ပြီး ဒုတိယအဆင့် fail ဖြစ်ရင် order မရှိဘဲ stock လျော့သွားပါလိမ့်မယ်။ နောက်တစ်မျိုးက requests နှစ်ခုလုံးက နောက်ဆုံးကျန်တဲ့ stock တစ်ခုကို တစ်ပြိုင်တည်းဖတ်ပြီးမှ write လုပ်ရင် နှစ်ယောက်လုံး ဝယ်လို့ရသွားနိုင်ပါတယ်။

**Invariant / transaction / atomicity**

**Invariant** က ဘယ် request တွေ ဝင်လာလာ အမြဲမှန်နေရမယ့် rule ပါ။ ဥပမာ stock က zero အောက်မကျရဘူးဆိုတာမျိုးပါ။ **Transaction** က DB operations တွေကို unit တစ်ခုအဖြစ် စုလုပ်ပေးပြီး **atomicity** က changes အားလုံး အတူသိမ်းမယ်၊ သို့မဟုတ် တစ်ခုမှမသိမ်းဘူးဆိုတဲ့ guarantee ပါ။ ဒီဥပမာမှာ stock reserve လုပ်ခြင်းနဲ့ order insert လုပ်ခြင်းကို အတူတူ အောင်မြင်စေချင်တာဖြစ်ပါတယ်။

ကိုးကားချက်: [3]

### မသင့်တော်တဲ့ပုံစံ — storage operation နှစ်ခုကို သီးခြားလုပ်ခြင်း

```go
// BAD: neither call knows about the other's success.
if err := s.stock.Decrease(ctx, sku, qty); err != nil {
    return err
}
return s.orders.Insert(ctx, order) // if this fails, stock is lost
```

### ပိုကောင်းတဲ့ပုံစံ — atomic operation တစ်ခုအဖြစ် storage ကို တောင်းဆိုခြင်း

```go
// Core contract: one atomic use-case-specific operation.
type OrderRepository interface {
    ReserveAndCreate(ctx context.Context, order Order) error
}

// Service validates quantity, actor, order state, etc.
// Storage performs reserve + insert in one transaction.
return s.orders.ReserveAndCreate(ctx, order)
```

Repository operation တစ်ခုတည်းနဲ့ လုပ်နိုင်ရင် transaction ရဲ့ implementation ကို adapter ထဲမှာ ထားပါ။ Use case တစ်ခုက repository အများအပြားကို တကယ်အသုံးပြုဖို့လိုလာရင် transaction abstraction သို့မဟုတ် transaction တစ်ခုတည်းနဲ့ ချိတ်ထားတဲ့ repositories တွေပေးနိုင်တဲ့ **unit of work** ကို သတ်မှတ်ပါ။ `*sql.Tx` ကို HTTP handlers ထဲ ပို့ပေးတာ သို့မဟုတ် storage mechanics ကို စီမံဖို့သက်သက် service ထဲမှာ SQL ကို import လုပ်တာမျိုးကို ရှောင်ပါ။

**Unit of work / transaction-bound repository**

**Unit of work** က use case တစ်ခုအတွက် repository operations အများအပြားကို transaction တစ်ခုတည်းအောက်မှာ စုလုပ်နိုင်အောင် စီမံပေးတဲ့ abstraction ပါ။ ဥပမာ order repository နဲ့ stock repository နှစ်ခုလုံးကို transaction တစ်ခုတည်းသုံးစေတာပါ။ **Transaction-bound** repository ဆိုတာ သူ့ queries တွေက အဲဒီ transaction handle ကိုပဲ သုံးနေတဲ့ repository ကိုဆိုလိုပါတယ်။

ကိုးကားချက်: [3]



### သတိထားရန် — check လုပ်ပြီးမှ insert လုပ်ခြင်း

Service မှာ ကြိုစစ်ထားရုံနဲ့ uniqueness သို့မဟုတ် stock ရှိမှုကို အာမခံလို့မရပါ။ Check နဲ့ write ကြားမှာ တခြား request က data ပြောင်းသွားနိုင်ပါတယ်။ Invariant ကို DB constraint၊ conditional update၊ သင့်တော်တဲ့ locking သို့မဟုတ် isolation နဲ့ enforce လုပ်ပါ။

**Conditional update / isolation**

**Conditional update** က condition မှန်နေသေးမှ DB ကို update လုပ်ခိုင်းတာပါ။ ဥပမာ `WHERE stock >= requested_qty` ပါတဲ့ stock လျှော့ခြင်းကို query တစ်ခုတည်းနဲ့ လုပ်နိုင်ပါတယ်။ **Isolation** က transactions တွေ တစ်ပြိုင်တည်း run နေချိန်မှာ အချင်းချင်းရဲ့ changes တွေကို ဘယ်လိုမြင်ရ၊ ဘယ်လိုသက်ရောက်ရမလဲဆိုတဲ့ guarantee ပါ။ Transaction သုံးထားရုံနဲ့ race condition အားလုံး အလိုအလျောက်ပျောက်သွားတာ မဟုတ်လို့ query နဲ့ isolation ကိုပါ စဉ်းစားရပါတယ်။

### Atomic writes ကို လက်တွေ့ရေးကြည့်ခြင်း

အောက်က example က `database/sql` နဲ့ PostgreSQL syntax ကို သုံးထားပါတယ်။ Database အသေးစိတ်ကို Day 4 မှာ ဆက်လေ့လာပါမယ်။

```go
// In the order repository; order quantity was validated > 0.
tx, err := r.db.BeginTx(ctx, nil)
if err != nil { return fmt.Errorf("begin order: %w", err) }
defer tx.Rollback() // no-op after successful commit

res, err := tx.ExecContext(ctx, `UPDATE products
    SET stock = stock - $1 WHERE sku = $2 AND stock >= $1`,
    order.Qty, order.SKU)
if err != nil { return fmt.Errorf("reserve stock: %w", err) }
count, err := res.RowsAffected()
if err != nil { return fmt.Errorf("count stock rows: %w", err) }
if count != 1 { return orderdomain.ErrOutOfStock }

_, err = tx.ExecContext(ctx, `INSERT INTO orders
    (id, sku, qty) VALUES ($1, $2, $3)`,
    order.ID, order.SKU, order.Qty)
if err != nil { return fmt.Errorf("insert order: %w", err) }
if err := tx.Commit(); err != nil {
    return fmt.Errorf("commit order: %w", err)
}
return nil
```

ဒီဥပမာမှာ SKU က unique ဖြစ်ပြီး order IDs နဲ့ constraints တွေကို schema မှာ သတ်မှတ်ပြီးသားလို့ ယူဆထားပါတယ်။ Transaction ထဲပါရမယ့် query တိုင်းမှာ `tx` ကိုသုံးပါ။ `r.db` ကို သွားမသုံးပါနဲ့။ Commit fail ဖြစ်တာကို success လို့ မသတ်မှတ်ရပါ။ အပြင် service ကိုခေါ်ပြီး payment လုပ်တာ၊ notification ပို့တာတို့ကိုတော့ ဒီ DB transaction က rollback ပြန်လုပ်ပေးလို့ မရပါ။

**Commit / rollback**

**Commit** က transaction ရဲ့ changes တွေကို အတည်ပြုသိမ်းဆည်းတာပါ။ **Rollback** က မပြီးဆုံးသေးတဲ့ transaction ရဲ့ changes တွေကို ပြန်ပယ်တာပါ။ အထက်က `defer tx.Rollback()` က error နဲ့ အစောထွက်သွားရင် cleanup လုပ်ပေးပြီး commit အောင်မြင်ပြီးသားကိုတော့ ပြန်မဖျက်ပါ။

ကိုးကားချက်: [3]



### Day 2 နဲ့ ချိတ်ကြည့်ပါ — retries

Write ကို retry လုပ်တဲ့အခါ caller နဲ့ key အလိုက် scope ခွဲထားတဲ့ **atomic claim** နဲ့ stored result ကိုသုံးပြီး idempotency ကို ကာကွယ်ပါ။ Charge လုပ်ပြီးမှ unique index ထဲ record သိမ်းတာက တစ်ပြိုင်တည်း charge နှစ်ခါဖြစ်ခြင်းကို မတားနိုင်ပါ။ External payment အတွက် provider ဘက်က idempotency နဲ့ failure ဖြစ်ပြီးနောက် recovery ကိုပါ စီစဉ်ရပါတယ်။ Queues / outbox patterns ကို နောက်ပိုင်းမှာ ဆက်လေ့လာပါမယ်။

**Atomic claim / outbox**

**Atomic claim** က key တစ်ခုအတွက် အလုပ်လုပ်ခွင့်ကို request တစ်ခုပဲ ရအောင် DB မှာ စစ်ပြီး မှတ်ယူတာပါ။ **Outbox** က DB change နဲ့အတူ နောက်မှပို့ရမယ့် event ကို transaction တစ်ခုတည်းထဲမှာ သိမ်းထားပြီး worker က ဆက်ပို့တဲ့ pattern ပါ။ DB commit နဲ့ external message ပို့ခြင်းကြား failure ကို ကိုင်တွယ်ဖို့ အသုံးဝင်ပြီး consumer ဘက်က duplicate handling လည်း လိုနိုင်ပါတယ်။



### Review rules — စစ်ဆေးရန်အချက်များ

- Atomic changes တွေအတွက် transaction boundary တစ်ခုကို ရှင်းရှင်းလင်းလင်း သတ်မှတ်ပါ။ Commit error ကို စစ်ပါ။
- ခိုင်လုံတဲ့အကြောင်းပြချက်မရှိဘဲ အချိန်ကြာတဲ့ DB transaction ထဲမှာ network side effects မလုပ်ပါနဲ့။
- Requests နှစ်ခု တစ်ပြိုင်တည်းဝင်လာရင် business rule ချိုးဖောက်နိုင်သလားဆိုတဲ့ race ကိုစစ်ပါ။

## Part 8. တာဝန်တစ်မျိုးချင်းစီကို test လုပ်ပါ

7 မိနစ် — မှန်ကန်တဲ့ behavior ကို သက်သေပြရ ပိုလွယ်စေမှ architecture က အသုံးဝင်ပါတယ်။

### တစ်ခုနဲ့တစ်ခု ဖြည့်ပေးတဲ့ tests သုံးမျိုး

| Test | ဘာကို သက်သေပြသလဲ | မလိုအပ်တဲ့အရာ |
| --- | --- | --- |
| Service unit test | Title rules၊ ownership arguments၊ use case decisions၊ error propagation | HTTP server သို့မဟုတ် real DB |
| Handler test — `httptest` | Status၊ DTO၊ error shape၊ body limit၊ authenticated identity | Port ဖွင့်ပြီး request စောင့်နေတဲ့ live server |
| Repository integration test | Real SQL၊ ownership filtering၊ constraints၊ transaction behavior | Mobile app |

**Repository integration test**

Repository ကို fake နဲ့အစားမထိုးဘဲ real database နဲ့ ချိတ်ပြီး စမ်းသပ်တာပါ။ ဥပမာ user A က user B ရဲ့ note ID ကိုတောင်းတဲ့အခါ တကယ့် SQL query က data မပြန်ပေးဘူးဆိုတာ စစ်နိုင်ပါတယ်။ Service unit test က business decision ကိုစစ်ပြီး integration test က storage နဲ့ချိတ်ထားတဲ့ behavior ကို သက်သေပြပေးပါတယ်။

### Service test — invalid title ကို မသိမ်းခင် reject လုပ်သလား

```go
// package note; tiny fake implements the Repository contract.
type fakeRepo struct { inserts int }
func (f *fakeRepo) Insert(ctx context.Context,
    ownerID, title string) (Note, error) {
    f.inserts++
    return Note{ID: "n_1", OwnerID: ownerID, Title: title}, nil
}
func (f *fakeRepo) GetForOwner(ctx context.Context,
    ownerID, id string) (Note, error) {
    return Note{}, ErrNotFound
}
func TestCreateRejectsBlankTitle(t *testing.T) {
    repo := &fakeRepo{}
    svc := NewService(repo)
    _, err := svc.Create(context.Background(), "u_1", "  ")
    if !errors.Is(err, ErrInvalidTitle) || repo.inserts != 0 {
        t.Fatalf("err=%v inserts=%d", err, repo.inserts)
    }
}
```

ဒီ test က server မဖွင့်ဘဲ policy ကို သက်သေပြပေးပါတယ်။ Valid title အတွက်လည်း test ရေးပါ။ Repository ဆီ ပို့လိုက်တဲ့ owner မှန်သလားဆိုတာပါ စစ်ပါ။ Fake က PostgreSQL query သို့မဟုတ် constraint အစစ် အလုပ်လုပ်သလားဆိုတာကို သက်သေမပြနိုင်ပါ။ အဲဒီအတွက် real DB integration tests သုံးပါ။

### AI ရေးပေးတဲ့ architecture ကို review လုပ်ခြင်း

Folder tree သပ်ရပ်တာကို မကြည့်ခင် behavior ကို အရင်ဖတ်ပါ။

### Handler tests — client မြင်ရတဲ့ behavior ကိုစစ်ပါ

```go
// Illustrative: newTestHandler installs verified test identity
// and a real service backed by a test repository.
h := newTestHandler(t, "u_1")
req := httptest.NewRequest("POST", "/v1/notes",
    strings.NewReader(`{"title":"  "}`))
w := httptest.NewRecorder()
h.ServeHTTP(w, req)
if w.Code != http.StatusBadRequest {
    t.Fatalf("want 400, got %d", w.Code)
}
```

Stable error code၊ content type၊ `201` response နဲ့ `Location` တို့ကိုလည်း assert လုပ်ပါ။ တခြား user က note ကို ဖတ်မရဘူးဆိုတာပါ စစ်ပါ။ Test setup က ဘာလုပ်ပေးထားသလဲ ရှင်းရှင်းလင်းလင်း ရှိပါစေ။ Testing လွယ်ဖို့ production router မှာ authentication ကို bypass လုပ်မထားပါနဲ့။

**httptest / ResponseRecorder**

`httptest.NewRequest` က test ထဲမှာ server-side request တစ်ခု ဖန်တီးပေးပါတယ်။ `httptest.NewRecorder` က handler ရေးလိုက်တဲ့ status၊ headers နဲ့ body ကို ဖမ်းသိမ်းပေးပါတယ်။ ဒီလိုနဲ့ network port တကယ်မဖွင့်ဘဲ handler ရဲ့ response ကို စစ်နိုင်ပါတယ်။

ကိုးကားချက်: [5]

### Tools နဲ့ စစ်နိုင်တာတွေကို အရင်စစ်ပါ

```bash
gofmt -l .
go vet ./...
staticcheck ./...
go test ./...
go test -race ./...
```

### အသုံးဝင်တဲ့ AI prompt

> တွဲပေးထားတဲ့ OpenAPI contract ကို မပြောင်းဘဲ အသုံးပြုပါ။ HTTP DTOs နဲ့ error mapping ကို `notehttp` ထဲ၊ business rules ကို `note` ထဲ၊ persistence ကို `postgres` သို့မဟုတ် `memory` ထဲမှာ ထားပါ။ Consumer က သတ်မှတ်ထားတဲ့ repository interface သေးသေးတစ်ခု ဖန်တီးပြီး `cmd/api` မှာ dependencies တွေကို ချိတ်ဆက်ပါ။ Service၊ handler နဲ့ storage tests ထည့်ပါ။ Code မရေးခင် dependency direction ကို ပြပါ။ အကြောင်းပြချက်မရှိဘဲ framework အပိုတွေ မထည့်ပါနဲ့။



### Review rules — စစ်ဆေးရန်အချက်များ

- Business rules၊ API contracts နဲ့ persistence invariants တွေအတွက် tests ရှိဖို့ တောင်းဆိုပါ။
- Fake storage သုံးထားတဲ့ test က real SQL behavior သို့မဟုတ် atomicity မှန်ကြောင်း သက်သေမဟုတ်ပါ။
- Folder နာမည်တွေတင်မကဘဲ imports နဲ့ call chains တွေကို review လုပ်ပါ။

## Architecture review checklist

ဒီ checklist ကို ထုတ်ထားပြီး ကိုယ်ရေးတဲ့ code နဲ့ AI ရေးပေးတဲ့ pull requests တွေကို review လုပ်တဲ့အခါ သုံးပါ။

### Boundaries နဲ့ dependency direction

- HTTP decoding၊ DTO mapping၊ status codes နဲ့ error responses ကို handlers က တာဝန်ယူထားသလား။
- Use case behavior နဲ့ ပြန်သုံးနိုင်တဲ့ business rules ကို services / domain က တာဝန်ယူထားသလား။
- Storage details၊ mapping နဲ့ atomic guarantees ကို repositories က တာဝန်ယူထားသလား။
- Core က transport adapter သို့မဟုတ် concrete database adapter ကို import မလုပ်ထားဘူးလား။
- မလိုအပ်တဲ့ interface၊ ဘာမှမဆုံးဖြတ်ဘဲ call ဆက်ပေးရုံ pass-through layer၊ တာဝန်မရှင်းတဲ့ `utils` package တွေ မရှိဘူးလား။

### Identity၊ input နဲ့ errors

- Authenticated identity က verified context ကလာသလား။ Resource queries ကို သင့်တော်တဲ့ owner / access scope နဲ့ ကန့်သတ်ထားသလား။
- Transport validation နဲ့ business validation နှစ်မျိုးလုံး ရှိသလား။
- `%w` နဲ့ `errors.Is` ကိုသုံးပြီး error ရဲ့ အဓိပ္ပာယ်ကို ထိန်းထားသလား။ Internal details မပေါက်ကြားဘူးလား။
- Unexpected error ကို သင့်တော်တဲ့ boundary မှာ တစ်ခါပဲ log လုပ်သလား။
- Request context ကို service နဲ့ repository အထိ ဆက်ပေးထားသလား။

### Wiring နဲ့ concurrency

- Dependencies တွေကို constructors ကနေ ထည့်ပေးသလား။ Request data ကို hidden globals နဲ့ မယူသုံးဘူးလား။
- ရေရှည်ပြန်သုံးနေတဲ့ handlers နဲ့ services ထဲမှာ request-specific mutable data မသိမ်းထားဘူးလား။
- Atomic operations တွေ transaction အောက်မှာ ရှိသလား။ အဲဒီထဲပါမယ့် queries အားလုံးက transaction handle ကိုပဲ သုံးသလား။
- Concurrent requests ကြားမှာ constraints သို့မဟုတ် conditional writes နဲ့ correctness ကို ကာကွယ်ထားသလား။
- Retry ကြောင့် duplicate effect ဖြစ်နိုင်တဲ့နေရာမှာ idempotency ကို atomic ပုံစံနဲ့ design လုပ်ထားသလား။

### Tests နဲ့ API compatibility

- Service tests က rules တွေ၊ handler tests က API contract ကို စစ်ထားသလား။
- လိုအပ်တဲ့နေရာမှာ repository integration tests က real SQL နဲ့ failure paths ကို စစ်ထားသလား။
- Day 1 က tools တွေ pass ဖြစ်သလား။ Day 2 က endpoint shapes နဲ့ error codes တွေ မပြောင်းဘဲ ရှိသလား။

### နောက်ဆုံး ကိုယ့်ကိုယ်ကို မေးကြည့်ပါ

မနက်ဖြန် HTTP အစား worker တစ်ခုက ဒီ feature ကိုခေါ်ရင် ဘယ် code ကို ပြန်သုံးမလဲ။ PostgreSQL အစား တခြား storage implementation ပြောင်းရင် ဘယ် code တွေ ပြင်ရမလဲ။ Architecture ကောင်းတစ်ခုမှာ ဒီမေးခွန်းနှစ်ခုရဲ့ အဖြေကို ရှင်းရှင်းလင်းလင်း ပြောနိုင်ရပါမယ်။

## လက်တွေ့လေ့ကျင့်ရန် — Notes API ကို refactor လုပ်ပါ

Optional lab — 45 မိနစ်

Day 1 မှာ တည်ဆောက်ခဲ့တဲ့ API နဲ့ Day 2 မှာ design လုပ်ခဲ့တဲ့ contract ကို အသုံးပြုပါ။

| မိနစ် | လုပ်ရန် | ရလာမယ့်ရလဒ် |
| --- | --- | --- |
| 5 | လက်ရှိ project ကို ဖတ်ပြီး HTTP၊ rules နဲ့ persistence ဆိုင်ရာ code တွေကို ခွဲမှတ်ပါ။ | တွေ့ရှိချက်တွေပါတဲ့ `REVIEW.md` |
| 10 | `Note`၊ service နဲ့ repository interface သေးသေးတစ်ခုကို ခွဲထုတ်ပါ။ | HTTP / SQL dependency မပါတဲ့ core |
| 10 | Transport နဲ့ storage behavior ကို adapters ထဲ ပြောင်းထားပြီး `main` မှာ ဆက်ပေးပါ။ | မူလအတိုင်း run နိုင်တဲ့ API |
| 15 | လိုအပ်တဲ့ behavior ကို တိုက်ရိုက်စစ်တဲ့ tests ထည့်ပြီး tools နဲ့ စစ်ပါ။ | Pass ဖြစ်တဲ့ service၊ handler နဲ့ store tests |
| 5 | အထက်က Architecture review checklist ကိုသုံးပြီး diff ကို review လုပ်ပါ။ မူရင်း English PDF မှာ စာမျက်နှာ 19 ဖြစ်ပါတယ်။ | သင်ယူရတဲ့အချက် / review comment 5 ခု |

### ပြီးစီးပြီလို့ သတ်မှတ်ဖို့ လိုအပ်ချက်များ

- Document လုပ်ထားတဲ့ URLs၊ status codes၊ response fields နဲ့ error codes တွေကို ဆက်ထိန်းပါ။
- Service ကို တိုက်ရိုက်ခေါ်ရင်တောင် blank သို့မဟုတ် oversized title ကို reject လုပ်ရပါမယ်။
- Note မရှိတဲ့အခါ သို့မဟုတ် တခြား user ပိုင်တဲ့ note ဖြစ်တဲ့အခါ သဘောတူထားတဲ့ 404 behavior ရရပါမယ်။
- In-memory repository က race-safe ဖြစ်ရပြီး request-specific global data မရှိရပါ။
- `go vet ./...` နဲ့ `go test -race ./...` ကို run ပါ။ Real SQL သုံးတဲ့အခါ integration tests ထည့်ပါ။

### AI ကို ဒီလိုခိုင်းနိုင်ပါတယ်

> ရှိပြီးသား Notes API ကို public contract မပြောင်းဘဲ refactor လုပ်ပါ။ သင်အဆိုပြုတဲ့ package dependency graph ကို အရင်ရှင်းပြပါ။ Transport mapping၊ business policy နဲ့ persistence ကို သီးခြားတာဝန်ခွဲထားပါ။ Context နဲ့ errors ကို မှန်မှန်ကန်ကန် ဆက်ပေးပါ။ လိုအပ်သလောက်ပဲ ပြင်ပြီး ownership နဲ့ invalid-title handling မှန်ကြောင်း သက်သေပြတဲ့ tests ထည့်ပါ။ Endpoint အသစ်တွေ မတီထွင်ပါနဲ့။

### ကိုယ့်စကားနဲ့ ဖြေကြည့်ရမယ့် မေးခွန်း 5 ခု

1. Business logic က ဘယ်နေရာမှာ ရှိသင့်သလဲ။
2. Service က `net/http` ကို ဘာကြောင့် import မလုပ်သင့်သလဲ။
3. Interface ကို သုံးမယ့် consumer က ဘာကြောင့် သတ်မှတ်သင့်သလဲ။
4. Write operations အများအပြားကို atomic ဖြစ်အောင် ဘယ်သူက တာဝန်ယူသလဲ။
5. Mobile app အဟောင်းက ဆက်အလုပ်လုပ်တယ်ဆိုတာ ဘယ်လိုသက်သေပြမလဲ။

## Quiz: Architecture ကို နားလည်ပြီလား စစ်ကြည့်ပါ

မေးခွန်း 30 လုံးအတွက် အသင့်တော်ဆုံးအဖြေ တစ်ခုပဲ ရွေးပါ။ သင်ခန်းစာကို ပြန်မကြည့်ဘဲ အရင်ဖြေကြည့်ပါ။ အဖြေတွေကို အောက်က answer sheet မှာ မှတ်ထားပြီး မေးခွန်းအားလုံး ဖြေပြီးမှ Answer key နဲ့ စစ်ပါ။

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| 1 ___ | 2 ___ | 3 ___ | 4 ___ | 5 ___ | 6 ___ |
| 7 ___ | 8 ___ | 9 ___ | 10 ___ | 11 ___ | 12 ___ |
| 13 ___ | 14 ___ | 15 ___ | 16 ___ | 17 ___ | 18 ___ |
| 19 ___ | 20 ___ | 21 ___ | 22 ___ | 23 ___ | 24 ___ |
| 25 ___ | 26 ___ | 27 ___ | 28 ___ | 29 ___ | 30 ___ |

### Responsibilities

မေးခွန်း 1 မှ 5 အထိ

### 1. App က malformed JSON ပို့လာတယ်။ ဘယ် layer က အရင်ဆုံး စစ်တွေ့သင့်လဲ။

- A. Domain entity
- B. HTTP handler
- C. Repository
- D. Database migration

### 2. Shipped ဖြစ်ပြီးသား order ကို cancel လုပ်ခွင့်မရှိရဘူး။ ဒီ rule ကို ဘယ်နေရာမှာ ထားသင့်လဲ။

- A. HTTP route register လုပ်တဲ့နေရာ
- B. JSON response DTO
- C. Business core — service သို့မဟုတ် domain
- D. Database connection setup လုပ်တဲ့နေရာ

### 3. Repository က `sql.ErrNoRows` ပြန်ပေးလာတယ်။ ဘာလုပ်သင့်လဲ။

- A. Core က နားလည်နိုင်တဲ့ not-found error အဖြစ် ပြောင်းပေးမယ်။
- B. Repository ထဲကနေ HTTP response ပြန်ပေးမယ်။
- C. Zero-value `Note` နဲ့ `nil` error ပြန်ပေးမယ်။
- D. Handler ရပ်သွားအောင် panic လုပ်မယ်။

### 4. `cmd/api/main.go` ရဲ့ အသင့်တော်ဆုံးတာဝန်က ဘာလဲ။

- A. SQL query အားလုံးကို အဲဒီမှာ ထားမယ်။
- B. Request body အားလုံးကို သိမ်းထားမယ်။
- C. Product ရဲ့ title rules တွေကို သတ်မှတ်မယ်။
- D. Dependencies တွေ တည်ဆောက်ချိတ်ဆက်ပြီး routes တွေ configure လုပ်မယ်။ ပြီးရင် server ကို start လုပ်မယ်။

### 5. Feature တိုင်းအတွက် `service` ဆိုတဲ့ folder တစ်ခုစီကို အလွယ်တကူ ထပ်ဖန်တီးနေရုံနဲ့ မလုံလောက်တာ ဘာကြောင့်လဲ။

- A. Go က service package တွေကို support မလုပ်ဘူး။
- B. နောက်တစ်လွှာကို ခေါ်ပေးရုံပဲလုပ်တဲ့ layer က အသုံးဝင်တဲ့ responsibility boundary မပေးဘဲ ပိုရှုပ်သွားစေနိုင်တယ်။
- C. Service က repository ကို ဘယ်တော့မှ ခေါ်လို့မရဘူး။
- D. Business logic အားလုံးကို SQL နဲ့ပဲ ရေးရမယ်။

### HTTP and domain boundaries

မေးခွန်း 6 မှ 10 အထိ။ အသင့်တော်ဆုံးအဖြေ တစ်ခုပဲ ရွေးပါ။

### 6. Client က `{"title":"x","owner_id":"u_9"}` ပို့လာတယ်။ ဘယ် identity ကို သုံးသင့်လဲ။

- A. Authentication နဲ့ အတည်ပြုပြီးသား actor ရဲ့ identity
- B. JSON ထဲမှာ ပါလာတဲ့အတွက် `owner_id` field
- C. Global `currentUser` variable
- D. Database ထဲက ပထမဆုံး user

### 7. အောက်က ဘယ်အလုပ်က service ရဲ့ တာဝန်မဟုတ်ဘဲ handler ရဲ့ တာဝန်ဖြစ်သင့်လဲ။

- A. Subscription plan တစ်ခုစီအတွက် note အများဆုံး ဘယ်နှခုထားခွင့်ရှိမလဲ သတ်မှတ်ခြင်း
- B. Shipping လုပ်ပြီးသား order ကို cancel မလုပ်ရဘူးဆိုတဲ့ rule
- C. SQL `INSERT` statement
- D. `ErrInvalidTitle` ကို status `400` နဲ့ public error code အဖြစ် map လုပ်ခြင်း

### 8. Request DTO နဲ့ response DTO ကို ဘာကြောင့် သီးခြားထားသင့်လဲ။

- A. Go က domain struct ကို encode လုပ်ခွင့် မပေးလို့။
- B. Query တွေ ပိုမြန်လာစေလို့။
- C. API ထဲကို လက်ခံမယ့် field တွေနဲ့ API က ပြန်ပေးမယ့် field တွေကို သီးခြားသတ်မှတ်နိုင်လို့။
- D. DTO တိုင်းက DB column အားလုံးနဲ့ တစ်ထပ်တည်း ကိုက်ရလို့။

### 9. Request ရဲ့ JSON shape က မှန်ပေမယ့် title ထဲမှာ space တွေပဲ ပါနေတယ်။ ဘာဖြစ်သင့်လဲ။

- A. HTTP ကနေ မခေါ်ဘဲ use case ကို တိုက်ရိုက်ခေါ်ရင်တောင် reject လုပ်ရမယ်။
- B. DB က အမြဲ save လုပ်ပေးရမယ်။
- C. Mobile app ဘက်မှာပဲ reject လုပ်သင့်တယ်။
- D. Handler က panic လုပ်သင့်တယ်။

### 10. Handler က `400` response ပြန်ပေးပြီးနောက် `Create` ကို ဆက်ခေါ်နေတယ်။ ဘယ်လိုပြင်သင့်လဲ။

- A. Log ရေးပြီး ဆက်လုပ်မယ်။
- B. Error response ရေးပြီးတာနဲ့ ချက်ချင်း `return` လုပ်မယ်။
- C. `400` ကို `201` ပြောင်းမယ်။
- D. Handler ကို DB adapter ထဲ ရွှေ့မယ်။

### Interfaces and dependency direction

မေးခွန်း 11 မှ 15 အထိ။ အသင့်တော်ဆုံးအဖြေ တစ်ခုပဲ ရွေးပါ။

### 11. Note Service က သုံးမယ့် `Repository` interface ကို ပုံမှန်အားဖြင့် ဘယ်ဘက်က define လုပ်သင့်လဲ။

- A. ဖုန်းထဲက HTTP client
- B. Interface အားလုံးကို စုပေါင်းထားတဲ့ `interfaces` package
- C. Concrete database driver
- D. အဲဒီ interface ကို သုံးမယ့် `note` package

### 12. User တစ်ယောက်ပိုင်တဲ့ note ကို access လုပ်ဖို့ ဘယ် repository method က အသင့်တော်ဆုံးလဲ။

- A. `GetAll(ctx)`
- B. `GetForOwner(ctx, ownerID, id)`
- C. `GetByIDWithoutCheck(ctx, id)`
- D. `GetHTTPResponse(w, r)`

### 13. ဘယ် method signature က transport နဲ့ဆိုင်တဲ့ အရာတွေကို core business logic ထဲ ရောဝင်စေတာလဲ။

- A. `Create(ctx, actorID, title) (Note, error)`
- B. `Get(ctx, actorID, id) (Note, error)`
- C. `Create(w http.ResponseWriter, r *http.Request)`
- D. `NormalizeTitle(raw string) (string, error)`

### 14. ဒီသင်ခန်းစာရဲ့ တိုးချဲ့ထားတဲ့ project layout နဲ့ ဘယ် import direction က ကိုက်ညီလဲ။

- A. `notehttp` နဲ့ `postgres` က `note` ကို import လုပ်မယ်။ `note` က adapter နှစ်ခုလုံးကို import မလုပ်ဘူး။
- B. `note` က `notehttp` နဲ့ `postgres` ကို import လုပ်မယ်။
- C. `404` သတ်မှတ်ဖို့ `postgres` က `notehttp` ကို import လုပ်မယ်။
- D. Package အားလုံးက `main` ကို import လုပ်မယ်။

### 15. Service က သူလိုအပ်တဲ့ repository ကို ဘယ်လိုရသင့်လဲ။

- A. Method တစ်ခုချင်းစီထဲမှာ connection အသစ် ဖန်တီးမယ်။
- B. Global store variable ကို ဖတ်သုံးမယ်။
- C. Mobile app ကို SQL connection ပေးခိုင်းမယ်။
- D. လိုအပ်တဲ့ repository ကို constructor argument အနေနဲ့ လက်ခံမယ်။

### Errors, context and transactions

မေးခွန်း 16 မှ 20 အထိ။ အသင့်တော်ဆုံးအဖြေ တစ်ခုပဲ ရွေးပါ။

### 16. Repository မှာ မမျှော်လင့်ထားတဲ့ SQL error တစ်ခုရလာရင် ဘာလုပ်သင့်လဲ။

- A. Raw error text ကို JSON response အနေနဲ့ ပို့မယ်။
- B. အပြင်ဘက် boundary က ဆက်ကိုင်တွယ်နိုင်အောင် error ကို wrap လုပ်ပြီး return ပြန်မယ်။
- C. Crash မဖြစ်အောင် success ပြန်မယ်။
- D. Error အားလုံးကို not found အဖြစ် ပြောင်းမယ်။

### 17. ဒီ design မှာ note response အတွက် JSON tags တွေကို ဘယ်မှာထားသင့်လဲ။

- A. HTTP response DTO
- B. Database column name တိုင်းမှာ
- C. Transaction object
- D. Service constructor

### 18. HTTP request တစ်ခုကို ကိုင်တွယ်နေတုန်း database query ဆီကို ဘယ် context ရောက်သင့်လဲ။

- A. Repository ထဲမှာ အသစ်ဖန်တီးထားတဲ့ `context.Background()`
- B. Startup တုန်းက global အနေနဲ့ သိမ်းထားတဲ့ context
- C. ဝင်လာတဲ့ request ရဲ့ context၊ လိုအပ်ရင် အဲဒီ context ကနေ child deadline ထပ်သတ်မှတ်ထားတာ
- D. `nil` context

### 19. Order တစ်ခုအတွက် DB write နှစ်ခုလုံး အတူအောင်မြင်ဖို့ လိုတယ်။ ဘယ် design က အသင့်တော်ဆုံးလဲ။

- A. Transaction မသုံးဘဲ write နှစ်ခုလုံးကို handler ထဲမှာ လုပ်မယ်။
- B. ဒုတိယ write ကို goroutine နဲ့ လုပ်မယ်။
- C. ဒုတိယ write မအောင်မြင်ရင် လျစ်လျူရှုမယ်။
- D. Atomic repository operation ဒါမှမဟုတ် transaction တစ်ခုတည်းနဲ့ ချိတ်ထားတဲ့ unit of work ကို သုံးမယ်။

### 20. Transaction တစ်ခုကို စထားပေမယ့် code က `tx.ExecContext` အစား `db.ExecContext` ကို ခေါ်နေတယ်။ ဘာမှားနေတာလဲ။

- A. DB handle ကနေ ခေါ်တဲ့ operation ဟာ အဲဒီ transaction အပြင်မှာ run သွားတယ်။
- B. ပိုမြန်သွားရုံပဲ။
- C. Transaction ကို အလိုအလျောက် commit လုပ်ပေးတယ်။
- D. Compile လုပ်လို့မရဘူး။

### Atomicity and testing

မေးခွန်း 21 မှ 25 အထိ။ အသင့်တော်ဆုံးအဖြေ တစ်ခုပဲ ရွေးပါ။

### 21. Request နှစ်ခုလုံးက `stock = 1` လို့ ဖတ်မိပြီး နှစ်ခုလုံး ဝယ်ယူသွားတယ်။ အဓိက ဖြေရှင်းရမယ့်အချက်က ဘာလဲ။

- A. Mobile client တစ်ခုချင်းစီမှာ stock ကို တစ်ခါစစ်မယ်။
- B. Conditional DB write သုံးမယ်၊ ဒါမှမဟုတ် transaction ထဲမှာ သင့်တော်တဲ့ locking/isolation ကို သုံးမယ်။
- C. HTTP timeout ကို ပိုရှည်အောင်ထားမယ်။
- D. Repository ကို rename လုပ်မယ်။

### 22. ငွေဖြတ်ပြီးမှ idempotency result ကို သိမ်းတယ်။ ဘာအန္တရာယ်ရှိလဲ။

- A. HTTP က retry တွေကို အလိုအလျောက် reject လုပ်မယ်။
- B. ဘယ်အချိန်မှာ request ရောက်လာလာ key က duplicate အားလုံးကို တားပြီးသား။
- C. Result မသိမ်းရသေးခင် တစ်ပြိုင်နက်ရောက်လာတဲ့ request နှစ်ခုလုံးက ငွေဖြတ်သွားနိုင်တယ်။
- D. Request ကို မဖြစ်မနေ `GET` ပြောင်းရမယ်။

### 23. DB transaction တစ်ခု လုပ်နေရင်း email တစ်စောင်ပါ ပို့လိုက်တယ်။ နောက်မှ transaction က rollback ဖြစ်သွားရင် email က ဘာဖြစ်မလဲ။

- A. လက်ခံသူရဲ့ inbox ထဲကနေ အလိုအလျောက် ဖျက်ပစ်မယ်။
- B. SQL က အဲဒီ email ကို DB row တစ်ခုအဖြစ် ပြောင်းပေးမယ်။
- C. Handler က အလိုအလျောက် စိတ်ချရတဲ့နည်းနဲ့ retry လုပ်ပေးမယ်။
- D. Email ဟာ external effect ဖြစ်လို့ SQL transaction နဲ့ rollback ပြန်လုပ်လို့မရဘူး။

### 24. Server မ run ဘဲ title validation အလုပ်လုပ်ကြောင်း သက်သေပြဖို့ ဘယ် test က အသင့်တော်ဆုံးလဲ။

- A. Fake repository သုံးထားတဲ့ service unit test
- B. Mobile form ရဲ့ screenshot
- C. Database migration test တစ်ခုပဲ
- D. Load balancer health check

### 25. Owner အလိုက် ကန့်သတ်ထားတဲ့ တကယ့် SQL query အလုပ်လုပ်ကြောင်း ဘယ် test က အကောင်းဆုံး သက်သေပြနိုင်လဲ။

- A. Mobile UI ထဲမှာ mock လုပ်ထားတဲ့ success response
- B. တကယ့် database နဲ့ run တဲ့ integration test
- C. Fake repository သုံးထားတဲ့ unit test တစ်ခုပဲ
- D. JSON serialization test

### Senior review decisions

မေးခွန်း 26 မှ 30 အထိ။ အသင့်တော်ဆုံးအဖြေ တစ်ခုပဲ ရွေးပါ။

### 26. Handler test မှာ ဘယ် behavior ကို အဓိက assert လုပ်သင့်လဲ။

- A. Service ထဲက private variable name
- B. DB ရဲ့ index layout အတိအကျ
- C. HTTP status၊ headers၊ JSON contract နဲ့ သက်ဆိုင်ရာ error codes
- D. Client ရဲ့ submit button အရောင်

### 27. Service မှာ `currentActorID` field တစ်ခုရှိပြီး request တိုင်းအတွက် ပြောင်းရေးနေတယ်။ ဘာပြဿနာရှိလဲ။

- A. Service မှာ field လုံးဝ မရှိရဘူး။
- B. Go က string တွေကို သိမ်းလို့မရဘူး။
- C. Response အားလုံး `404` ဖြစ်သွားမယ်။
- D. Concurrent request တွေက တစ်ခုရဲ့ identity ကို နောက်တစ်ခုက overwrite လုပ်မိနိုင်တယ်။ Actor ကို call တစ်ခုချင်းစီမှာ argument အနေနဲ့ ပို့ရမယ်။

### 28. Service ကို သီးခြားခွဲထုတ်လိုက်တာ အောင်မြင်တယ်လို့ ဘယ်အချက်နဲ့ သိနိုင်လဲ။

- A. တူညီတဲ့ business rule ကို `net/http` မလိုဘဲ test လုပ်နိုင်တယ်။
- B. Folder အရေအတွက် အတိအကျ 14 ခု ဖြစ်သွားတယ်။
- C. HTTP error အားလုံးကို `500` နဲ့ ပို့တယ်။
- D. Request တိုင်းအတွက် database connection အသစ် ဖွင့်တယ်။

### 29. Notes API ကို refactor လုပ်နေတယ်။ Day 2 မှာ သတ်မှတ်ခဲ့တဲ့ ဘယ်လိုအချက်ကို ဆက်ထိန်းထားရမလဲ။

- A. JSON field အားလုံးကို Go struct နဲ့ ကိုက်အောင် rename လုပ်ရမယ်။
- B. ရှိပြီးသား public endpoints၊ data shapes နဲ့ stable error codes တွေ compatible ဖြစ်နေအောင် ထိန်းရမယ်။
- C. Storage ပိုလွယ်အောင် pagination ကို ဖြုတ်ရမယ်။
- D. Feature တိုင်းအတွက် framework အသစ် သုံးရမယ်။

### 30. ပိုကြီးလာမယ့် feature တစ်ခုအတွက် AI ကို ဘာအရင်လုပ်ခိုင်းသင့်လဲ။

- A. ဖြစ်နိုင်သမျှ interface အားလုံး generate လုပ်ခိုင်းမယ်။
- B. DB schema ကို JSON ထဲ တိုက်ရိုက်ကူးခိုင်းမယ်။
- C. Boundaries နဲ့ dependencies ကို ရှင်းပြခိုင်းမယ်။ Contract ကို ဆက်ထိန်းထားပြီး tests တွေ implement လုပ်ခိုင်းမယ်။
- D. Service locator နဲ့ global mutable state ကို implement လုပ်ခိုင်းမယ်။

## Answer key နဲ့ အကြောင်းပြချက်များ

**မေးခွန်း 30 လုံး ဖြေပြီးမှ ဒီအပိုင်းကို ဖတ်ပါ။**

### မေးခွန်း 1 မှ 15 အထိ

| Q | ANS | အကြောင်းရင်း | Part |
| --- | --- | --- | --- |
| 1 | B | JSON parsing က transport နဲ့ သက်ဆိုင်တဲ့ အလုပ်ဖြစ်လို့ HTTP handler ရဲ့ တာဝန်ပါ။ | 2 |
| 2 | C | ဒီ rule က HTTP ကနေ ခေါ်တဲ့အခါတင်မကဘဲ caller အားလုံးအတွက် အကျုံးဝင်ရပါမယ်။ | 1, 3 |
| 3 | A | Storage က ပြန်လာတဲ့ result/error ကို core က နားလည်နိုင်တဲ့ error အဖြစ် map လုပ်ပေးတာ adapter ရဲ့ တာဝန်ပါ။ | 4 |
| 4 | D | Startup က dependencies တွေ စုစည်းချိတ်ဆက်တဲ့ composition root ပါ။ Feature တစ်ခုရဲ့ business behavior ကို implement လုပ်မယ့်နေရာ မဟုတ်ပါဘူး။ | 5 |
| 5 | B | Responsibility ခွဲခြင်းက ထပ်တိုးလာတဲ့ complexity နဲ့ ထိုက်တန်တဲ့ အကျိုးရှိမှ layer ခွဲသင့်ပါတယ်။ | 1 |
| 6 | A | Client ပို့လာတဲ့ data ကို identity အတွက် အထောက်အထားအဖြစ် မယူနိုင်ပါဘူး။ Authentication နဲ့ အတည်ပြုထားတဲ့ identity ကို သုံးရပါတယ်။ | 2, 6 |
| 7 | D | HTTP status နဲ့ public error shape ကို transport adapter က ဆုံးဖြတ်ရပါတယ်။ | 2 |
| 8 | C | API contract က database ရဲ့ data shape ကို တိုက်ရိုက် expose မလုပ်သင့်ပါဘူး။ လက်ခံခွင့်နဲ့ ပြန်ပေးခွင့်ရှိတဲ့ fields တွေကို သီးခြားသတ်မှတ်ရပါတယ်။ | 2 |
| 9 | A | Semantic validation က ပြန်သုံးနိုင်တဲ့ core logic ထဲမှာ ရှိရပါတယ်။ HTTP မပါလည်း rule က အလုပ်လုပ်ရပါမယ်။ | 3 |
| 10 | B | Early return လုပ်ခြင်းက မရည်ရွယ်ထားတဲ့ write နဲ့ response နှစ်ခါရေးမိတာကို တားပေးပါတယ်။ | 2 |
| 11 | D | Consumer က define လုပ်တဲ့ interface ဟာ သူတကယ်လိုတဲ့ behavior ကို အတိအကျ ဖော်ပြပေးပါတယ်။ | 3, 5 |
| 12 | B | Owner scope ကို method မှာ ရှင်းရှင်းလင်းလင်း ထည့်ထားခြင်းက ownership စစ်ဖို့ မေ့သွားတာကို လျှော့ပေးပါတယ်။ | 4 |
| 13 | C | Service က ရိုးရိုး input values နဲ့ Go errors တွေကို သုံးသင့်ပါတယ်။ HTTP objects တွေကို မသုံးသင့်ပါဘူး။ | 3 |
| 14 | A | Adapters တွေက core ရဲ့ contract ကို depend လုပ်ပါတယ်။ | 5 |
| 15 | D | Dependencies တွေကို အပြင်ကနေ ရှင်းရှင်းလင်းလင်း ချိတ်ပေးထားရင် ဘာတွေလိုအပ်လဲ မြင်ရပြီး test လုပ်ရလည်း လွယ်ပါတယ်။ | 5 |

### မေးခွန်း 30 လုံး ဖြေပြီးမှ အမှတ်စစ်ပါ

မသေချာတဲ့ concept တွေကို **Part** column ကနေ ပြန်ရှာဖတ်ပါ။ တခြားရွေးချယ်စရာတွေ ဘာကြောင့်မှားလဲဆိုတာပါ ရှင်းပြနိုင်ရင် architecture ကို review လုပ်တတ်လာတာ ဖြစ်ပါတယ်။ နာမည်တွေ အလွတ်ကျက်ထားရုံ မဟုတ်တော့ပါဘူး။

### မေးခွန်း 16 မှ 30 အထိ

**မေးခွန်း 30 လုံး ဖြေပြီးမှ ဒီအပိုင်းကို ဖတ်ပါ။**

| Q | ANS | အကြောင်းရင်း | Part |
| --- | --- | --- | --- |
| 16 | B | မူရင်း error cause ကို မပျောက်စေဘဲ ဆက်ပို့ပါ။ Public response နဲ့ logging ကို ဘယ်လိုလုပ်မလဲဆိုတာ အပြင်ဘက် boundary က ဆုံးဖြတ်ပါမယ်။ | 4, 6 |
| 17 | A | Public JSON shape ကို adapter က တာဝန်ယူပါတယ်။ | 2, 3 |
| 18 | C | Cancellation နဲ့ deadline တွေက call chain တစ်လျှောက် အောက်အဆင့်တွေထိ ဆက်ရောက်ဖို့ လိုပါတယ်။ | 6 |
| 19 | D | Write နှစ်ခုလုံးကို အတူ commit လုပ်ရမယ်၊ မအောင်မြင်ရင်လည်း အတူ rollback လုပ်ရပါမယ်။ | 7 |
| 20 | A | Transaction ထဲမှာ ပါဝင်ရမယ့် query တိုင်းအတွက် အဲဒီ transaction handle ကိုပဲ သုံးရပါမယ်။ | 7 |
| 21 | B | Concurrent request တွေရှိတဲ့အခါ business invariant ကို atomic operation နဲ့ အတည်ပြုထိန်းထားဖို့ လိုပါတယ်။ | 7 |
| 22 | C | Key ကို atomic အနေနဲ့ claim လုပ်ရပါတယ်။ External effect တွေအတွက် provider ရဲ့ idempotency support ကိုလည်း သုံးရပါတယ်။ | 7 |
| 23 | D | External effect တွေ စိတ်ချရအောင် လုပ်ဖို့ DB transaction နဲ့ သီးခြား reliability design လိုပါတယ်။ | 7 |
| 24 | A | Core ရဲ့ behavior ကို တိုက်ရိုက်ခေါ်ပြီး test လုပ်နိုင်ပါတယ်။ | 8 |
| 25 | B | Fake repository က တကယ့် SQL query နဲ့ DB constraints တွေကို run မလုပ်တဲ့အတွက် အဲဒါတွေ မှန်ကြောင်း သက်သေမပြနိုင်ပါဘူး။ | 8 |
| 26 | C | Handler test က transport contract ကို verify လုပ်တာပါ။ | 8 |
| 27 | D | Request တစ်ခုချင်းစီနဲ့ သက်ဆိုင်တဲ့ mutable state ကို request တွေကြား share မလုပ်သင့်ပါဘူး။ | 6 |
| 28 | A | Folder layout ထက် behavior ကို တခြားအပိုင်းတွေနဲ့ မတွဲမိဘဲ သီးခြားစမ်းသပ်နိုင်ခြင်းက ပိုအရေးကြီးပါတယ်။ | 1, 8 |
| 29 | B | Internal refactoring လုပ်တာကြောင့် ရှိပြီးသား API contract မပျက်သင့်ပါဘူး။ | 8 |
| 30 | C | Code generate မလုပ်ခင် responsibility boundary နဲ့ မှန်ကြောင်း ဘယ်လိုစစ်မလဲဆိုတာ အရင် design လုပ်ပါ။ | 8 |

### ကိုယ့်အဖြေကို အကဲဖြတ်ကြည့်ပါ

- **27 မှ 30 မှန်:** Boundaries တွေကို အကြောင်းပြချက်နဲ့ ဆုံးဖြတ်တတ်နေပြီ။ နောက်သင်ခန်းစာကို ဆက်သွားနိုင်ပါတယ်။
- **21 မှ 26 မှန်:** မမှန်တဲ့အပိုင်းတွေကို ပြန်ဖတ်ပြီး ဆက်သွားပါ။
- **21 အောက်:** Part 2 မှ 5 အထိနဲ့ Part 7 ကို ပြန်ဖတ်ပြီး quiz ကို ပြန်ဖြေပါ။


### နောက်သင်ခန်းစာ: Day 4

**Databases:** အရင်သင်ခန်းစာတွေမှာ indexes နဲ့ database behavior အကြောင်း စတင်တွေ့ခဲ့ပြီးပါပြီ။ ဆက်လေ့လာဖို့ အကြံပြုထားတာက SQL၊ schemas၊ constraints၊ query performance နဲ့ transactions ကို ပိုနက်နက်ရှိုင်းရှိုင်း လေ့လာခြင်းပါ။

## ကိုးကားချက်များ

အဓိကမူရင်း: **Day3-Architecture-and-Project-Structure.pdf**၊ စာမျက်နှာ 1–28။ Day 1 နဲ့ Day 2 က Notes API ကို ဆက်လက်အသုံးပြုထားတဲ့ မူရင်းသင်ခန်းစာအတိုင်း ဘာသာပြန်ထားပါတယ်။

ပထမ reference သုံးခုက မူရင်း Day 3 မှာ ပါဝင်တဲ့ Go documentation ဖြစ်ပါတယ်။ ကျန် reference တွေကို ဖြည့်စွက်ရှင်းလင်းချက်တွေအတွက် ထည့်ထားပါတယ်။ ဒီသင်ခန်းစာထဲက layer ခွဲပုံက ရွေးချယ်ထားတဲ့ design ဖြစ်ပြီး Go project အားလုံး လိုက်နာရမယ့် folder structure တစ်မျိုးတည်း မဟုတ်ပါဘူး။

1. **[1] Go — Organizing a Go module**  
   Project layout၊ internal/ နဲ့ cmd/  
   https://go.dev/doc/modules/layout
2. **[2] Go Wiki — Code Review Comments**  
   Consumer-owned interfaces၊ Context နဲ့ Go review conventions  
   https://go.dev/wiki/CodeReviewComments
3. **[3] Go — Executing transactions**  
   sql.Tx၊ Commit၊ Rollback နဲ့ transaction boundaries  
   https://go.dev/doc/database/execute-transactions
4. **[4] Go — context**  
   Cancellation၊ deadlines နဲ့ request-scoped context  
   https://pkg.go.dev/context
5. **[5] Go — net/http/httptest**  
   Handler tests အတွက် request နဲ့ response recorder  
   https://pkg.go.dev/net/http/httptest
6. **[6] RFC 9110 — HTTP Semantics**  
   HTTP status codes၊ oversized body အတွက် 413  
   https://www.rfc-editor.org/rfc/rfc9110.html
7. **[7] Go — Managing connections**  
   sql.DB၊ connection pool နဲ့ concurrent access  
   https://go.dev/doc/database/manage-connections
