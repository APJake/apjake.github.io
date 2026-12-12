---
title: "API Design That Mobile Apps Love to Use"
---

How a senior designs URLs, status codes, errors, pagination and versions, so the API still works after two years and five app releases.

**Today's goal:** Look at any API an AI generates and say “this will hurt us later, because…” before it ships.

| Block | Time | Activity |
|---|---|---|
| Read | 60 min | Parts 1–8, including code |
| Break | 10 min | Walk away from the screen |
| Quiz | 30 min | 30 questions; answer key at the end |

## Before you start

Yesterday you learned to read Go. Today you learn to design what the Go code exposes: the API. As a mobile developer you have used many APIs, including bad ones with random status codes, `null` where a list should be, and unhelpful errors. Today you sit on the other side of the table.

Why API design first? Code can be rewritten in a day, but an API is a promise. Once an app version in the App Store calls `/v1/orders`, you must keep that promise until the last user updates. AI can write the handler quickly, but cannot decide the promise for you.

Each part ends with review rules. Add them to your review checklist. Complete the quiz without looking back, then use the answer key to revisit missed parts.

| Part | Topic | Time |
|---|---|---|
| 1 | Think like the API owner | 6 min |
| 2 | Resources, URLs and HTTP methods | 8 min |
| 3 | Status codes that actually matter | 7 min |
| 4 | Request and response shape | 9 min |
| 5 | Errors the client can use | 7 min |
| 6 | Lists: pagination, filtering, sorting | 8 min |
| 7 | Safe writes: idempotency, PATCH, conflicts | 8 min |
| 8 | Versioning and changing an API without breaking apps | 7 min |
| Checklist | API review checklist | |
| Quiz | 30 questions and answer key | 30 min |

**Your role with AI:** AI is the builder; you are the API owner. Write the contract (URLs, shapes, errors) and reject anything that breaks it.

## Part 1 — Think like the API owner

*Mobile view vs server view · 6 min*

On mobile you ask what data this screen needs. On the server, ask what every client will need, for years, and what happens when it is misused.

### Four facts that change how you design

1. You don't control the clients. Old app versions may remain installed for years; web apps, partners and scripts may use the same API.
2. Clients retry. Mobile networks drop, and the same request may reach the server twice.
3. Clients are not trusted. User IDs, prices, roles and limits can all be faked. The server decides what is true.
4. Changes are expensive. Renaming a field takes seconds in Go but may take months of app releases to clean up.

| Style | Use it when | Senior's default? |
|---|---|---|
| REST + JSON | Mobile apps, web apps, public and partner APIs; easy to debug and works with HTTP caching | Yes, start here |
| gRPC | Service-to-service inside the backend; typed, generated code | Later |
| GraphQL | Different clients need different data shapes | Only with a clear reason; more caching, security and performance work |
| WebSocket / SSE | Live updates: chat, scores, progress | Add next to REST |

### Design the contract first, code second

Write the API before writing handlers. OpenAPI describes endpoints, fields and errors in YAML. Share it with the mobile team, generate clients from it, and give it to AI as the source of truth.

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

**Prompt pattern:** “Here is `openapi.yaml`. Implement these endpoints in Go with `net/http`. Do not add, rename or remove any field, status code or endpoint. If the spec is unclear, ask me instead of guessing.”

### Review rules
- No endpoint ships without a written contract (OpenAPI or at least a table).
- Ask what happens when a request arrives twice, the client lies, or an app from two years ago calls it.
- Design for the use case, not the database table.

## Part 2 — Resources, URLs and HTTP methods

*8 min · Nouns in the URL, verbs in the method*

A resource is something the API manages: a user, note or order. The URL names it; the HTTP method says what to do with it.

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

### URL rules

1. Use plural, lowercase nouns: `/notes`, not `/getNotes` or `/Note`.
2. Use kebab-case for multiple words: `/payment-methods`.
3. Nest only one level when possible: `/users/{id}/notes`, not many levels of comments and likes.
4. Use path parameters for identity and query parameters for options: `/notes/{id}` vs `/notes?done=true&sort=-created_at`.
5. Actions outside CRUD can use a clear sub-resource, e.g. `POST /v1/orders/{id}/cancel`.

### Safe and idempotent methods

