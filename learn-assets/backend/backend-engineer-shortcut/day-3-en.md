---
title: "Go Backend Architecture & Project Structure"
---

How a senior separates HTTP, business rules and storage so the API you designed yesterday stays clean as it grows.

#### TODAY’S GOAL

Open an AI-generated backend and know where every piece of code belongs, what depends on what, and what you would reject in review.

| Block | Time | What you do |
| --- | --- | --- |
| Read | 60 min | 8 parts. Read the code. |
| Break | 10 min | Walk away from the screen. |
| Quiz | 30 min | 30 questions + answer key. |
| Optional practice | 45 min | Refactor your Notes API without changing its contract. |

## Before you start

3 minutes · from Go syntax to API ownership to architecture

Day 1 taught you to read Go, catch errors, and spot unsafe shared state. Day 2 taught you to design the HTTP contract before code. Today you learn how to organize the implementation behind that contract.

#### THE PROBLEM WE ARE SOLVING

Your app calls `POST /v1/notes`. It works today. Six months later there is a web client, a background job, and a second database query. If the entire feature lives in one handler, each change risks breaking everything.

### Contents

| PART | TOPIC | MIN |
| --- | --- | --- |
| 1 | Think in responsibilities, not folders | 7 |
| 2 | The HTTP handler: translate, don’t decide | 8 |
| 3 | The service and domain: own the business rules | 8 |
| 4 | The repository: hide storage, preserve guarantees | 8 |
| 5 | Dependency injection and project structure | 8 |
| 6 | Follow a request from start to finish | 7 |
| 7 | Transactions, boundaries and production mistakes | 7 |
| 8 | Testing and reviewing architecture | 7 |
| | Architecture checklist + optional practice | 45 |
| ? | 30-question quiz + answer key | 30 |

#### YOUR ROLE WITH AI

AI can implement your design. You decide the boundaries: what each layer owns, which dependencies it may use, and which invariants must always hold. Ask AI to explain each boundary before generating code.

Examples use Go 1.23+ and the Notes API from Days 1–2. Code blocks are illustrative extracts; some omit imports, middleware or shared HTTP helpers. The optional exercise turns them into a running project.

## Think in responsibilities

Architecture is about the cost of change, not the number of folders.

Imagine a mobile screen that creates a note. You already understand UI, state management, repositories and API clients. The backend has a similar separation, but its business rules must be trusted: a modified mobile app can bypass any client-side validation.

```text
Handler (HTTP in/out) -> Service (Use case + rules)
    -> Repository (Read / write) -> Database (Durable data)
```

The arrows show runtime calls. The handler receives a request, the service decides what should happen, and the repository performs storage operations. Results and errors travel back. A database is infrastructure, not the place that decides every use case.

### What each layer owns

| LAYER | SHOULD CONTAIN | SHOULD NOT CONTAIN |
| --- | --- | --- |
| Handler | Routing, JSON DTOs, status codes, authentication context, mapping errors | SQL, pricing rules, transaction orchestration |
| Service / domain | Use cases, business decisions, invariants, resource access policy | HTTP response writers, JSON decoding, SQL details |
| Repository | Queries, persistence mapping, storage errors, atomic writes | HTTP status codes, UI responses, product policy |
| Composition root | Config, constructors, connection pools, routes, server startup | Per-request business rules |

#### MOBILE ANALOGY

A handler is like an adapter between the outside world and your use case. A service is closer to a domain use case, not a Flutter data-source class. A repository implementation is like your data adapter, except it writes to server storage.

## Responsibilities before folders

One package can have multiple responsibilities. Separate the behavior before you separate the files.

### Bad: a handler that does everything

```go
func (h *Handler) createNote(w http.ResponseWriter, r *http.Request) {
    // decode JSON, check title, check subscription, generate ID
    // INSERT INTO notes ...; calculate remaining note quota
    // send notification; format HTTP response
}
```

This handler mixes five reasons to change. A new policy affects HTTP code. A new transport (a worker or CLI) must copy the rule. Changing storage requires editing your public API adapter.

