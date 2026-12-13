---
title: "Go Essentials for Reading and Reviewing Code"
---

## ဒီနေ့ ဘယ်လိုလေ့လာမလဲ

**ရည်မှန်းချက်:** AI ရေးပေးတဲ့ Go file တစ်ခုကို ဖွင့်ကြည့်ပြီး “ဒီ code မှန်တယ်” ဒါမှမဟုတ် “ဒီ code မှားတယ်၊ ဘာကြောင့်လဲဆိုတော့…” လို့ ရှင်းပြနိုင်ရမယ်။ Syntax အားလုံးကို အလွတ်ကျက်ဖို့ မလိုပါဘူး။ Backend code ရဲ့ 80% မှာ တွေ့ရတဲ့ Go အခြေခံ 20% နဲ့ senior တစ်ယောက် review လုပ်တဲ့အခါ သတိထားတဲ့ bug တွေကို လေ့လာပါမယ်။

| Block | Time | လုပ်ရန် |
|---|---|---|
| Reading | 60 min | Parts 1–8 ကို တစ်ပိုင်း 7 မိနစ်ခန့် ဖတ်ပါ။ Code မကျော်ပါနဲ့။ |
| Break | 10 min | ခဏအနားယူပါ။ |
| Practical | 2 hours | AI နဲ့ API တစ်ခုဆောက်ပြီး bug ပါတဲ့ file ကို review လုပ်ပါ။ |

### မစခင် Go install လုပ်ရန် (5 min)