Safe means read-only. Idempotent means repeating the request has the same intended effect as doing it once.

| Method | Use for | Safe | Idempotent | Usual success code |
|---|---|---|---|---|
| GET | Read | Yes | Yes | 200 |
| POST | Create or action | No | No | 201, 200 or 202 |
| PUT | Replace entire resource | No | Yes | 200 |
| PATCH | Change some fields | No | Not guaranteed | 200 |
| DELETE | Delete | No | Yes | 204 |

**Trap:** GET must never change state. Link previews, crawlers and prefetching may trigger `GET /notes/5/delete` or `GET /verify?token=...` by accident.

### Go routing (Go 1.22+)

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

If only GET and POST are registered, sending DELETE to that path returns 405 Method Not Allowed. The standard library supports routing; ask whether an added framework is actually needed.

**Mobile tip:** Avoid chatty APIs. A home screen needing nine requests may be slow on 3G. A screen-shaped endpoint such as `GET /v1/me/home` or `?expand=author` can reduce round trips.

### Review rules
- Verbs in URLs often mean the method is ignored.
- Any GET that writes to the database is a bug.
- Check whether the authenticated user owns the requested resource (Day 5).

## Part 3 — Status codes that actually matter

*7 min*

Mobile clients inspect status codes first. The wrong 401 can log users out unnecessarily.

- 2xx: success.
- 4xx: a client-side problem; blindly retrying normally won't help (exceptions include 408 and 429).
- 5xx: server-side failure; the client may retry later.

| Code | Meaning / use |
|---|---|
| 200 OK | GET, PATCH, PUT and most actions with a response body |
| 201 Created | New resource; return it with a `Location` header |
| 202 Accepted | Accepted for later processing |
| 204 No Content | Successful operation with no body |
| 400 Bad Request | Broken JSON, wrong types, missing required field |
| 401 Unauthorized | Missing, invalid or expired login token; log in or refresh |
| 403 Forbidden | Authenticated but not allowed |
| 404 Not Found | Unknown ID or resource not visible to this user |
| 409 Conflict | Current state conflicts, e.g. duplicate email or version mismatch |
| 422 Unprocessable Content | Valid JSON that violates a rule; optional alternative to 400 |
| 429 Too Many Requests | Rate limit; include `Retry-After` |
| 500 Internal Server Error | Unexpected failure; log details internally |
| 503 Service Unavailable | Overloaded, maintenance or dependency unavailable; use `Retry-After` when appropriate |

401 is about login; 403 is about permission. Returning 401 for a permission issue can log out a valid user. For another user's invoice, returning 404 can avoid revealing that it exists.

### Things AI gets wrong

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

### Review rules
- A 200 with `success:false` is a red flag.
- User mistakes should not return 5xx; false alerts obscure real server failures.
- Check every 401 vs 403 decision.

## Part 4 — Request and response shape (JSON rules)

*9 min · Save the mobile team from decoder bugs*

| Rule | Good | Bad |
|---|---|---|
| Consistent naming | `created_at` (or `createdAt`, choose one) | Mix both |
| Time | `"2026-11-09T10:18:48Z"` (RFC 3339, UTC) | `"09/11/2026"`, inconsistent epoch |
| Money | `{"amount":1999,"currency":"USD"}` | `19.99` as float |
| IDs | `"id":"01JC3X..."` | `"id":9007199254740993` |
| Empty list | `"items":[]` | `"items":null` |
| Enums | `"status":"shipped"` | `"status":3` |
| Lists in object | `{"items":[...],"next_cursor":"..."}` | Bare array |
| Boolean | `"done":true` | `"done":"yes"` or `1` |

Floating point cannot represent all decimal money values exactly; JavaScript integers lose precision above 2^53. Numeric enum values are hard to read in logs, and a bare array cannot easily gain a `next_cursor` field.

### Never send your database struct directly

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

Separate request and response types (DTOs) allow only the fields a client is allowed to send or receive.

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

### Read the body safely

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

Without a size limit, a huge body can consume server resources. Validate required fields, ranges, lengths and formats after decoding; mobile checks can be bypassed.

**Go traps:** nil slices encode as `null`; use `make([]T, 0)` for an empty list. `omitempty` omits false, zero and empty strings. Without JSON tags Go uses the field name (e.g. `CreatedAt`).