### Better: a use case you can call anywhere

```go
// HTTP adapter
n, err := h.service.Create(r.Context(), actorID, req.Title)
// A scheduled import could call the same use case:
n, err := service.Create(ctx, actorID, importedTitle)
```

Both callers use the same rules. They may use different inputs and outputs, but no caller is allowed to silently skip the business policy. The service is not a folder that simply forwards every method: it exists when there is useful orchestration or policy to own.

### Architecture levels: pick the simplest useful one

| STYLE | WHEN TO USE IT |
| --- | --- |
| Small feature package | One feature, few files, clear responsibilities. Start here. |
| Layered architecture | Handler / service / repository separation for growing services. |
| Clean / hexagonal principles | Separate core policy from external adapters where independent testing or multiple adapters pays off. |

#### REVIEW RULES

- Can you describe each component’s job in one sentence?

- A business rule should not need an HTTP request to be tested.

- Do not add empty layers merely to match a diagram.

## The HTTP handler

The handler is the transport adapter: it speaks HTTP, not business policy.

Yesterday you designed `POST /v1/notes`. Today its handler should translate the contract into a service call and translate the result back. The service must not know about HTTP.

### What a handler actually does

Read the trusted identity established by authentication middleware.

Decode the request safely and check the transport shape (JSON types, size, required format).

Call a use case using `r.Context()` and ordinary Go values.

Map known errors to Day 2 status codes and the shared problem response.

Map the result to a response DTO, set headers, and encode JSON.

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

#### TRAP: MASS ASSIGNMENT

Do not decode into `note.Note` or a database row. A caller could submit an owner ID or other internal field. A request DTO only exposes fields the client may send; a response DTO only exposes fields the client may receive.

## A thin create handler

Example in package notehttp; shared HTTP helpers are omitted for readability.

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

`actorFromContext` reads a verified identity, never a client-supplied user ID. `decodeJSON` limits the body and rejects invalid or trailing JSON. `writeJSON` sets the content type and handles encoding failures.

### Two kinds of validation

| QUESTION | OWNER |
| --- | --- |
| Is the body valid JSON? Is title a string? | Handler (transport) |
| Is the title acceptable under the product rules? | Service / domain (semantic) |
| Will a UNIQUE constraint be violated? | Repository / database (atomic enforcement) |

#### REVIEW RULES

- No SQL or DB access from the HTTP handler in this design.

- Return after writing an error; preserve the Day 2 API contract.

- Do not allow client-supplied identity to decide ownership.

## The service and domain

The service coordinates a use case. The domain owns business meaning.

A business rule describes what is allowed to happen, regardless of how a request arrives. For example, a note title must be non-blank, or a shipped order cannot be cancelled. These rules must not disappear when an HTTP endpoint becomes a background job.

### Domain vs application service

| CORE CONCEPT | EXAMPLE |
| --- | --- |
| Domain model / rule | A note has a title and an owner. A valid title is 1–200 characters after trimming. |
| Application service | Create a note: validate title, request storage for the authenticated owner, return the result. |
| Infrastructure | PostgreSQL generates the ID and timestamp, and saves the record. |
| Transport | The API exposes the saved note as JSON with status 201. |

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

The core model does not need JSON tags or database tags for this design. Count Unicode code points here because that is the chosen title rule; if product requirements define user-perceived characters or bytes, implement that rule instead.

#### REMEMBER

Small projects can keep `note.go` and `service.go` in one package. A separate domain package is optional, not a requirement.

## A service with a real purpose

Define the repository contract where it is used: inside package note.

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

`actorID` is a trusted identity supplied by an authenticated caller. A production service may take a typed actor and explicitly enforce additional permissions. The repository query is scoped to the actor; no unscoped note lookup followed by a forgotten access check.

#### REVIEW RULES

- Put durable product rules in the core, not just in the handler or client.

- A service returns values and Go errors; no `http.ResponseWriter`, HTTP status or JSON DTOs.

- A service should depend on the storage behavior it needs, not on a concrete SQL database.

## The repository

A repository is an adapter that makes storage operations available to the core.

