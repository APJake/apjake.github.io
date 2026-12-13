---
title: "Go Essentials for Reading and Reviewing Code"
---

## How to use today

Today's goal: you can open any Go file an AI writes and say "this is fine" or "this is wrong, because...". You will not memorize syntax. You will learn the 20% of Go that shows up in 80% of backend code, and the traps that a senior catches in review.

| Block | Time | What you do |
| --- | --- | --- |
| Reading | 60 min | Parts 1 to 8 below. About 7 minutes per part. Read the code, do not skip it. |
| Break | 10 min | Walk away. |
| Practical | 2 hours | The assignment at the end: build a tiny API with AI, then review a buggy file. |

Before you start reading, install Go so you can try things while you read (5 minutes):

1. Install Go 1.23 or newer from go.dev/dl, or `brew install go` on a Mac.

2. Run `go version` in a terminal. You should see `go1.23` or higher.

3. In VS Code, install the official Go extension. Accept when it asks to install tools (gopls, staticcheck).

4. Bookmark go.dev/play. It runs Go in the browser. Use it to test any small question in 10 seconds.

How I teach: each part ends with Review rule lines. Those are the things I check when I review a junior's PR. Copy them into your own notes. By day 14 they become your review checklist.

## Part 1. The Go mindset (coming from Swift or Kotlin)

Go is a small, boring language on purpose. Boring is good on a server: anyone on the team can read anyone's code at 3 a.m. during an outage.

What feels different from mobile:

| You know (Swift / Kotlin) | Go does it like this |
| --- | --- |
| Classes and inheritance | Structs + methods. No inheritance. You combine small pieces. |
| throws / exceptions | Errors are normal return values. You check them every time. |
| Optionals ( String? ) | No optionals. Every type has a "zero value" ( "" , 0 , false , nil ). |
| Protocols / interfaces you declare | Interfaces are satisfied automatically. No implements keyword. |
| async/await, coroutines | Goroutines and channels. Very cheap, very easy to misuse. |
| Many ways to do one thing | Usually one obvious way. gofmt even fixes the formatting for you. |
| UI state, one user | A server handles thousands of users at the same time. Shared data is dangerous. |

The last row is the big one. On a phone, one person uses your code. On a server, 5,000 requests can run your function at the same moment. Most senior review comments come from that fact.

What a senior reads first in any Go PR:

1. Errors. Is every error checked? Does the message say what failed?

2. Shared state. Is any map, slice or variable touched by many requests at once?

3. Resources. Is every opened thing (file, DB rows, HTTP body) closed?

4. Timeouts. Can anything wait forever?

5. Naming and size. Can I understand this function in 30 seconds?

Review rule: when AI code looks clever, ask "what is the boring version?" In Go, the boring version is usually correct.

## Part 2. How a Go project is laid out

A module is your whole project. It has one `go.mod` file at the root. A package is one folder.

Every `.go` file in a folder has the same `package` name on line 1.

```text
// go.mod
module github.com/jake/notes-api
go 1.23
require github.com/google/uuid v1.6.0
```

A typical small service looks like this:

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

Four rules you must know to read any file:

1. `package main` + `func main()` is the entry point. Like `@main` in Swift. There is only one per program.

2. Capital letter = public. `CreateNote` can be used from other packages. `createNote` cannot. There are no `public` or `private` keywords. This is the most common thing juniors miss.

3. `internal/` folders can only be imported by code inside the same module. Good for hiding things.

4. Imports are full paths. `import "github.com/jake/notes-api/internal/note"`, then you call `note.New()`. The last part of the path is the name you use.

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

Useful commands:

| Command | What it does |
| --- | --- |
| go mod init github.com/you/app | Creates go.mod. Run once. |
| go mod tidy | Adds missing and removes unused dependencies. |
| go run ./cmd/api | Builds and runs. |
| go build ./... | Compiles everything. ./... means "this folder and all below". |
| go test ./... | Runs all tests. |

Review rules:

- A file over ~500 lines, or a package called `utils`, `common` or `helpers`, is a smell. Ask what it really is about.

- Unused imports and unused variables do not compile in Go. If AI code compiles, at least that is clean.

- New dependency in `go.mod`? Ask: does the standard library already do this? It often does (HTTP, JSON, logging with `log/slog`).