### Review rules
- Reject direct decoding into or encoding from database models.
- Use integer minor units for money, not `float64`.
- Every body read needs a size limit and server-side validation.

## Part 5 — Errors the client can use

*7 min*

A good error tells code what happened, humans what to show, and support how to find it in logs. Use one shape everywhere, e.g. Problem Details (RFC 9457), `application/problem+json`.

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

| Field | Purpose |
|---|---|
| `code` | Stable machine-readable identifier; app can switch on it |
| `title` / `message` | Human-readable text, which may be translated or reworded |
| `errors[]` | Per-field form validation errors |
| `request_id` | Correlates screenshots and reports with server logs |

### One helper, used everywhere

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

Different error shapes force mobile clients to maintain multiple parsers. Never expose `err.Error()` to the client: raw SQL errors can reveal table, column and constraint names. Log the real error and return a generic message plus request ID.

Expected errors (not found, invalid input, conflict, not allowed) produce 4xx and a stable code. Unexpected errors (DB down, bugs) produce 500 with generic text and internal error logging.

### Review rules
- Search for `err.Error()` in responses.
- All errors go through one shared helper and shape.
- Error code values are part of the contract.

## Part 6 — Lists: pagination, filtering, sorting

*8 min*

Never return every row from a growing table.

| | Offset | Cursor / keyset |
|---|---|---|
| Example | `?limit=20&offset=40` | `?limit=20&cursor=...` |
| Good for | Admin pages, jump to page 7 | Feeds, infinite scroll, sync, large tables |
| Performance | Deep pages can be slow | Can use an index for efficient continuation |
| New rows | Pages shift, duplicates or misses | Stable continuation with a suitable order |
| Jump to page N | Easy | Not supported directly |

Cursor pagination is the default for mobile infinite scroll. Encode the last item's sort value and ID in an opaque cursor.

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

Fetch one extra row (`limit + 1`); return only the requested number of items and a cursor if more exist, otherwise `next_cursor: null`. Include ID as a tie-breaker when timestamps match. No need to count every row.

```json
{
  "items": [
    { "id": "n_91", "title": "Buy milk", "created_at": "2026-11-09T08:00:00Z" }
  ],
  "next_cursor": "eyJ0IjoiMjAyNi0xMS0wOVQwODowMDowMFoiLCJpZCI6Im5fOTEifQ"
}
```

### Limits, filters and sorting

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

Set default and maximum limits. Use query parameters for filters, e.g. `?status=open&created_after=2026-01-01T00:00:00Z`. Allow-list sort fields such as `?sort=-created_at`, never concatenate arbitrary input into SQL. Plan database indexes for common filter and sort combinations (Day 4).

### Review rules
- Every list endpoint has a limit.
- Cursor queries use a unique sort combination (value + ID).
- Filter and sort values come from allow-lists, not raw SQL strings.

## Part 7 — Safe writes: idempotency, PATCH, conflicts

*8 min*

A payment succeeds but its response is lost in a tunnel. The app retries. Without protection, the user may be charged twice.

### Idempotency keys

Generate a UUID once per user action, send it as `Idempotency-Key` on every retry, and save the result scoped to the user and key. A repeat gets the saved response, not another execution.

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

Use this for payments, orders, messages and bookings where repeated effects matter. The source example is illustrative; concurrent retry protection must be designed carefully.

### PUT vs PATCH

PUT replaces the resource; PATCH changes only supplied fields. Go pointers help distinguish missing from zero-valued fields.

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

Without pointers, `{"done":false}` could inadvertently clear the title.

### Lost updates

Two admins edit one product; the second save silently overwrites the first. Optimistic concurrency uses a version number or ETag.

```sql
UPDATE products SET name = $1, version = version + 1
WHERE id = $2 AND version = $3;    -- the version the client read
-- 0 rows changed? Someone saved first. Return 409 Conflict
-- (or 412 Precondition Failed when using an If-Match header).
```

Zero affected rows may indicate a conflict: return 409 (or 412 for an `If-Match` precondition failure), and let the app reload instead of silently losing data.

### Slow work: 202 Accepted

For a long report or video job, return a job ID and let the client poll or receive a notification (Day 8).