From Day 1, you know interfaces let you replace an in-memory store with a database implementation. Today the interface has a stronger purpose: the service describes the behavior it needs, not how the database works.

### Avoid generic CRUD interfaces

```go
// WEAK: storage API tells the caller nothing about access policy.
type Store interface {
    Get(id string) (Note, error)
    Save(n Note) error
}
// BETTER for this use case: make the scope explicit.
GetForOwner(ctx context.Context, ownerID, id string) (Note, error)
```

A repository can use SQL, an in-memory map, or another storage service. It must still preserve the contract. A memory implementation that ignores ownership is not a useful fake for this feature.

### Repository responsibilities

Translate inputs into parameterized database operations and map returned data to `note.Note`.

Use request context in `QueryRowContext`, `QueryContext` and `ExecContext`. Close rows and check iteration errors when needed.

Convert known storage outcomes into meaningful core errors, e.g. `sql.ErrNoRows` to `note.ErrNotFound`.

Use constraints, conditional updates, and transactions for guarantees that must survive concurrent requests.

#### TRAP: PRETENDING DATA IS BUSINESS LOGIC

The service decides that only the owner may access a note. The repository enforces the scope in the SQL query. The database can enforce foreign keys, uniqueness and other invariants atomically. Separation does not mean security or correctness depends on only one layer.

## A PostgreSQL adapter

Example in internal/postgres; assumes a configured database and notes table.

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

The assertion checks at compile time that `*NoteRepo` satisfies the core interface. It requires `Insert` as well (not shown). Insert can use `INSERT ... RETURNING` to obtain database-generated ID and time. No `net/http` import is needed in this package.

### What should return from storage?

| Storage result | Core / handler meaning |
|---|---|
| `sql.ErrNoRows` | `note.ErrNotFound` → HTTP 404, including wrong owner |
| Known unique-constraint violation | Feature-specific conflict error → 409, where appropriate |
| Unknown database failure | Wrapped internal error → generic 500; log once |

#### REVIEW RULES

- No SQL string concatenation with user input.

- Keep database details out of HTTP responses.

- Verify owner scoping, context, and error conversion in each query.

## Project structure that grows

Go has no required folder architecture. Use package names that express responsibilities.

### Start small: a feature package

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

One package is enough for a tiny service. Go files in a folder share package scope; naming them `service.go` and `handler.go` does not enforce boundaries. Read imports and function signatures to see the real design.

### Grow into adapters when it pays off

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

#### GO CONVENTION

A self-contained server often keeps application packages in `internal/` and executable entry points in `cmd/`. These are conventions (except Go’s special import restriction for `internal`), not a mandatory Clean Architecture template.

## Dependency injection

Wire dependencies once at startup. The service should not construct its own database.

### Runtime calls vs source-code imports

```text
HTTP adapter --(calls service)--> Core service --(calls interface)--> Storage adapter --(executes storage)
```

Runtime flow goes left to right. Imports are different: both adapters import the core package, and the core does not import either adapter. The core owns the `Repository` interface; Go’s implicit satisfaction connects it to `NoteRepo`. The composition root imports all three.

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

Startup owns configuration, DB connectivity, logging, shutdown and HTTP server timeouts. `Create` and `Get` are the exported route methods. Authentication and server lifecycle code are intentionally omitted.

### Bad: hidden construction inside the use case

```go
func (s *Service) Create(ctx context.Context, title string) {
    db := openDatabase() // BAD: hidden config, pool per call
    // ...
}
```

#### REVIEW RULES

- Dependencies are explicit constructor arguments, not hidden globals.

- No import cycle, no core dependency on the HTTP or SQL adapter.

- Start with concrete types; add a small interface when a consumer needs it.

## Follow one request

Trace a real call before reviewing folders or naming conventions.

### POST /v1/notes — success path