## Part 3. Types: structs, methods, pointers, zero values

Go has no classes. You make a struct (data) and attach methods (functions) to it.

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

The `(n *Note)` part is the receiver. Think of it as `self`.

### Pointers in one minute

- `Note` is a value. Passing it to a function copies it (like a Swift `struct`).

- `*Note` is a pointer to a note. Passing it shares the same note (like a Swift `class` reference).

- `&note` gives you a pointer. `*p` follows a pointer.

```go
n := Note{Title: "buy milk"}
n.MarkDone()        // Go takes &n for you automatically
fmt.Println(n.Done) // true
func rename(n Note)  { n.Title = "x" } // changes a copy, caller sees nothing
func rename2(n *Note) { n.Title = "x" } // changes the caller's note
```

When to use a pointer receiver: if the method changes the struct, or the struct is big, or it holds a mutex or DB connection. If one method on a type uses a pointer receiver, make all of them pointers. Mixing is a review comment.

### Zero values (Go's answer to optionals)

Every variable starts at its zero value. Nothing is ever "uninitialized".

| Type | Zero value |
| --- | --- |
| int , float64 | 0 |

| Type | Zero value |
| --- | --- |
| string | "" |
| bool | false |
| pointer, slice, map, interface, channel, func | nil |
| struct | every field at its zero value |

This is handy, but it hides bugs. If a JSON request has no `"done"` field, `Done` is just `false`. You cannot tell "missing" from "false". When that matters, use a pointer: `Done` `*bool`. Then `nil` means missing.

### Short declaration and constructors

```go
var count int          // zero value, 0
name := "jake"         // := declares AND assigns, type is inferred
// No constructors in Go. The convention is a New function:
func NewStore() *Store {
    return &Store{notes: make(map[string]Note)}
}
```

Review rules:

- A method that should change state but has a value receiver is a silent bug. The change is lost.

- A struct with a map field built without a `New` function will panic on first write (Part 6 explains why).

- PATCH requests: check how the code tells "field not sent" from "field set to zero".

## Part 4. Errors: the most important part of today

In Go, a function that can fail returns an `error` as its last value. You check it right away.

Every time.

```go
note, err := store.Get(id)
if err != nil {
    return fmt.Errorf("get note %s: %w", id, err)
}
// only here is it safe to use note
```

You will see `if err != nil` everywhere. That is normal. Do not try to hide it.

### Three things to do with an error

1. Return it with context. `fmt.Errorf("load user %d: %w", id, err)`. The `%w` wraps the original error so callers can still inspect it. Add what you were doing, not "error occurred".

2. Handle it. For example, "not found" becomes HTTP 404.

3. Log it. Only at the top (usually the HTTP handler). Not at every level, or one failure prints 5 log lines.

The rule: handle it OR return it, never both and never neither.

### Sentinel errors and errors.Is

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

Use `errors.Is` to compare. Never compare error strings (`err.Error() == "not` `found"`). Use `errors.As` when you need a field from a custom error type.

### panic is not for normal errors

`panic` crashes the program, like a Swift `fatalError`. In a server, use it only for "this can never happen" programmer bugs at startup. A bad request, a missing row, a timeout: these are errors, not panics.

### The bad patterns AI often writes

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

Review rules:

- Search the diff for `_ =` and `, _ :=`. Every ignored error needs a reason.

- After `http.Error(...)` there must be a `return`. Without it the handler keeps running and writes twice.

- Wrap with `%w`, not `%v`, or `errors.Is` stops working.

## Part 5. Interfaces: small and implicit

An interface is a list of methods. Any type that has those methods satisfies it automatically. No `implements`, no `: Protocol`.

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

Why you care: this is how Go does dependency injection and testing. In tests you pass a tiny fake store. No mocking framework needed.

The interfaces you will see every day from the standard library:

| Interface | Method | Means |
| --- | --- | --- |
| error | Error() string | Anything that describes a failure |
| io.Reader | Read(p []byte) (int, error) | Something you can read bytes from (file, HTTP body) |
| io.Writer | Write(p []byte) (int, error) | Something you can write bytes to |
| http.Handler | ServeHTTP(w, r) | Something that answers HTTP requests |
| fmt.Stringer | String() string | How a type prints itself |