```http
POST /v1/reports     -> 202  {"job_id":"job_42","status":"pending"}
GET /v1/jobs/job_42  -> 200  {"status":"done","result_url":"..."}
```

### Review rules
- Block payment, order or message POSTs without retry protection.
- PATCH needs a way to distinguish missing fields from zero values.
- Shared edits need version checking.
- Slow work may need a 202 response and job.

## Part 8 — Versioning and changing an API without breaking apps

*7 min*

Mobile app versions may continue calling your API long after release.

| Usually non-breaking | Breaking or potentially breaking |
|---|---|
| Add endpoint | Remove or rename endpoint |
| Add optional request field | Add required request field |
| Add response field | Remove or rename response field |
| Add optional query parameter | Change field type |
| Loosen validation | Make validation stricter |
| | Change meaning of field or status code |
| | Add enum value when old clients cannot handle it |

**Enum trap:** a new `"status":"refunded"` can break an older app decoder that lacks an unknown fallback. Both client and server need to consider this.

### How to version

Use a major version in the URL such as `/v1/notes`. Make safe additions in v1. Introduce v2 for significant redesigns, run versions together while clients migrate, and deprecate old endpoints with documentation, `Deprecation` / `Sunset` headers where appropriate and usage monitoring.

### Mobile safety valve: minimum app version

Plan a force-update mechanism before launch, such as `X-App-Version: 3.4.1` and a stable `app_update_required` error, or `GET /v1/config` returning `min_version`.

| Production API requirement | Why |
|---|---|
| Rate limits (429 + Retry-After) | Protect against request loops and excessive traffic |
| HTTPS | Protect requests in transit |
| Request ID | Connect user reports to logs |
| Server timeouts | Avoid indefinite waits; e.g. `http.Server{ReadHeaderTimeout: 5 * time.Second}` |
| Docs from spec | Contract is the source of truth |

### Review rules
- Ask whether last year's app still works for every API change.
- Block renamed or removed response fields unless versioned.
- Provide a force-update mechanism before the first release.

## API review checklist

### Design
- [ ] Endpoint written in spec before code.
- [ ] Plural lowercase nouns; limited nesting.
- [ ] Correct methods; GET read-only.
- [ ] Few round trips for mobile screens.

### Responses
- [ ] Status code tells the truth; no 200 + failure flag.
- [ ] 401 login, 403 permission, 404 where appropriate to hide other users' data.
- [ ] Separate response struct, not database model.
- [ ] RFC 3339 UTC, integer money + currency, string IDs.
- [ ] Empty lists `[]`; list wrapped in object.

### Input
- [ ] Separate request struct; allowed fields only.
- [ ] Body size limit using `http.MaxBytesReader`.
- [ ] Server-side validation.
- [ ] PATCH distinguishes missing fields.

### Errors
- [ ] One shape, stable code and request ID.
- [ ] No raw error, SQL or stack trace leaks.
- [ ] Client mistakes use 4xx, not 5xx.

### Lists
- [ ] Default and maximum pagination limits.
- [ ] Cursor order includes value + ID.
- [ ] Allow-listed filter and sort fields; suitable indexes.

### Writes and change
- [ ] Idempotency for high-impact retried writes.
- [ ] Version / ETag conflict checks for shared edits.
- [ ] Slow work returns 202 + job where appropriate.
- [ ] Backward-compatible change or a new version.
- [ ] Rate limits and timeouts.

## Quiz — Think like an API owner

30 questions · 30 minutes · Pick one best answer. Don't look back until finished.

### Section A — URLs and methods

#### 1. Best endpoint for listing user 42's orders?
- A. `GET /getOrders?userId=42`
- B. `POST /orders/list` with `{"user_id":42}`
- C. `GET /v1/users/42/orders`
- D. `GET /v1/Order/User/42/All`
#### 2. Which methods are idempotent?
- A. GET, POST, PUT
- B. POST, PATCH
- C. All HTTP methods
- D. GET, PUT, DELETE
#### 3. Main problem with `GET /v1/notes/{id}/delete`?
- A. GET must not change data; prefetching or previews can delete notes.
- B. URL too long.
- C. GET cannot have path parameters.
- D. None; works in Postman.
#### 4. Clearest cancel-order endpoint?
- A. `POST /v1/orders/{id}/cancel`
- B. `GET /v1/cancelOrder?id=5`
- C. `DELETE /v1/orders/{id}` but keep order as cancelled
- D. `PUT /v1/orders` with full order list
#### 5. Only this route is registered; client sends DELETE /v1/notes/5. What happens?