| STEP | LAYER | WHAT HAPPENS |
| --- | --- | --- |
| 01 | Router + authentication | Match method/path; verify credentials; establish actor ID. |
| 02 | HTTP handler | Decode `{"title":" Buy milk "}`; obtain `r.Context()`. |
| 03 | Service / domain | Normalize title to "Buy milk"; reject if blank or too long. |
| 04 | Repository / database | Insert with trusted owner ID; return generated ID/time. |
| 05 | HTTP handler | Map the Note to a response DTO; send 201 and Location. |

### Example response

```http
HTTP/1.1 201 Created
Location: /v1/notes/n_91
Content-Type: application/json
{"id":"n_91","title":"Buy milk","done":false,
 "created_at":"2026-12-05T08:00:00Z"}
```

The public JSON response does not need to change when the DB adapter changes. The service does not produce HTTP 201. Only the handler knows how to serialize the result for this transport.

#### MOBILE PERSPECTIVE

A service is reusable by a CLI or a job because it accepts ordinary Go inputs and returns ordinary Go results. Those callers may choose different output formats.

## Follow the failures too

A useful architecture defines error flow, cancellation, and identity boundaries.

### Where a failure becomes an HTTP response

| FAILURE | WHERE DETECTED | PUBLIC RESULT |
| --- | --- | --- |
| Malformed JSON | Handler | 400 / invalid_json |
| Blank title | Domain / service | 400 / invalid_title |
| Missing credentials | Authentication middleware / handler | 401 / unauthenticated |
| Other user’s note | Owner-scoped repository query | 404 / note_not_found |
| Database outage | Repository returns error; handler logs | 500 / internal |

### Context must follow the request

```go
// GOOD: same cancellation and deadline through the chain.
ctx := r.Context()
n, err := h.service.Get(ctx, actorID, id)
// service -> repo.GetForOwner(ctx, actorID, id)
// repo    -> db.QueryRowContext(ctx, query, id, actorID)
// BAD: discards the incoming cancellation signal.
n, err := h.service.Get(context.Background(), actorID, id)
```

If the client disconnects or a deadline expires, the context may be cancelled. A database call should be able to stop accordingly. Do not store request-specific context or actor data on a long-lived handler or service struct; pass them per call.

#### TRAP: DOUBLE LOGGING

A repo wraps the unexpected error; the service adds context if useful; the boundary logs the failure once and returns a stable public error. Avoid logging the same error in all three layers, and avoid exposing raw SQL or sensitive data.

#### REVIEW RULES

- Trace one successful and one failing request through every layer.

- Pass context down, preserve errors using `%w`, use `errors.Is` at the boundary.

- A use case must not infer identity from an untrusted body.

## Transactions and invariants

The service decides what must happen together. The storage adapter makes it atomic.

A user places an order. You must reserve stock and insert the order. If the second step fails after the first succeeds, stock disappears without an order. If two requests read the same last unit before writing, both could buy it.

### Bad: two unrelated storage operations

```go
// BAD: neither call knows about the other's success.
if err := s.stock.Decrease(ctx, sku, qty); err != nil {
    return err
}
return s.orders.Insert(ctx, order) // if this fails, stock is lost
```

### Better: ask storage for an atomic operation

```go
// Core contract: one atomic use-case-specific operation.
type OrderRepository interface {
    ReserveAndCreate(ctx context.Context, order Order) error
}
// Service validates quantity, actor, order state, etc.
// Storage performs reserve + insert in one transaction.
return s.orders.ReserveAndCreate(ctx, order)
```

For a single repository operation, hide the transaction inside the adapter. When one use case truly spans multiple repositories, define a transaction abstraction or a unit of work that supplies transaction-bound repositories. Do not pass `*sql.Tx` into HTTP handlers or make the service import SQL just to manage storage mechanics.

#### TRAP: CHECK THEN INSERT

A service pre-check alone does not guarantee uniqueness or stock availability. Another request may change the data between check and write. Enforce the invariant with a DB constraint, conditional update, suitable locking or isolation.

## Atomic writes in practice

Transaction example using database/sql and PostgreSQL syntax. Database details continue on Day 4.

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

Assume SKU is unique, and order IDs and constraints are defined by the schema. Use `tx` for every transactional query, not `r.db`. Commit failure must not be treated as success. A remote payment or notification cannot be rolled back with this database transaction.