The senior proverb: "Accept interfaces, return structs." Functions take the smallest interface they need, and return the real concrete type.

```go
// Good: works with a file, an HTTP body, a test string
func ParseNotes(r io.Reader) ([]Note, error)
// Too specific: only works with a real file
func ParseNotes(f *os.File) ([]Note, error)
```

`any` (old name `interface{}`) means "any type at all". It throws away type safety, like `Any` in Swift.

Review rules:

- An interface with 1 to 3 methods is normal. One with 10+ methods is usually a mistake.

- AI likes to create an interface for every struct "for testability". If there is only one implementation and no test fake, delete the interface.

- `any` in a function signature needs a good reason. Generics or a real type are usually better.

## Part 6. Slices, maps and nil traps

### Slices (Go's arrays)

A slice is a growable list: `[]Note`. Under the hood it is a small header that points to a shared array.

```go
notes := []Note{}                 // empty, not nil
notes = append(notes, n)          // ALWAYS reassign: append may return a new array
for i, n := range notes {          // i = index, n = a COPY of the item
    fmt.Println(i, n.Title)
}
first2 := notes[0:2]               // shares memory with notes!
```

Two traps:

1. `range` gives you a copy. `for _, n := range notes { n.Done = true }` changes nothing. Use the index: `notes[i].Done = true`.

2. Sub-slices share memory. Changing `first2[0]` also changes `notes[0]`. Surprising if you came from Swift, where arrays copy.

### Maps (Go's dictionaries)

```go
m := make(map[string]Note)   // must create with make or a literal
m["a"] = n
n, ok := m["b"]              // "comma ok": ok is false if the key is missing
if !ok { /* not found */ }
delete(m, "a")
```

Three traps:

1. A nil map panics on write. `var m map[string]Note` then `m["a"] = n` crashes.

- Reading a nil map is fine, which makes the bug sneaky.

2. Missing key returns the zero value, not an error. `m["nope"]` gives an empty `Note`.

- Always use `, ok` when "missing" matters.

3. Map order is random. Ranging over a map gives a different order each run. If the API response must be sorted, sort it.

### The big one: maps are not safe for concurrent use

Every HTTP request in Go runs in its own goroutine. So a map inside your store is touched by many requests at once. Two writes at the same time = `fatal error: concurrent map` `writes` and the whole server dies.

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

A nil slice encodes as `null`. An empty slice encodes as `[]`. Your mobile client probably wants `[]`. Start lists with `notes := []Note{}` or `make([]Note, 0)`.

Review rules:

- Any map or slice on a struct that lives longer than one request needs a mutex (or another safe design). This is the number one crash in junior Go servers.

- A struct holding a `sync.Mutex` must be passed by pointer. Copying it copies the lock, and `go vet` will warn you.

- Look for `for _, x := range` loops that try to change `x`.

## Part 7. defer, context and goroutines (just enough)

You will go deep on concurrency later in the plan. Today you only need to recognize these three and spot the obvious mistakes.

### defer: "run this when the function returns"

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

Pattern: open something, check the error, then `defer` the close on the next line. Same for `mu.Unlock()`, `rows.Close()`, `resp.Body.Close()`, `cancel()`.

Trap: `defer` inside a loop waits until the function ends, not the loop iteration. Opening 10,000 files in a loop with `defer f.Close()` keeps all 10,000 open.

### context.Context: "stop when nobody cares anymore"

A `context.Context` carries a deadline and a cancel signal. When the mobile user closes the app, the request's context is cancelled, and your DB query should stop too.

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

Conventions: `ctx` is always the first parameter. Never store it in a struct. Pass the request's context down, do not create `context.Background()` in the middle of a request.

### Goroutines: "run this at the same time"

```go
go sendEmail(user)  // starts in the background, returns immediately
```

Starting one is one word. Stopping one correctly is the hard part. Questions for every `go` keyword in a PR:

1. How does it end? If it waits on a channel or network with no timeout, it can leak forever.

2. Who sees its error? Errors inside a goroutine are lost unless sent back somewhere.

3. Does it touch shared data? If yes, it needs a mutex or a channel.

4. Can it panic? A panic in any goroutine crashes the whole server.

