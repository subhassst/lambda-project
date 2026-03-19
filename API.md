# Books API — Endpoints Reference

Base URL: `http://localhost:3000`

---

## Health Check

```bash
curl http://localhost:3000/health
```

---

## 1. List All Books

`GET /api/books`

```bash
curl http://localhost:3000/api/books
```

With filters:

```bash
# Filter by genre
curl "http://localhost:3000/api/books?genre=Technology"

# Filter by availability
curl "http://localhost:3000/api/books?available=true"

# Combine filters
curl "http://localhost:3000/api/books?genre=Technology&available=false"
```

---

## 2. Get Book by ID

`GET /api/books/:id`

```bash
curl http://localhost:3000/api/books/<id>
```

---

## 3. Create a Book

`POST /api/books`

Required fields: `title`, `author`

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Clean Coder",
    "author": "Robert C. Martin",
    "genre": "Technology",
    "year": 2011,
    "rating": 4.6
  }'
```

Minimal request:

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title": "Refactoring", "author": "Martin Fowler"}'
```

---

## 4. Full Update a Book

`PUT /api/books/:id`

All fields required.

```bash
curl -X PUT http://localhost:3000/api/books/<id> \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Clean Coder",
    "author": "Robert C. Martin",
    "genre": "Technology",
    "year": 2011,
    "available": true,
    "rating": 4.9
  }'
```

---

## 5. Partial Update a Book

`PATCH /api/books/:id`

Only send the fields you want to update.

```bash
curl -X PATCH http://localhost:3000/api/books/<id> \
  -H "Content-Type: application/json" \
  -d '{"rating": 4.9}'
```

```bash
curl -X PATCH http://localhost:3000/api/books/<id> \
  -H "Content-Type: application/json" \
  -d '{"genre": "Software Engineering", "year": 2012}'
```

---

## 6. Delete a Book

`DELETE /api/books/:id`

```bash
curl -X DELETE http://localhost:3000/api/books/<id>
```

---

## 7. Toggle Availability

`PATCH /api/books/:id/availability`

Flips `available` between `true` and `false`.

```bash
curl -X PATCH http://localhost:3000/api/books/<id>/availability
```

---

## 8. Search Books

`GET /api/books/search?q=`

Searches across `title` and `author` fields (case-insensitive).

```bash
curl "http://localhost:3000/api/books/search?q=clean"
```

```bash
curl "http://localhost:3000/api/books/search?q=martin"
```

---

## 9. List Genres

`GET /api/books/genres`

Returns all unique genres present in the store.

```bash
curl http://localhost:3000/api/books/genres
```

---

## 10. Stats

`GET /api/books/stats`

Returns total count, available/unavailable counts, and average rating.

```bash
curl http://localhost:3000/api/books/stats
```

---

## Response Shape

All endpoints return a consistent envelope:

```json
// Success
{ "success": true, "data": { ... } }

// Error
{ "success": false, "error": "message" }
```

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request (missing required fields) |
| 404 | Not Found |
| 500 | Internal Server Error |