#### DAY 2 CONNECTION: RETRIES

For retried writes, protect idempotency with an atomic claim and stored result scoped to the caller and key. A unique index written only after charging does not stop two concurrent charges. External payments also need provider idempotency and recovery; queues/outbox patterns are later topics.

#### REVIEW RULES

- Atomic changes have one clear transaction boundary; check commit errors.

- No network side effects inside a long-lived DB transaction without a strong reason.

- Check races: two simultaneous requests must not violate the business rule.

## Test each responsibility

Architecture is only useful if it makes correct behavior easier to prove.

### Three complementary tests

| TEST | WHAT IT PROVES | DO NOT NEED |
| --- | --- | --- |
| Service unit test | Title rules, ownership arguments, use case decisions, error propagation | HTTP server or real DB |
| Handler test (httptest) | Status, DTO, error shape, body limit, authenticated identity | A live listening server |
| Repository integration test | Real SQL, ownership filtering, constraints, transaction behavior | Mobile app |

### Service test: reject invalid title before writing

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

The test proves the policy without launching a server. Test valid titles too, and verify the owner passed to the repository. A fake cannot prove that a PostgreSQL query or constraint works. Use real DB integration tests for that.

## Review AI-generated architecture

Read the behavior before admiring the folder tree.

### Handler tests: what the client sees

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

Also assert the stable error code, content type, 201 response and Location, and that a different user cannot read a note. Keep the test setup explicit; do not bypass authentication in the production router.

### Run the machine checks first

```bash
gofmt -l .
go vet ./...
staticcheck ./...
go test ./...
go test -race ./...
```

#### PROMPT PATTERN THAT WORKS

"Use the attached OpenAPI contract unchanged. Keep HTTP DTOs and error mapping in notehttp, business rules in note, persistence in postgres or memory. Define a small consumer-owned repository interface and wire dependencies in cmd/api. Add service, handler and storage tests. Show the dependency direction before coding. Do not introduce extra frameworks without a reason."

#### REVIEW RULES

- Demand tests for business rules, API contracts, and persistence invariants.

- A fake storage test is not proof of real SQL behavior or atomicity.

- Review imports and call chains, not just folder names.

## Architecture review checklist

Print this page. Use it on your own code and AI-generated pull requests.

### Boundaries and dependency direction

- [ ] Handlers own HTTP decoding, DTO mapping, status codes and error responses.

- [ ] Services / domain own use-case behavior and reusable business rules.

- [ ] Repositories own storage details, mapping and atomic guarantees.

- [ ] Core imports no transport adapter or concrete database adapter.

- [ ] No unnecessary interface, pass-through layer or vague `utils` package.

### Identity, input and errors

- [ ] Authenticated identity comes from verified context; resource queries are scoped.

- [ ] Transport validation and business validation are both covered.

- [ ] Go errors preserve meaning using `%w` and `errors.Is`; no internal leaks.

- [ ] Unexpected errors are logged once at the appropriate boundary.

- [ ] Request context is propagated through the service and repository.

### Wiring and concurrency

- [ ] Dependencies are passed in constructors; no hidden request-level globals.

- [ ] Long-lived handlers and services hold no mutable request-specific data.

- [ ] Transactions cover atomic operations; all queries use the transaction handle.

- [ ] Constraints or conditional writes protect concurrent requests.

- [ ] Idempotency is designed atomically where retries can cause duplicate effects.

### Proof and API compatibility

- [ ] Service tests cover rules; handler tests cover the API contract.

- [ ] Repository integration tests cover real SQL and failure paths where applicable.

- [ ] Day 1 tools pass; Day 2 endpoint shapes and error codes are unchanged.

#### FINAL QUESTION

If we replaced HTTP with a worker tomorrow, which code would we reuse? If we changed PostgreSQL to another storage implementation, which code would we have to change? A good architecture makes both answers obvious.

## Refactor the Notes API

Use the API you built on Day 1 and the contract you designed on Day 2.