Also: `http.Get(url)` with the default client has no timeout. Use `&http.Client{Timeout:` `5 * time.Second}`.

Review rules:

- Every `context.WithTimeout` or `WithCancel` must have `defer cancel()`.

- Every `go func()` in a handler needs answers to the 4 questions above. If the author cannot answer, block the PR.

- Run tests with `go test -race ./...`. The race detector finds shared-data bugs for you.

## Part 8. Let the tools review first, then you

A senior never spends human attention on what a machine can catch. Run these before you read a single line of AI code:

| Command | Catches | When |
| --- | --- | --- |
| gofmt -l . (or save in VS Code) | Formatting. Go has one style, no debates. | Always |
| go vet ./... | Real bugs: copied locks, wrong Printf args, unreachable code | Always |
| staticcheck ./... | Unused code, deprecated calls, common mistakes | Always |
| go test ./... | Broken behavior | Always |
| go test -race ./... | Two goroutines touching the same data | Always for servers |

Install staticcheck once: `go install honnef.co/go/tools/cmd/staticcheck@latest`.

A Go test, so you can read one:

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

Test names start with `Test`, take `t *testing.T`, and live in `_test.go` files. You will often see table-driven tests: a slice of cases and one loop. That is the Go standard.

### Your Day 1 review checklist

This is every review rule from today in one place. Use it in the assignment.

1. Tools pass: `gofmt`, `go vet`, `staticcheck`, `go test -race`.

2. No ignored errors (`_`). Every error is handled or returned with context (`%w`).

3. Every `http.Error` is followed by `return`. No internal error text sent to users.

4. No `panic` or `log.Fatal` inside request code.

5. Shared maps and slices are protected by a mutex.

6. Methods that change state use pointer receivers, consistently.

7. Maps are created with `make` before writes. Map lookups use `, ok` when missing matters.

8. Everything opened is closed with `defer` right after the error check.

9. Contexts are passed down, `ctx` first, with `defer cancel()` after every timeout.

10. Every `go` statement has a clear end, error path and data safety.

11. Names: exported only what other packages need. No `utils` packages.

12. Interfaces are small and exist for a reason.

The mindset: AI writes code fast, but it writes the average code from the internet, including its bugs. Your value as a senior is this checklist, not your typing speed.

## Practical assignment (2 hours)

You will do what you will do every day as a senior: let AI write code, then judge it. First you build a tiny notes API with AI. Then you review a file full of bugs that I wrote on purpose, the kind AI and juniors really produce.

| Step | Time | Output |
| --- | --- | --- |
| 1. Build with AI | 25 min | A running notes API |
| 2. Review your AI's code | 25 min | REVIEW.md with findings |
| 3. Bug hunt, no AI | 35 min | A list of bugs in the file below |
| 4. Fix and prove it | 25 min | Fixed file + 2 tests, -race clean |
| 5. Compare with AI reviewer | 10 min | 5 lessons in your notes |

### Step 1. Build with AI (25 min)

1. Make a folder and run `go mod init github.com/<you>/notes-api`.

2. Give your AI tool this prompt:

```text
Write a small Go 1.23 HTTP API using only the standard library (net/http, 
encoding/json, log/slog).
In-memory store for notes {id, title, done}. Endpoints:
POST /notes, GET /notes, GET /notes/{id}, PATCH /notes/{id}, DELETE 
/notes/{id}.
Layout: cmd/api/main.go and internal/note/ (note.go, store.go, handler.go).
Return JSON. 404 for missing notes, 400 for bad input.
```

3. Run it with `go run ./cmd/api`.

4. Test it with curl:

```bash
curl -i -X POST localhost:8080/notes -d '{"title":"buy milk"}'
curl -i localhost:8080/notes
curl -i localhost:8080/notes/does-not-exist
curl -i -X POST localhost:8080/notes -d 'not json'
```

Do not fix anything yet, even if you see problems. Just make it run.

### Step 2. Review your AI's code (25 min)

1. Run the tools: `gofmt -l .`, `go vet ./...`, `staticcheck ./...`. Write down what they say.

2. Walk the 12-point checklist from Part 8 against every file. One point at a time, not file by file.

3. Create `REVIEW.md`. For each finding write one line: file:line, what is wrong, why it matters, the fix. Example: `store.go:14, map has no mutex, two POSTs at once`