```go
mux.HandleFunc("GET /v1/notes/{id}", h.getNote)
```

- A. getNote runs
- B. Server panics
- C. Go returns 405 automatically
- D. Empty 200

### Section B — Status codes

#### 6. POST /v1/users creates a user. Best response?
- A. 200 with “ok”
- B. 201 with user and Location header
- C. 204 without body
- D. 202
#### 7. Expired access token: which status?
- A. 400
- B. 403
- C. 500
- D. 401
#### 8. Normal logged-in user calls an admin endpoint. Best response?
- A. 403; show not allowed, keep logged in
- B. 401; log out
- C. 500; server error
- D. 200 with `{"allowed":false}`
#### 9. User A requests user B's invoice. Best response to conceal its existence?
- A. 200 and hide in client
- B. 403 revealing it is private
- C. 404
- D. 409
#### 10. Broken JSON returns 500. Why wrong?
- A. 500 is fine for every error
- B. Client mistake is 400; false 500s obscure server bugs
- C. Should be 404
- D. Should be 200
#### 11. Client exceeds rate limit. Best response?
- A. 403
- B. 503 without headers
- C. 429 with Retry-After
- D. Drop connection

### Section C — Request and response shape

#### 12. Best JSON price?
- A. `"price":19.99`
- B. `"price":"$19.99"`
- C. `"price":{"amount":1999,"currency":"USD"}`
- D. `"price":20`
#### 13. Best time representation?
- A. `"09/11/2026 10:18"`
- B. `"2026-11-09 10:18:48"` in server time zone
- C. `"Nov 9, 2026"`
- D. `"2026-11-09T10:18:48Z"`
#### 14. Why use string IDs even if DB uses large integers?
- A. JavaScript precision above 2^53; string IDs also permit type changes
- B. Strings faster
- C. JSON lacks numbers
- D. Go cannot encode int64
#### 15. Main danger in this handler?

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

- A. snake_case tags
- B. Leaks password hash and ignores error; use separate DTO
- C. JSON encoder slow
- D. Should use POST
#### 16. What can an attacker do with this edit-profile handler?

```go
var u User
json.NewDecoder(r.Body).Decode(&u)
u.ID = userIDFrom(r)
h.store.SaveUser(r.Context(), u)
```

- A. Nothing; server sets ID
- B. Trigger 405
- C. Read other users' emails
- D. Send `{"role":"admin"}` (mass assignment)
#### 17. No notes returns `{"items":null}`. Cause and fix?
- A. Nil slice; use `make([]Note, 0)`
- B. Database broken; restart
- C. Add omitempty
- D. Return 404
#### 18. Why add MaxBytesReader?
- A. Faster JSON parsing
- B. Required for HTTPS
- C. Validates JSON fields
- D. Prevent excessively large bodies consuming resources

### Section D — Errors

#### 19. What's wrong with this line?

```go
http.Error(w, err.Error(), http.StatusInternalServerError)
```

- A. Nothing
- B. Leaks internal details
- C. 500 is not a real status
- D. http.Error does not exist
#### 20. Best error response for mobile?
- A. Plain text Error!
- B. `{"success":false}` with 200
- C. Stable code, title, request ID, and field errors
- D. Different JSON for each endpoint
#### 21. Why switch on code, not message?
- A. Messages can change or be translated; codes are stable
- B. Codes are shorter
- C. Messages aren't in JSON
- D. No difference

### Section E — Lists

#### 22. Feed uses offset pagination while new posts arrive. What happens?
- A. Nothing
- B. 409
- C. Images fail
- D. Duplicate/missing posts and slow deep pages; use cursor
#### 23. Cursor query orders only by created_at and uses created_at < cursor. Risk?
- A. None
- B. Equal timestamps at page boundary can skip rows; add ID
- C. Random order
- D. Cursors only work with UUIDs
#### 24. Client requests limit=500000. Server should?
- A. Return all
- B. 500
- C. Clamp to max or reject with 4xx
- D. Ignore pagination
#### 25. Problem in this sort code?