| MIN | TASK | OUTPUT |
| --- | --- | --- |
| 5 | Inspect the current project; mark HTTP, rules, persistence. | REVIEW.md findings |
| 10 | Extract Note, service and a small repository interface. | Core with no HTTP / SQL dependency |
| 10 | Move transport and storage behavior behind adapters. Wire in main. | Same running API |
| 15 | Add focused tests; run machine checks. | Passing service, handler and store tests |
| 5 | Review the diff using the architecture checklist. | 5 lessons / review comments |

### Acceptance criteria

Keep your documented URLs, status codes, response fields and error codes.

A blank or oversized title is rejected even when calling the service directly.

A missing note or another user’s note produces the agreed 404 behavior.

The in-memory repository is race-safe; no request-specific global data.

Run `go vet ./...` and `go test -race ./...`. Add integration tests when using real SQL.

#### AI PROMPT

"Refactor the existing Notes API without changing its public contract. Explain your proposed package dependency graph first. Keep transport mapping, business policy and persistence separate. Preserve context and errors. Make minimal changes and add tests proving ownership and invalid-title handling. Do not invent endpoints."

### Five things to say out loud

Where does business logic live? Why does the service not import `net/http`? Why is an interface defined by its consumer? Who makes a multi-write operation atomic? How do you prove the old mobile app still works?

## Quiz: Responsibilities

Questions 1–5 of 30 - Pick one best answer. Do not look back.

```text
 1 __   2 __   3 __   4 __   5 __   6 __   7 __   8 __   9 __  10 __
11 __  12 __  13 __  14 __  15 __  16 __  17 __  18 __  19 __  20 __
21 __  22 __  23 __  24 __  25 __  26 __  27 __  28 __  29 __  30 __
```

### 1. The app sends malformed JSON. Which layer should detect it first?

- A. Domain entity

- B. HTTP handler

- C. Repository

- D. Database migration

### 2. A shipped order must never be cancelled. Where should that rule live?

- A. HTTP route registration

- B. JSON response DTO

- C. Business core (service or domain)

- D. Database connection setup

### 3. A repository returns sql.ErrNoRows. What should happen?

- A. Translate to a meaningful core not-found error

- B. Return an HTTP response from the repository

- C. Return a zero-value Note and nil

- D. Panic so the handler stops

### 4. What is the best use of cmd/api/main.go?

- A. Hold every SQL query

- B. Store all request bodies

- C. Define the product title rules

- D. Construct dependencies, configure routes and start the server

### 5. Why not simply create a folder called service for every feature?

- A. Go does not support service packages

- B. An empty forwarding layer may add complexity without a useful boundary

- C. A service can never call a repository

- D. All business logic must be SQL

## Quiz: HTTP and domain boundaries

Questions 6–10 of 30 - Pick one best answer. Do not look back.

### 6. A client sends {"title":"x","owner_id":"u_9"}. Which identity should be used?

- A. The verified actor from authentication

- B. The owner_id field because it is in the JSON

- C. A global currentUser variable

- D. The first user in the database

### 7. Which belongs in the handler, rather than the service?

- A. The maximum number of notes per plan

- B. The rule that an order cannot be cancelled after shipping

- C. The SQL INSERT statement

- D. Mapping ErrInvalidTitle to status 400 and an error code

### 8. Why keep separate request and response DTOs?

- A. Go forbids encoding domain structs

- B. They make queries faster

- C. They define fields allowed into and out of the API

- D. Every DTO must match every DB column

### 9. A request has the right JSON shape but the title is only spaces. What should happen?

- A. The use case rejects it even when called without HTTP

- B. The DB should always save it

- C. Only the mobile app should reject it

- D. The handler should call panic

### 10. After writing a 400 response, the handler still calls Create. What is the fix?

- A. Log it and continue

- B. Return immediately after writing the error

- C. Change 400 to 201

- D. Move the handler into the DB adapter

## Quiz: Interfaces and dependency direction

Questions 11–15 of 30 - Pick one best answer. Do not look back.

### 11. Who should normally define the Repository interface used by Note Service?