- `crash the server, add sync.RWMutex.`

4. If you find nothing for a checklist point, write "OK" and why. A reviewer who says

- "looks good" without reasons did not review.

### Step 3. Bug hunt, no AI (35 min)

Copy the file below into a new folder as `main.go` (run `go mod init bughunt` there). It compiles. `go vet` passes with zero warnings. It still has at least 10 real bugs. That is the lesson: tools catch some things, people catch the rest.

Find them with only your eyes, the checklist and go.dev/play. No AI. Write each one in `REVIEW.md` in the same format as Step 2. Find 7 or more and you are doing well for Day 1.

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

Hints, if you are stuck after 20 minutes: look at how the store variable is created and at the method receivers. Look at what happens after `http.Error`. Count how many requests can touch `store.notes` at the same time.

### Step 4. Fix and prove it (25 min)

1. Fix every bug you found. You may use AI now, but you must read and accept each change yourself.

2. Write two tests in `main_test.go` using `net/http/httptest`:

Creating two notes gives two different IDs.

`GET /notes/{id}` for a missing id returns 404.

3. Run `go vet ./...` and `go test -race ./...`. Both must pass.

4. Bonus: write a test that sends 50 POSTs from 50 goroutines. Run it with `-race` on the original file and watch it fail. Then on your fixed file and watch it pass.

### Step 5. Compare with an AI reviewer (10 min)

Paste the original buggy file into your AI with: "Review this Go code as a strict senior backend engineer. List every bug with severity." Compare its list with yours and with the answer key below. Write 5 lines in your notes: what you missed, what the AI missed, and one rule you will always check from now on.

### Done checklist

- Go installed, `go version` shows 1.23+, staticcheck installed

- Notes API from Step 1 runs and answers all 4 curl commands

- `REVIEW.md` has findings for all 12 checklist points on your AI's code

- Found 7+ bugs in the bug hunt file before looking at the answer key

- Fixed file passes `go vet ./...` and `go test -race ./...`

- Two httptest tests written and passing

- 5 lessons written in your notes

- You can explain, out loud in 1 minute, why a map without a mutex crashes a Go server

### Answer key (read only after Step 3)

| # | Where | Bug | Why it matters | Fix |
| --- | --- | --- | --- | --- |
| 1 | var store = &Store{} | Map never created | First POST panics with "assignment to entry in nil map" | &Store{notes: make(map[string]Note)} via a NewStore() |
| 2 | func (s Store) Save | Value receiver | nextID++ changes a copy, so every note gets ID "1" and overwrites the last one | func (s *Store) Save |
| 3 | Store | No mutex on the map | Two requests at once: "concurrent map writes", the whole server dies | Add sync.RWMutex , lock in every method |
| 4 | createNote | Decode error ignored with _ | Bad JSON is treated as an empty note | Check err , return 400 |
| 5 | createNote | No return after http.Error | Empty note is still saved and a second response is written | Add return |

| # | Where | Bug | Why it matters | Fix |
| --- | --- | --- | --- | --- |
| 6 | go http.Get(...) | Default client has no timeout, error ignored, body never closed | Slow webhook leaks goroutines and connections until the server runs out | Client with Timeout , check error, defer resp.Body.Close() |
| 7 | getNote | Missing key returns zero Note | Client gets 200 with {"id":""} instead of 404 | Use n, ok := s.notes[id] , return ErrNotFound |
| 8 | List | var out []Note is nil | Empty list returns null , mobile JSON parser may crash. Order is also random | out := make([]Note, 0, len(s.notes)) , then sort |
| 9 | CompleteAll | range gives copies | Nothing is ever marked done | n.Done = true; s.notes[id] = n |
| 10 | importNotes | log.Fatal in a handler | One bad request shuts down the server for everyone | Return 400 with http.Error and return |
| 11 | Encode calls | Errors ignored, no Content- Type | Minor: client may not parse as JSON | Set Content-Type: application/json , log encode errors |
| 12 | Global store | Package-level state | Hard to test, hidden dependency | Put the store in a Handler struct and inject it |

If you found 1, 2, 3, 5 and 10, you already think like a backend reviewer. Those five cause real outages.