1. Go 1.23 သို့မဟုတ် ပိုသစ်တဲ့ version ကို [go.dev/dl](https://go.dev/dl/) မှာ install လုပ်ပါ။ Mac မှာ `brew install go` သုံးလို့ရပါတယ်။
2. Terminal မှာ `go version` run ပါ။ `go1.23` သို့မဟုတ် ပိုသစ်တာ ပြရပါမယ်။
3. VS Code မှာ official Go extension install လုပ်ပြီး `gopls`, `staticcheck` tools တွေ install လုပ်ဖို့ တောင်းလာရင် လက်ခံပါ။
4. [go.dev/play](https://go.dev/play/) ကို bookmark လုပ်ထားပါ။ Go code အသေးစားတွေ browser မှာ စမ်းလို့ရပါတယ်။

တစ်ပိုင်းစီရဲ့ နောက်ဆုံးမှာ Review rules ပါမယ်။ Senior တစ်ယောက် PR review လုပ်ရင် စစ်တဲ့အချက်တွေဖြစ်ပါတယ်။ ကိုယ့် notes ထဲမှာ မှတ်ထားပါ။ Day 14 ရောက်ရင် ကိုယ့် review checklist ဖြစ်လာမယ်။

> **ဘာသာပြန်မူအကြောင်း:** Technical terms နဲ့ code ကို English အတိုင်း ထိန်းထားပါတယ်။ Backend နဲ့ Go သီးသန့် concept တွေအတွက် ဖြည့်စွက်ရှင်းလင်းချက်တွေကို သီးခြားထည့်ထားပါတယ်။ Code examples ဟာ မူရင်းသင်ခန်းစာက examples တွေဖြစ်ပြီး တချို့ဟာ standalone program အပြည့်အစုံ မဟုတ်ပါဘူး။

## Part 1 — The Go mindset

Go ကို ရည်ရွယ်ချက်ရှိရှိ ရိုးရှင်းအောင် ဖန်တီးထားပါတယ်။ Server အတွက် ရိုးရှင်းမှုက ကောင်းပါတယ်။ ညသန်းခေါင် outage ဖြစ်ရင် team member တစ်ယောက်ရဲ့ code ကို အခြားတစ်ယောက်ကလည်း မြန်မြန်နားလည်နိုင်ဖို့ လိုပါတယ်။

| Mobile development မှာ သိထားတာ | Go မှာ |
|---|---|
| Classes နှင့် inheritance | Structs + methods; inheritance မရှိ၊ သေးငယ်တဲ့ component တွေ ပေါင်းစပ်တယ်။ |
| throws / exceptions | Error ကို return value အဖြစ် ပြန်တယ်၊ တစ်ကြိမ်စီ စစ်ရမယ်။ |
| Optionals (`String?`) | Type တစ်ခုစီမှာ zero value (`""`, `0`, `false`, `nil`) ရှိတယ်။ |
| Protocols / interfaces | သတ်မှတ်ထားတဲ့ methods တွေရှိရင် interface ကို အလိုအလျောက် satisfy လုပ်တယ်၊ `implements` မလိုပါဘူး။ |
| async/await, coroutines | Goroutines နဲ့ channels သုံးတယ်။ ပေါ့ပါးပေမယ့် မှားသုံးလွယ်တယ်။ |
| အလုပ်တစ်ခုကို နည်းအမျိုးမျိုးဖြင့် ရေးနိုင်ခြင်း | ပုံမှန်အားဖြင့် ရိုးရှင်းတဲ့နည်းတစ်ခုရှိတယ်။ `gofmt` က formatting လုပ်ပေးတယ်။ |
| UI state; user တစ်ယောက် | Server က user ထောင်နဲ့ချီရဲ့ request တွေကို တစ်ချိန်တည်း handle လုပ်တယ်။ Shared data ကို ဂရုစိုက်ရမယ်။ |

နောက်ဆုံးအချက်က အရေးကြီးဆုံးပါ။ ဖုန်းတစ်လုံးမှာ user တစ်ယောက်က code ကိုသုံးပေမယ့် server မှာ request 5,000 က function တစ်ခုတည်းကို တစ်ချိန်တည်း run နေနိုင်ပါတယ်။ Senior review comments အများစုက ဒီအချက်ကနေ ဖြစ်လာပါတယ်။

**Shared state:** Request အများကြီးက access လုပ်တဲ့ data တစ်ခုတည်း။ ဥပမာ server ရဲ့ memory ထဲက notes map ကို user အများကြီး တစ်ပြိုင်တည်း ဖတ်/ရေးနိုင်တာမျိုးပါ။

### Senior တစ်ယောက် Go PR မှာ အရင်စစ်တာ

1. Errors — Error တိုင်း စစ်သလား၊ ဘာလုပ်ရင်း fail ဖြစ်တာလဲ ရှင်းလား။
2. Shared state — Map, slice, variable တစ်ခုကို request အများကြီးက တစ်ပြိုင်တည်း သုံးနေသလား။
3. Resources — ဖွင့်ထားတဲ့ file, DB rows, HTTP body အားလုံး ပိတ်သလား။
4. Timeouts — အဆုံးမရှိ စောင့်နေရနိုင်သလား။
5. Naming and size — Function တစ်ခုကို စက္ကန့် 30 အတွင်း နားလည်နိုင်သလား။

**Review rule:** AI ရေးထားတာ အရမ်း clever ဖြစ်နေရင် ရိုးရှင်းတဲ့ version ဘာလဲ မေးပါ။ Go မှာ ရိုးရှင်းတဲ့ပုံစံက ပုံမှန်အားဖြင့် ပိုကောင်းပါတယ်။

## Part 2 — How a Go project is laid out

Module ဆိုတာ project တစ်ခုလုံးရဲ့ dependency နဲ့ import identity ကို သတ်မှတ်တဲ့ unit ပါ။ Root မှာ `go.mod` ရှိပါတယ်။ Package ဆိုတာ ပုံမှန်အားဖြင့် folder တစ်ခုဖြစ်ပြီး `.go` files တွေမှာ package name တူပါတယ်။

```text
// go.mod
module github.com/jake/notes-api
go 1.23
require github.com/google/uuid v1.6.0
```

Small service တစ်ခုရဲ့ structure:

```text
notes-api/
  go.mod              <- module name + dependencies
  go.sum              <- checksums, never edit by hand
  cmd/api/main.go     <- package main, starts the server
  internal/note/      <- your business code, one folder = one package
    note.go
    store.go
    handler.go
    handler_test.go   <- tests live next to the code
```

### Go file တစ်ခုဖတ်ဖို့ သိရမယ့် rules လေးခု

1. `package main` နဲ့ `func main()` က entry point ဖြစ်ပါတယ်။ Flutter ရဲ့ `main()` လိုပါပဲ။
2. Capital letter နဲ့ စရင် exported ဖြစ်တယ်။ `CreateNote` ကို တခြား package က သုံးလို့ရတယ်။ `createNote` ကို သုံးလို့မရပါဘူး။ `public` / `private` keyword မရှိပါဘူး။
3. `internal/` folder က import လုပ်နိုင်တဲ့ scope ကို ကန့်သတ်ပေးတယ်။ Application အတွင်းသုံးတဲ့ implementation တွေ ဖုံးထားနိုင်တယ်။
4. Import မှာ full path သုံးတယ်။ `import "github.com/jake/notes-api/internal/note"` ပြီးရင် `note.New()` လို့ခေါ်တယ်။

```go
package note
import (
    "errors"          // standard library: short names
    "time"
    "github.com/google/uuid" // third party: full URL
)
type Note struct {        // public type
    ID        string
    Title     string
    createdAt time.Time   // private field, other packages cannot see it
}
```

### Useful commands

| Command | ဘာလုပ်တာလဲ |
|---|---|
| `go mod init github.com/you/app` | `go.mod` ဖန်တီးတယ်။ တစ်ကြိမ်လုပ်ရုံပါ။ |
| `go mod tidy` | လိုတဲ့ dependencies ထည့်ပြီး မသုံးတာ ဖယ်တယ်။ |
| `go run ./cmd/api` | Build လုပ်ပြီး server run တယ်။ |
| `go build ./...` | လက်ရှိ folder နဲ့ subpackages အားလုံး compile လုပ်တယ်။ |
| `go test ./...` | Tests အားလုံး run တယ်။ |

### Review rules

- File က လိုတာထက် အရမ်းရှည် (ဥပမာ 500 lines ကျော်) တာ၊ `utils`, `common`, `helpers` လို အမည်တွေက responsibility မရှင်းတာ ဖြစ်နိုင်ပါတယ်။
- Unused imports နဲ့ unused local variables ရှိရင် Go compile မဖြစ်ပါဘူး။
- Dependency အသစ်တစ်ခုထည့်ရင် standard library က လုပ်ပေးနိုင်ပြီးသားလား မေးပါ။ HTTP, JSON, `log/slog` စတာတွေ ပါပြီးသားပါ။

## Part 3 — Types: structs, methods, pointers, zero values

Go မှာ class မရှိပါဘူး။ Data အတွက် struct ဆောက်ပြီး behavior အတွက် method တွေ ချိတ်ဆက်တယ်။

```go
type Note struct {
    ID    string `json:"id"`     // struct tag: the JSON key name
    Title string `json:"title"`
    Done  bool   `json:"done"`
}
// Method with a POINTER receiver: it can change the note.
func (n *Note) MarkDone() {
    n.Done = true
}
// Method with a VALUE receiver: it gets a copy, it only reads.
func (n Note) IsEmpty() bool {
    return n.Title == ""
}
```

`(n *Note)` က receiver ဖြစ်ပါတယ်။ Dart မှာ method ထဲက `this` သဘောနဲ့ ဆင်တူပါတယ်။

### Pointers in one minute

- `Note` က value ဖြစ်တယ်။ Function ကို pass လုပ်ရင် value copy ရတယ်။
- `*Note` က Note ကို ညွှန်းထားတဲ့ pointer ဖြစ်ပြီး အဲဒီ Note ကို ပြောင်းနိုင်တယ်။
- `&note` က address/pointer ရယူတယ်။ `*p` က pointer ညွှန်းထားတဲ့ value ကို access လုပ်တယ်။

```go
n := Note{Title: "buy milk"}
n.MarkDone()        // Go takes &n for you automatically
fmt.Println(n.Done) // true
func rename(n Note)  { n.Title = "x" } // changes a copy, caller sees nothing
func rename2(n *Note) { n.Title = "x" } // changes the caller's note
```

Struct ကို ပြောင်းရမယ်၊ အရွယ်အစားကြီးတယ်၊ mutex သို့မဟုတ် DB connection ကို ကိုင်ထားတယ်ဆိုရင် pointer receiver သုံးပါ။ Type တစ်ခုမှာ receiver ပုံစံတွေကို မလိုအပ်ဘဲ မရောသင့်ပါဘူး။

### Zero values

Variable တစ်ခုစီမှာ zero value ရှိပါတယ်။

| Type | Zero value |
|---|---|
| `int`, `float64` | `0` |
| `string` | `""` |
| `bool` | `false` |
| pointer, slice, map, interface, channel, func | `nil` |
| struct | Field တစ်ခုစီရဲ့ zero value |

JSON request မှာ `done` field မပို့ရင်လည်း plain `bool` က false ဖြစ်နေမယ်။ `false` ပို့တာနဲ့ မပို့တာ ကွဲချင်ရင် `Done *bool` သုံးနိုင်တယ်။ `nil` ဆို မပို့ထားတာလို့ ယူဆနိုင်ပါတယ် (explicit JSON null ကို ခွဲချင်ရင် ထပ်မံကိုင်တွယ်ရမယ်)။

### Short declaration and constructors

```go
var count int          // zero value, 0
name := "jake"         // := declares AND assigns, type is inferred
// No constructors in Go. The convention is a New function:
func NewStore() *Store {
    return &Store{notes: make(map[string]Note)}
}
```

`:=` က variable declare လုပ်ရင်း value assign လုပ်တယ်။ Type ကို infer လုပ်ပေးတယ်။ Go မှာ constructor keyword မရှိလို့ `NewStore()` လို function ကို convention အဖြစ် သုံးပါတယ်။

### Review rules

- State ပြောင်းရမယ့် method က value receiver သုံးနေရင် caller ရဲ့ value မပြောင်းနိုင်တဲ့ bug ဖြစ်နိုင်ပါတယ်။
- Map field ပါတဲ့ struct မှာ map ကို initialize မလုပ်ဘဲ write လုပ်ရင် panic ဖြစ်နိုင်ပါတယ်။
- PATCH မှာ field မပို့တာနဲ့ zero value ပို့တာကို ဘယ်လိုခွဲထားလဲ စစ်ပါ။

## Part 4 — Errors: the most important part of today

Fail ဖြစ်နိုင်တဲ့ Go function က အများအားဖြင့် နောက်ဆုံး return value အဖြစ် `error` ပြန်ပါတယ်။ ချက်ချင်းစစ်ပါ။

```go
note, err := store.Get(id)
if err != nil {
    return fmt.Errorf("get note %s: %w", id, err)
}
// only here is it safe to use note
```

`if err != nil` ကို နေရာတော်တော်များများမှာ တွေ့ရတာ ပုံမှန်ပါပဲ။ ဖုံးကွယ်ဖို့ မကြိုးစားပါနဲ့။

### Error တစ်ခုကို ဘယ်လိုကိုင်တွယ်မလဲ

1. Context ထည့်ပြီး return လုပ်ပါ။ `fmt.Errorf("load user %d: %w", id, err)` လိုမျိုး `%w` က မူရင်း error ကို wrap လုပ်ပေးပါတယ်။
2. Handle လုပ်ပါ။ ဥပမာ not found ကို HTTP 404 ပြောင်းတယ်။
3. လိုအပ်ရင် အပေါ်ဆုံး boundary (ဥပမာ HTTP handler) မှာ log လုပ်ပါ။ Layer တိုင်း log ထပ်မလုပ်ပါနဲ့။

Error ကို handle လုပ်မလား၊ caller ဆီ return လုပ်မလား ရှင်းရှင်းလင်းလင်း ဆုံးဖြတ်ပါ။ Error ကို မသိချင်ယောင် မဆောင်ပါနဲ့။

### Sentinel errors and errors.Is

**Sentinel error:** `ErrNotFound` လို package မှာ သတ်မှတ်ထားပြီး caller က အမှားအမျိုးအစားကို သိနိုင်တဲ့ error value ပါ။

```go
var ErrNotFound = errors.New("note not found") // package-level, public
func (s *Store) Get(id string) (Note, error) {
    n, ok := s.notes[id]
    if !ok {
        return Note{}, ErrNotFound
    }
    return n, nil
}
// In the handler:
n, err := s.store.Get(id)
if errors.Is(err, note.ErrNotFound) {   // works even after wrapping with %w
    http.Error(w, "not found", http.StatusNotFound)
    return
}
if err != nil {
    http.Error(w, "internal error", http.StatusInternalServerError)
    return
}
```

Error string တူမတူ compare မလုပ်ဘဲ `errors.Is` သုံးပါ။ Custom error type က field တွေကို ထုတ်သုံးချင်ရင် `errors.As` သုံးပါ။ `%w` နဲ့ wrap လုပ်ထားတဲ့ error ကိုလည်း `errors.Is` နဲ့ စစ်နိုင်ပါတယ်။

### panic is not for normal errors

`panic` က ပုံမှန် execution ကို ရပ်တန့်စေတယ်။ Recover မလုပ်ထားရင် program ရပ်သွားနိုင်ပါတယ်။ Bad request, missing row, timeout တွေက ပုံမှန်ကိုင်တွယ်ရမယ့် errors ဖြစ်လို့ panic မသုံးပါနဲ့။

### AI ရေးတတ်တဲ့ bad patterns

```go
result, _ := doThing()          // BAD: error thrown away with _
if err != nil {
    log.Println(err)            // BAD: logged but not returned,
}                               //      code keeps going with broken data
if err != nil {
    return err                  // WEAK: no context, log says only "EOF"
}
if err != nil {
    log.Fatal(err)              // BAD in a handler: kills the whole server
}
http.Error(w, err.Error(), 500) // BAD: leaks internal details (SQL, paths) to users
```

### Review rules

- Diff ထဲမှာ `, _ :=` နဲ့ `_ =` ရှာပါ။ Error ကို ignore လုပ်ထားတာတိုင်းမှာ အကြောင်းရင်းရှိရမယ်။
- `http.Error(...)` ရေးပြီး failure path မှာ ချက်ချင်း return လုပ်ရမယ်။ မဟုတ်ရင် code ဆက် run ပြီး response နှစ်ခါရေးနိုင်တယ်။
- Error identity ထိန်းထားဖို့ `%w` သုံးပါ။ `%v` နဲ့ format လုပ်တာ wrap မဟုတ်ပါဘူး။

## Part 5 — Interfaces: small and implicit

Interface ဆိုတာ လိုအပ်တဲ့ method signatures တွေ သတ်မှတ်ထားတာပါ။ Type တစ်ခုမှာ methods အားလုံး ရှိရင် `implements` မရေးဘဲ interface ကို satisfy လုပ်ပါတယ်။

```go
// Defined where it is USED (the handler), not where it is implemented.
type NoteStore interface {
    Get(id string) (note.Note, error)
    Save(n note.Note) error
}
// MemoryStore never mentions NoteStore, but it fits, so it works.
type MemoryStore struct { /* ... */ }
func (m *MemoryStore) Get(id string) (note.Note, error) { /* ... */ }
func (m *MemoryStore) Save(n note.Note) error        { /* ... */ }
type Handler struct {
    store NoteStore // can be MemoryStore today, PostgresStore tomorrow, a fake in tests
}
```

ဒါက Go မှာ dependency injection နဲ့ testing လုပ်တဲ့ပုံစံပါ။ Handler က concrete MemoryStore ကို တိုက်ရိုက်မမှီခိုဘဲ `NoteStore` interface ကိုသုံးတယ်။ Test မှာ fake store လဲထည့်နိုင်တယ်။

| Interface | Method | ဘာအတွက်လဲ |
|---|---|---|
| `error` | `Error() string` | Failure ကိုဖော်ပြတဲ့ value |
| `io.Reader` | `Read(p []byte) (int, error)` | File, HTTP body စတဲ့ byte ဖတ်နိုင်တဲ့ source |
| `io.Writer` | `Write(p []byte) (int, error)` | Bytes ရေးနိုင်တဲ့ destination |
| `http.Handler` | `ServeHTTP(w, r)` | HTTP request ကို handle လုပ်နိုင်တာ |
| `fmt.Stringer` | `String() string` | Type ကို string အဖြစ် ဖော်ပြပုံ |

**Consumer-owned interface:** Interface ကို implementation လုပ်တဲ့ package ထက် အဲဒီ behavior ကို လိုအပ်တဲ့ caller အနီးမှာ သတ်မှတ်တာပါ။ Caller က အမှန်တကယ်လိုတဲ့ methods တွေပဲ ထည့်နိုင်ပါတယ်။

“Accept interfaces, return structs.” ဆိုတဲ့ Go convention က function input အတွက် လိုအပ်သလောက် interface သေးသေးလေး ယူပြီး concrete type ပြန်ပေးဖို့ ဆိုလိုပါတယ်။

```go
// Good: works with a file, an HTTP body, a test string
func ParseNotes(r io.Reader) ([]Note, error)
// Too specific: only works with a real file
func ParseNotes(f *os.File) ([]Note, error)
```

`any` (အရင် `interface{}`) က type မရွေးလက်ခံတယ်။ Dart `dynamic` လို type-specific operations ကို အလိုအလျောက် မရဘဲ type စစ်ဖို့ လိုတတ်ပါတယ်။

### Review rules

- Methods 1–3 ခုပါတဲ့ interface က ပုံမှန်ပါ။ 10 ခုကျော်ဆို responsibility များနေသလား စစ်ပါ။
- Struct တိုင်းအတွက် အကြောင်းမရှိဘဲ interface ဆောက်စရာမလိုပါဘူး။
- `any` သုံးရတဲ့ အကြောင်းရင်းရှိရမယ်။ Concrete type သို့မဟုတ် generics က ပိုသင့်တော်နိုင်ပါတယ်။

## Part 6 — Slices, maps and nil traps

### Slices

Slice ဆိုတာ grow လုပ်နိုင်တဲ့ list ပါ။ Internally shared backing array ကို ညွှန်းနိုင်ပါတယ်။

```go
notes := []Note{}                 // empty, not nil
notes = append(notes, n)          // ALWAYS reassign: append may return a new array
for i, n := range notes {          // i = index, n = a COPY of the item
    fmt.Println(i, n.Title)
}
first2 := notes[0:2]               // shares memory with notes!
```

- `append` က backing array အသစ် return လုပ်နိုင်တာကြောင့် ရလဒ်ကို ပြန် assign လုပ်ပါ။
- `for _, n := range notes` ထဲက `n` က element value copy ဖြစ်ပါတယ်။ `n.Done = true` နဲ့ မူရင်း slice element မပြောင်းပါဘူး။ `notes[i].Done = true` သုံးပါ။
- Sub-slice တွေက backing array တူနိုင်လို့ `first2[0]` ကို ပြောင်းရင် `notes[0]` ပါ ပြောင်းနိုင်ပါတယ်။

### Maps

Map က key-value collection ပါ။

```go
m := make(map[string]Note)   // must create with make or a literal
m["a"] = n
n, ok := m["b"]              // "comma ok": ok is false if the key is missing
if !ok { /* not found */ }
delete(m, "a")
```

1. Nil map ကို ဖတ်လို့ရပေမယ့် write လုပ်ရင် panic ဖြစ်တယ်။ `make` သို့မဟုတ် literal နဲ့ initialize လုပ်ပါ။
2. မရှိတဲ့ key ကို ဖတ်ရင် zero value ရတယ်။ Missing ကို ခွဲချင်ရင် `n, ok := m[id]` သုံးပါ။
3. Map iteration order ကို အားမကိုးပါနဲ့။ API list မှာ order လိုရင် sort လုပ်ပါ။

### Concurrent access to maps

HTTP requests အများကြီး goroutines အဖြစ် တစ်ပြိုင်တည်း run နိုင်ပါတယ်။ Store မှာ map တစ်ခု share လုပ်ထားပြီး concurrent reads/writes ကို မထိန်းရင် data race သို့မဟုတ် fatal concurrent map error ဖြစ်နိုင်ပါတယ်။

**Mutex:** Shared data ကို တစ်ချိန်တည်း မလုံခြုံစွာ ပြောင်းမိတာ ကာကွယ်တဲ့ lock ပါ။ `RWMutex` က readers အများကြီးကို ခွင့်ပြုနိုင်ပေမယ့် writer ရှိချိန်မှာ exclusive access ရစေပါတယ်။

```go
type Store struct {
    mu    sync.RWMutex          // protects notes
    notes map[string]Note
}
func (s *Store) Save(n Note) {
    s.mu.Lock()
    defer s.mu.Unlock()
    s.notes[n.ID] = n
}
func (s *Store) Get(id string) (Note, bool) {
    s.mu.RLock()                // many readers at once are OK
    defer s.mu.RUnlock()
    n, ok := s.notes[id]
    return n, ok
}
```

### nil in JSON

Nil slice ကို JSON encode လုပ်ရင် `null` ဖြစ်တယ်။ Initialized empty slice ကို encode လုပ်ရင် `[]` ဖြစ်တယ်။ Mobile decoder အတွက် `notes := []Note{}` သို့မဟုတ် `make([]Note, 0)` သုံးပါ။

### Review rules

- Request အများကြီးက ပြောင်းနိုင်တဲ့ shared map/slice တိုင်းမှာ mutex သို့မဟုတ် safe concurrency design ရှိရမယ်။
- `sync.Mutex` ပါတဲ့ struct ကို copy မလုပ်ပါနဲ့။ Pointer နဲ့ pass လုပ်ပါ။
- Range loop မှာ copy ကို ပြောင်းပြီး မူရင်း data ပြောင်းမယ်လို့ ထင်ထားတာ ရှာပါ။

## Part 7 — defer, context and goroutines

### defer — Function return ဖြစ်ချိန်မှာ run မယ့် code

```go
func readConfig(path string) ([]byte, error) {
    f, err := os.Open(path)
    if err != nil {
        return nil, fmt.Errorf("open config: %w", err)
    }
    defer f.Close()          // runs at the end, even on early return
    return io.ReadAll(f)
}
```

Resource ဖွင့်ပါ၊ error စစ်ပါ၊ ပိတ်ဖို့ `defer` ခေါ်ပါ။ `mu.Unlock()`, `rows.Close()`, `resp.Body.Close()`, `cancel()` တွေမှာလည်း ဒီ pattern သုံးတယ်။

Loop အတွင်း `defer` လုပ်ရင် iteration အဆုံးမှာ run တာ မဟုတ်ပါဘူး။ Function တစ်ခုလုံး return ဖြစ်မှ run တာကြောင့် file 10,000 ဖွင့်ထားမိနိုင်ပါတယ်။

### context.Context — Request က အလုပ်ဆက်မလိုတော့ရင် ရပ်နိုင်ဖို့

Context က cancellation signal နဲ့ deadline ကို သယ်ပေးတယ်။ Client connection ပြတ်သွားတာ သို့မဟုတ် deadline ပြည့်တာကြောင့် request cancel ဖြစ်လာရင် context-aware DB query လည်း ရပ်နိုင်သင့်တယ်။

```go
func (h *Handler) GetNote(w http.ResponseWriter, r *http.Request) {
    ctx := r.Context()                       // every request has one
    n, err := h.store.Get(ctx, r.PathValue("id"))
    // ...
}
// Calling another service: always set a timeout
ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
defer cancel()
```

**Deadline:** အလုပ်တစ်ခု အပြီးလုပ်ဖို့ သတ်မှတ်ထားတဲ့ နောက်ဆုံးအချိန်။ **Cancellation:** အလုပ်ကို ဆက်မလုပ်တော့ဖို့ signal ပို့တာပါ။ Context ကို pass လုပ်ရုံနဲ့ arbitrary code အားလုံး အလိုအလျောက် မရပ်ပါဘူး။ Called function က cancellation ကို honor လုပ်ရပါတယ်။

`ctx` ကို ပုံမှန်အားဖြင့် first parameter ထားပါ။ Struct ထဲ request context မသိမ်းပါနဲ့။ Request အလယ်မှာ `context.Background()` အသစ်ဆောက်ပြီး cancellation မဖြတ်ပစ်ပါနဲ့။

### Goroutines — Concurrent execution

```go
go sendEmail(user)  // starts in the background, returns immediately
```

Goroutine စဖို့ `go` keyword တစ်ခုပဲလိုပေမယ့် ဘယ်လိုအဆုံးသတ်မလဲက ခက်ပါတယ်။

PR မှာ `go` keyword တွေ့တိုင်း မေးရန်:

1. ဘယ်အချိန် အဆုံးသတ်မလဲ။ Timeout မရှိတဲ့ network/channel wait က goroutine leak ဖြစ်နိုင်တယ်။
2. Error ကို ဘယ်သူသိမလဲ။ Goroutine ထဲက error ကို caller ဆီ ပို့ဖို့ နည်းလမ်းလိုတယ်။
3. Shared data သုံးသလား။ Mutex, channel သို့မဟုတ် safe design လိုနိုင်တယ်။
4. Panic ဖြစ်နိုင်သလား။ Unrecovered panic က program ကို ရပ်စေနိုင်တယ်။

**Goroutine leak:** မပြီးဆုံးနိုင်တော့တဲ့ goroutine က memory/resource တွေ ဆက်ကိုင်ထားတာပါ။

Default `http.Get(url)` client မှာ overall timeout မသတ်မှတ်ထားပါဘူး။ `&http.Client{Timeout: 5 * time.Second}` လို timeout ပါတဲ့ client သုံးပါ။

### Review rules

- `context.WithTimeout` သို့မဟုတ် `WithCancel` နောက်မှာ သင့်တော်တဲ့ `cancel()` cleanup ရှိပါစေ (ဥပမာ `defer cancel()`)။
- Handler ထဲက goroutine တိုင်းအတွက် အပေါ်က မေးခွန်းလေးခု ဖြေနိုင်ရမယ်။
- `go test -race ./...` run လုပ်ပါ။ Race detector က စမ်းသပ်မှုမှာ တကယ်ဖြစ်လာတဲ့ shared-memory race တွေကို ရှာပေးတယ်။

## Part 8 — Let the tools review first, then you

Machine က ရှာပေးနိုင်တာကို အရင်ရှာခိုင်းပါ။ ပြီးမှ ကိုယ်တိုင် behavior review လုပ်ပါ။

| Command | ဘာရှာပေးလဲ | ဘယ်အချိန် |
|---|---|---|
| `gofmt -l .` | Formatting | Always |
| `go vet ./...` | Copied locks, wrong Printf args, suspicious code | Always |
| `staticcheck ./...` | Unused code, deprecated calls, common mistakes | Always |
| `go test ./...` | Test failures | Always |
| `go test -race ./...` | Data races | Servers မှာ အမြဲစစ် |

Staticcheck install: `go install honnef.co/go/tools/cmd/staticcheck@latest`.

### Go test example

```go
// file: store_test.go, same folder as store.go
func TestStore_GetMissing(t *testing.T) {
    s := NewStore()
    _, err := s.Get("nope")
    if !errors.Is(err, ErrNotFound) {
        t.Fatalf("want ErrNotFound, got %v", err)
    }
}
```

Test name က `Test` နဲ့စပြီး `t *testing.T` လက်ခံတယ်။ `_test.go` file မှာ ရေးတယ်။ Table-driven test ဆိုတာ test cases list တစ်ခုကို loop ပတ်ပြီး တစ်ခုချင်း စမ်းတဲ့ pattern ပါ။

## Day 1 review checklist

- [ ] `gofmt`, `go vet`, `staticcheck`, `go test -race` pass ဖြစ်တယ်။
- [ ] Error တိုင်း handle သို့မဟုတ် context နဲ့ wrap/return လုပ်တယ်။ Ignore လုပ်ရင် အကြောင်းပြချက်ရှိတယ်။
- [ ] `http.Error` နောက်မှာ return ရှိတယ်။ Internal error text မပေါက်ကြားဘူး။
- [ ] Request code ထဲ `panic` သို့မဟုတ် `log.Fatal` မသုံးဘူး။
- [ ] Shared maps/slices ကို concurrency-safe design နဲ့ ကာကွယ်ထားတယ်။
- [ ] State ပြောင်းရမယ့် methods မှာ pointer receivers သုံးတယ်။
- [ ] Map write မတိုင်ခင် initialize လုပ်တယ်။ Missing key အတွက် `, ok` စစ်တယ်။
- [ ] ဖွင့်ထားတဲ့ resources တွေကို close လုပ်တယ်။
- [ ] Context ကို အောက် layers တွေဆီ pass လုပ်ပြီး timeout cancellation cleanup ရှိတယ်။
- [ ] Goroutine တိုင်းမှာ အဆုံးသတ်မယ့်နည်း၊ error path နဲ့ data safety ရှိတယ်။
- [ ] လိုအပ်တဲ့ names တွေပဲ export လုပ်တယ်။ Vague `utils` package မဆောက်ဘူး။
- [ ] Interfaces သေးငယ်ပြီး သုံးရတဲ့အကြောင်းရင်းရှိတယ်။

AI က code မြန်မြန်ရေးပေးနိုင်ပေမယ့် common bugs တွေလည်း ပါလာနိုင်ပါတယ်။ Senior reviewer တစ်ယောက်ရဲ့ value က typing speed တစ်ခုတည်း မဟုတ်ဘဲ code ကို သေချာဆုံးဖြတ်နိုင်တာပါ။

## Practical assignment — 2 hours

AI နဲ့ tiny Notes API ဆောက်ပြီး ပြန် review လုပ်ပါ။ ပြီးရင် ရည်ရွယ်ချက်ရှိရှိ bug ထည့်ထားတဲ့ file ကို ကိုယ်တိုင်ရှာပါ။

| Step | Time | Output |
|---|---|---|
| 1. Build with AI | 25 min | Running notes API |
| 2. Review AI code | 25 min | `REVIEW.md` findings |
| 3. Bug hunt, no AI | 35 min | Bug list |
| 4. Fix and prove | 25 min | Fixed file + 2 tests, race clean |
| 5. Compare AI review | 10 min | Lessons 5 ခု |

### Step 1 — Build with AI (25 min)

1. Folder တစ်ခုဆောက်ပြီး `go mod init github.com/<you>/notes-api` run ပါ။
2. AI ကို မူရင်း prompt ပေးပါ။

```text
Write a small Go 1.23 HTTP API using only the standard library (net/http, 
encoding/json, log/slog).
In-memory store for notes {id, title, done}. Endpoints:
POST /notes, GET /notes, GET /notes/{id}, PATCH /notes/{id}, DELETE 
/notes/{id}.
Layout: cmd/api/main.go and internal/note/ (note.go, store.go, handler.go).
Return JSON. 404 for missing notes, 400 for bad input.
```

3. `go run ./cmd/api` နဲ့ run ပါ။
4. curl နဲ့ စမ်းပါ။

```bash
curl -i -X POST localhost:8080/notes -d '{"title":"buy milk"}'
curl -i localhost:8080/notes
curl -i localhost:8080/notes/does-not-exist
curl -i -X POST localhost:8080/notes -d 'not json'
```

လောလောဆယ် bug တွေ့လည်း မပြင်သေးဘဲ run လို့ရအောင် အရင်လုပ်ပါ။

### Step 2 — Review your AI's code (25 min)

1. `gofmt -l .`, `go vet ./...`, `staticcheck ./...` run ပြီး output မှတ်ပါ။
2. Checklist 12 ချက်ကို file တစ်ခုချင်းမဟုတ်ဘဲ rule တစ်ခုချင်းစီနဲ့ project တစ်ခုလုံးမှာ စစ်ပါ။
3. `REVIEW.md` ထဲမှာ `file:line`, ဘာမှားလဲ၊ ဘာကြောင့်အရေးကြီးလဲ၊ ဘယ်လိုပြင်မလဲ ရေးပါ။ ဥပမာ `store.go:14` — map မှာ mutex မရှိ၊ concurrent POST နှစ်ခု server crash ဖြစ်စေနိုင်၊ `sync.RWMutex` ထည့်ရန်။
4. ပြဿနာမတွေ့တဲ့ checklist point မှာလည်း ဘာကြောင့် OK လဲ ရေးပါ။

### Step 3 — Bug hunt without AI (35 min)

အောက်က code ကို folder အသစ်ထဲ `main.go` အဖြစ် copy လုပ်ပါ။ `go mod init bughunt` run ပါ။ မူရင်း lesson မှာ ဒီ code က compile လုပ်နိုင်ပေမယ့် အနည်းဆုံး bug 10 ခုရှိတယ်လို့ ဖော်ပြထားပါတယ်။ Tools pass ဖြစ်ရုံနဲ့ correctness သက်သေမပြနိုင်ပါဘူး။

Checklist နဲ့ Go Playground သုံးပြီး AI မသုံးဘဲ bug ရှာပါ။ `REVIEW.md` မှာ Step 2 ပုံစံနဲ့ ရေးပါ။ Answer key မကြည့်ခင် 7 ခု သို့မဟုတ် ပိုရှာနိုင်ရင် ကောင်းပါတယ်။

```go
package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strconv"
)

type Note struct {
	ID    string `json:"id"`
	Title string `json:"title"`
	Done  bool   `json:"done"`
}
type Store struct {
	notes  map[string]Note
	nextID int
}

var store = &Store{}

func (s Store) Save(n Note) Note {
	s.nextID++
	n.ID = strconv.Itoa(s.nextID)
	s.notes[n.ID] = n
	return n
}
func (s *Store) Get(id string) Note {
	return s.notes[id]
}
func (s *Store) List() []Note {
	var out []Note
	for _, n := range s.notes {
		out = append(out, n)
	}
	return out
}
func (s *Store) CompleteAll() {
	for _, n := range s.notes {
		n.Done = true
	}
}
func createNote(w http.ResponseWriter, r *http.Request) {
	var n Note
	_ = json.NewDecoder(r.Body).Decode(&n)
	if n.Title == "" {
		http.Error(w, "title is required", http.StatusBadRequest)
	}
	saved := store.Save(n)
	go http.Get("https://hooks.example.com/note-created?id=" + saved.ID)
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(saved)
}
func getNote(w http.ResponseWriter, r *http.Request) {
	n := store.Get(r.PathValue("id"))
	json.NewEncoder(w).Encode(n)
}
func listNotes(w http.ResponseWriter, r *http.Request) {
	json.NewEncoder(w).Encode(store.List())
}
func completeAll(w http.ResponseWriter, r *http.Request) {
	store.CompleteAll()
	w.WriteHeader(http.StatusNoContent)
}
func importNotes(w http.ResponseWriter, r *http.Request) {
	var notes []Note
	if err := json.NewDecoder(r.Body).Decode(&notes); err != nil {
		log.Fatal(err)
	}
	for _, n := range notes {
		store.Save(n)
	}
	fmt.Fprintf(w, "imported %d notes", len(notes))
}
func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("POST /notes", createNote)
	mux.HandleFunc("GET /notes", listNotes)
	mux.HandleFunc("GET /notes/{id}", getNote)
	mux.HandleFunc("POST /notes/complete-all", completeAll)
	mux.HandleFunc("POST /notes/import", importNotes)
	log.Println("listening on :8080")
	log.Fatal(http.ListenAndServe(":8080", mux))
}
```

**Hint (20 min ကြာမှကြည့်ရန်):** Store initialize လုပ်ပုံ၊ method receiver တွေ၊ `http.Error` နောက်က control flow နဲ့ request အများကြီး `store.notes` ကို access လုပ်နိုင်ပုံကို စစ်ပါ။

### Step 4 — Fix and prove it (25 min)

1. တွေ့ထားတဲ့ bug အားလုံး ပြင်ပါ။ AI သုံးနိုင်ပေမယ့် change တစ်ခုစီကို နားလည်ပြီးမှ လက်ခံပါ။
2. `main_test.go` မှာ `net/http/httptest` သုံးပြီး test နှစ်ခုရေးပါ။
   - Note နှစ်ခု create လုပ်ရင် ID နှစ်ခု မတူရမယ်။
   - မရှိတဲ့ note ကို GET လုပ်ရင် 404 ရရမယ်။
3. `go vet ./...` နဲ့ `go test -race ./...` run ပါ။
4. Bonus — Goroutines 50 ခုက POST 50 ခု ပို့တဲ့ test ရေးပြီး မူရင်း version နဲ့ fixed version ကို race detector နဲ့ စမ်းပါ။

### Step 5 — Compare with an AI reviewer (10 min)

မူရင်း buggy file ကို AI ဆီပို့ပြီး “Review this Go code as a strict senior backend engineer. List every bug with severity.” လို့ မေးပါ။ ကိုယ်ရှာထားတာ၊ AI ရှာထားတာနဲ့ answer key တိုက်စစ်ပါ။ ကိုယ်လွတ်သွားတာ၊ AI လွတ်သွားတာ၊ နောက်ကစပြီး အမြဲစစ်မယ့် rule စတဲ့ lessons 5 ကြောင်းရေးပါ။

### Done checklist

- [ ] Go 1.23+ နဲ့ staticcheck install ပြီးပြီ။
- [ ] Notes API run ပြီး curl 4 ခု စမ်းပြီးပြီ။
- [ ] `REVIEW.md` မှာ checklist 12 ချက်အတွက် findings ရှိတယ်။
- [ ] Answer key မကြည့်ခင် bug 7 ခုအထက် ရှာနိုင်တယ်။
- [ ] Fixed file က `go vet ./...` နဲ့ `go test -race ./...` pass ဖြစ်တယ်။
- [ ] httptest tests နှစ်ခုရေးပြီး pass ဖြစ်တယ်။
- [ ] Lessons 5 ခု မှတ်ထားတယ်။
- [ ] Mutex မရှိတဲ့ shared map က Go server ကို ဘာကြောင့် crash ဖြစ်စေနိုင်လဲ တစ်မိနစ်အတွင်း ရှင်းပြနိုင်တယ်။

## Answer key — Step 3 ပြီးမှဖတ်ရန်

| # | Where | Bug | ဘာကြောင့်အရေးကြီးလဲ | Fix |
|---|---|---|---|---|
| 1 | `var store = &Store{}` | Map မဆောက်ထား | ပထမ POST မှာ nil map write panic ဖြစ်တယ် | `NewStore()` မှာ `make(map[string]Note)` |
| 2 | `func (s Store) Save` | Value receiver | `nextID++` က copy ကိုပဲ ပြောင်းလို့ ID ထပ်နိုင် | `func (s *Store) Save` |
| 3 | Store | Map မှာ mutex မရှိ | Concurrent access က race / fatal error ဖြစ်နိုင် | `sync.RWMutex` ထည့်ပြီး reads/writes အားလုံး protect လုပ် |
| 4 | createNote | Decode error ignore | Bad JSON ကို empty note လို သဘောထားမိ | Error စစ်၊ 400 ပြန် |
| 5 | createNote | `http.Error` နောက် return မရှိ | Invalid note save ပြီး response ထပ်ရေးနိုင် | return ထည့် |
| 6 | `go http.Get(...)` | Default client timeout မရှိ၊ error ignore၊ body မပိတ် | Slow webhook ကြောင့် goroutine/connection leak ဖြစ်နိုင် | Timeout ပါတဲ့ client၊ error စစ်၊ `defer resp.Body.Close()` |
| 7 | getNote | Missing key ကို zero value ပြန် | 404 မဟုတ်ဘဲ ID အလွတ်နဲ့ 200 ရတယ် | `n, ok` စစ်ပြီး `ErrNotFound` return |
| 8 | List | Nil slice၊ map order မတည်ငြိမ် | `null` ပြန်တာ mobile decoder ပြဿနာ ဖြစ်နိုင် | `make([]Note, 0, len(s.notes))` နဲ့ sort |
| 9 | CompleteAll | range value copy | Note တစ်ခုမှ done မဖြစ် | `n.Done = true; s.notes[id] = n` |
| 10 | importNotes | Handler ထဲ `log.Fatal` | Bad request တစ်ခုကြောင့် server တစ်ခုလုံး ရပ်နိုင် | 400 နဲ့ return |
| 11 | Encode calls | Error ignore၊ Content-Type မသတ်မှတ် | Client JSON parse မလုပ်နိုင်တာ ဖြစ်နိုင် | `Content-Type: application/json`; encode errors log လုပ် |
| 12 | Global store | Package-level hidden state | Test လုပ်ရခက်၊ dependency ဖုံးနေ | Handler struct ထဲ store inject လုပ် |

Bug 1, 2, 3, 5 နဲ့ 10 ကို ရှာနိုင်ရင် outage ဖြစ်စေနိုင်တဲ့ အရေးကြီးတဲ့ပြဿနာတွေကို ဖမ်းနိုင်ပြီ ဖြစ်ပါတယ်။

**Next: Day 2 — API Design That Mobile Apps Love to Use.**