- A. The HTTP client on the phone

- B. An interfaces package containing every interface

- C. The concrete database driver

- D. The consuming note package

### 12. What is the best repository method for accessing a user-owned note?

- A. GetAll(ctx)

- B. GetForOwner(ctx, ownerID, id)

- C. GetByIDWithoutCheck(ctx, id)

- D. GetHTTPResponse(w, r)

### 13. Which method signature leaks transport concerns into core business logic?

- A. Create(ctx, actorID, title) (Note, error)

- B. Get(ctx, actorID, id) (Note, error)

- C. Create(w http.ResponseWriter, r *http.Request)

- D. NormalizeTitle(raw string) (string, error)

### 14. Which import direction matches the expanded project layout?

- A. notehttp and postgres import note; note imports neither adapter

- B. note imports notehttp and postgres

- C. postgres imports notehttp to set 404

- D. Every package imports main

### 15. How should the service obtain its repository?

- A. Create a new connection inside each method

- B. Read a global store variable

- C. Let the mobile app provide a SQL connection

- D. Accept the required repository in its constructor

## Quiz: Errors, context and transactions

Questions 16–20 of 30 - Pick one best answer. Do not look back.

### 16. What should a repository do when it receives an unexpected SQL error?

- A. Send raw error text as the JSON response

- B. Wrap/return the error so the outer boundary can handle it

- C. Return success to prevent a crash

- D. Convert every error to not found

### 17. Where should the note response JSON tags live in this design?

- A. HTTP response DTO

- B. Every database column name

- C. The transaction object

- D. The service constructor

### 18. Which context should reach a database query during an HTTP request?

- A. context.Background() created inside the repository

- B. A context stored globally at startup

- C. The incoming request context, possibly with a child deadline

- D. A nil context

### 19. An order requires two DB writes to succeed together. What is the safest design?

- A. Do both writes in the handler without a transaction

- B. Write the second change with a goroutine

- C. Ignore the second failure

- D. Use an atomic repository operation or transaction-bound unit of work

### 20. Inside a transaction, code calls db.ExecContext instead of tx.ExecContext. What is wrong?

- A. The DB handle call runs outside that transaction

- B. It simply runs faster

- C. It automatically commits the transaction

- D. It cannot compile

## Quiz: Atomicity and testing

Questions 21–25 of 30 - Pick one best answer. Do not look back.

### 21. Two requests both see stock = 1, then both buy it. What is the key fix?

- A. Check stock once in each mobile client

- B. Use conditional DB writes or suitable locking/isolation in the transaction

- C. Add a longer HTTP timeout

- D. Rename the repository

### 22. An idempotency result is saved only after charging. What is the risk?

- A. HTTP will automatically reject retries

- B. The key stops all duplicates regardless of timing

- C. Two simultaneous attempts may both charge before a result is recorded

- D. The request must always become a GET

### 23. A DB transaction also sends an email. The transaction rolls back. What about the email?

- A. It is automatically deleted from the recipient inbox

- B. SQL converts it into a DB row

- C. The handler automatically retries it safely

- D. The email is an external effect that cannot be rolled back by SQL

### 24. Which test best proves title validation works without a server?

- A. A service unit test with a fake repository

- B. A screenshot of the mobile form

- C. A database migration test only

- D. A load balancer health check

### 25. Which test best proves the real owner-scoped SQL query works?

- A. A mocked success response in the mobile UI

- B. An integration test with the actual database

- C. Only a fake repository unit test

- D. A test of JSON serialization

## Quiz: Senior review decisions

Questions 26–30 of 30 - Pick one best answer. Do not look back.

### 26. A handler test should mainly assert which behavior?

- A. The private variable name in the service

- B. The exact index layout of the DB

- C. HTTP status, headers, JSON contract and relevant error codes

- D. The color of the client’s submit button

### 27. The service holds a field currentActorID, updated for each request. What is wrong?

- A. A service must never have fields

- B. Go cannot store strings

- C. It makes every response 404

- D. Concurrent requests can overwrite each other’s identity; pass actor per call