```go
sort := r.URL.Query().Get("sort")
q := "SELECT * FROM notes ORDER BY " + sort
```

- A. SQL injection; map to allow-listed columns
- B. SELECT * is slightly slow only
- C. Sort in Go, not SQL
- D. Query params can't sort

### Section F — Safe writes and versioning

#### 26. Payment retry causes double charge. Best fix?
- A. Never retry
- B. Longer timeout
- C. Idempotency-Key per user action; replay stored result
- D. Switch to PUT
#### 27. PATCH /v1/me: distinguish bio not sent from empty?
- A. `Bio *string`; nil means not sent
- B. `Bio string`; check empty
- C. omitempty
- D. Use PUT instead
#### 28. Two admins edit product and later save overwrites first. Best fix?
- A. Only one admin
- B. Retry until success
- C. Mutex in handler
- D. Version / ETag check; 409 or 412 on conflict
#### 29. Which is breaking for old clients?
- A. Add optional avatar_url
- B. Add GET /v1/tags
- C. Rename name to full_name
- D. Add optional include_archived query
#### 30. Best approach to asking AI to build new API?
- A. Write contract first and require AI not to change it
- B. Ask for backend and accept whatever it creates
- C. Copy database tables into endpoints
- D. Let AI choose a framework per endpoint

## Answer key

| Q | Answer | Why | Part |
|---|---|---|---|
| 1 | C | Plural resource, version prefix, appropriate nesting and GET | 2 |
| 2 | D | GET, PUT and DELETE have idempotent semantics; POST and PATCH are not guaranteed | 2 |
| 3 | A | GET must be safe; clients and previews can send it freely | 2 |
| 4 | A | Clear action sub-resource; don't hide cancellation in delete | 2 |
| 5 | C | Method-aware Go mux returns 405 and Allow header | 2 |
| 6 | B | 201 with new resource and Location saves another round trip | 3 |
| 7 | D | Authentication missing or invalid | 3 |
| 8 | A | Known user, not allowed; no logout | 3 |
| 9 | C | Conceals resource existence | 3 |
| 10 | B | Malformed client input is a 400 | 3 |
| 11 | C | 429 communicates rate limit and Retry-After indicates retry time | 3,8 |
| 12 | C | Integer minor units avoid floating-point money errors; include currency | 4 |
| 13 | D | RFC 3339 UTC is unambiguous | 4 |
| 14 | A | JavaScript cannot safely represent all large integers | 4 |
| 15 | B | DB model exposes password hash and error ignored | 4 |
| 16 | D | Unrestricted decoding permits mass assignment | 4 |
| 17 | A | Nil slice encodes null; initialized empty slice encodes [] | 4 |
| 18 | D | Bound the request body | 4 |
| 19 | B | Raw errors can reveal SQL, paths, constraints | 5 |
| 20 | C | Consistent, stable machine code, field errors and request ID | 5 |
| 21 | A | Code is the contract; message is copy | 5 |
| 22 | D | Offset positions shift and deep offsets cost more | 6 |
| 23 | B | Unique order (created_at, id) prevents skipped equal timestamps | 6 |
| 24 | C | Never trust client limits | 6 |
| 25 | A | Map user input to known SQL column expressions | 6 |
| 26 | C | Same key for every retry of one user action | 7 |
| 27 | A | Pointer distinguishes missing and empty value | 7 |
| 28 | D | Optimistic concurrency catches stale writes across server instances | 7 |
| 29 | C | Old apps still expect name; renaming breaks them | 8 |
| 30 | A | API contract is your job; implementation is AI's job | 1 |

### How did you do?
- 27–30: Move to Day 3.
- 21–26: Re-read the parts you missed, then move on.
- Below 21: Re-read Parts 3, 4 and 7 and retake the quiz.
- Questions 15, 16, 19, 25 and 26 cover particularly serious bugs: data leaks, privilege escalation, leaked internals, SQL injection and duplicate charges.

### Optional — 10 minutes

Ask AI to design a REST API for a simple notes app with users and provide OpenAPI. Review it against the checklist; count the missed pagination limits, retry protection and error-shape rules.

**Next: Day 3 — Architecture and project structure:** split handler, service and repository so today's API stays clean as it grows.