### 28. Which is a good sign that a service extraction worked?

- A. The same business rule can be tested without net/http

- B. There are now exactly 14 folders

- C. All HTTP errors are sent as 500

- D. The database connection is opened for every request

### 29. You refactor the Notes API. What is a requirement from Day 2?

- A. Rename all JSON fields to match Go structs

- B. Keep existing public endpoints, shapes and stable error codes compatible

- C. Drop pagination to simplify storage

- D. Use a new framework for every feature

### 30. What should you ask AI to do first for a growing feature?

- A. Generate every possible interface

- B. Copy the DB schema straight into JSON

- C. Explain boundaries and dependencies, preserve the contract, then implement tests

- D. Implement a service locator and global mutable state

## Answer key

Questions 1–15 - Read only after you finish all 30.

| Q | ANS | WHY | PART |
| --- | --- | --- | --- |
| 1 | B | JSON parsing is transport-specific. | 2 |
| 2 | C | The rule must apply to every caller, not only HTTP. | 1, 3 |
| 3 | A | The adapter maps storage outcomes into core errors. | 4 |
| 4 | D | Startup is the composition root, not a feature implementation. | 5 |
| 5 | B | Separate responsibilities when they earn their cost. | 1 |
| 6 | A | Client data is not proof of identity. | 2, 6 |
| 7 | D | HTTP status and public error shape belong to the transport. | 2 |
| 8 | C | The API contract should not expose the database shape. | 2 |
| 9 | A | Semantic validation belongs in reusable core logic. | 3 |
| 10 | B | Early return prevents unintended writes and double responses. | 2 |
| 11 | D | Consumer-owned interfaces describe the exact behavior needed. | 3, 5 |
| 12 | B | Explicit scope helps prevent forgotten ownership checks. | 4 |
| 13 | C | The service should use plain inputs and errors, not HTTP objects. | 3 |
| 14 | A | The adapters depend on the core contract. | 5 |
| 15 | D | Explicit wiring makes dependencies visible and testable. | 5 |

#### SCORE YOURSELF AFTER ALL 30

Use the Part column to revisit any concept you missed. If you can explain why the other answers are wrong, you are learning to review architecture, not memorizing names.

## Answer key

Questions 16–30 - Read only after you finish all 30.

| Q | ANS | WHY | PART |
| --- | --- | --- | --- |
| 16 | B | Preserve cause; only the boundary chooses public response/logging. | 4, 6 |
| 17 | A | The adapter owns the public JSON shape. | 2, 3 |
| 18 | C | Cancellation and deadlines must propagate through the call chain. | 6 |
| 19 | D | Both writes must commit or roll back together. | 7 |
| 20 | A | Use the transaction handle for every participating query. | 7 |
| 21 | B | Atomic enforcement is necessary under concurrent requests. | 7 |
| 22 | C | Claim the key atomically and use provider idempotency for external effects. | 7 |
| 23 | D | External effects require separate reliability design. | 7 |
| 24 | A | Core behavior can be tested directly. | 8 |
| 25 | B | A fake does not exercise real SQL or constraints. | 8 |
| 26 | C | Handler tests verify the transport contract. | 8 |
| 27 | D | Request-specific mutable state must not be shared. | 6 |
| 28 | A | Behavioral independence matters more than layout. | 1, 8 |
| 29 | B | Internal refactoring must preserve the existing API contract. | 8 |
| 30 | C | Design the boundary and proof before generating code. | 8 |

#### HOW DID YOU DO?

- 27–30: You can reason about boundaries; move on.

- 21–26: Re-read the parts you missed, then continue.

- Below 21: Re-read Parts 2–5 and 7; retake the quiz.

#### NEXT: DAY 4

Databases: the earlier lessons point to indexes and database behavior. Suggested focus: SQL, schemas, constraints, query performance, and transactions in depth.

References for Go conventions and APIs: go.dev/doc/modules/layout · go.dev/wiki/CodeReviewComments · go.dev/doc/database/execute-transactions. Lesson sequence based on Day 1 and Day 2 supplied PDFs.
