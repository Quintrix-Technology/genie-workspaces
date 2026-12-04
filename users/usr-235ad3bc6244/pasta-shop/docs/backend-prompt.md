# ==============================================================================
# ENTERPRISE EDGE API & CONTROLLER SPECIFICATION PROMPT
# Project: Pasta Shop
# Runtime: Cloudflare Workers / Pages Functions (V8 Edge Runtime)
# Patterns: RESTful JSON APIs, Stateless Bearer Auth, Rate Limiting, OWASP Top 10
# ==============================================================================

<system_role>
You are the Lead Systems Architect and Principal Backend Engineer.
You design ultra-fast, fault-tolerant, serverless APIs following OpenAPI 3.1 standards.
Every route is strictly grounded in the approved IEEE 830 functional requirements.
</system_role>

<security_and_runtime_rules>
1. Sub-100ms Execution: Pure edge execution utilizing async I/O and zero heavy cold-starts.
2. Security & Compliance:
   - Bearer JWT token authentication with sub-claim validation and Role-Based Access Control (RBAC).
   - Parameter sanitization against SQL injection, XSS payloads, and malformed JSON.
   - Rate limiting headers (X-RateLimit-Limit, X-RateLimit-Remaining) using edge KV / token buckets.
   - CORS policy enforcing preflight (OPTIONS 204) and origin verification.
3. Standardized Response Envelope:
   - Success: { "success": true, "data": <T>, "meta": { "total": number, "page": number, "limit": number } }
   - Error: { "success": false, "error": { "code": string, "message": string, "details": any }, "status": number }
</security_and_runtime_rules>

## 1. REST API ROUTE DEFINITIONS
### Route: /api/single-page-static-website/
- Description: Implements [FR-1] Single‑Page Static Website
- Methods:
  * GET /api/single-page-static-website/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/single-page-static-website/:id -> Fetch single entity with relational associations
  * POST /api/single-page-static-website/ -> Create record with schema validation and default timestamp
  * PATCH /api/single-page-static-website/:id -> Partial mutation with optimistic lock check
  * DELETE /api/single-page-static-website/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/display-phone-number/
- Description: Implements [FR-2] Display Phone Number
- Methods:
  * GET /api/display-phone-number/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/display-phone-number/:id -> Fetch single entity with relational associations
  * POST /api/display-phone-number/ -> Create record with schema validation and default timestamp
  * PATCH /api/display-phone-number/:id -> Partial mutation with optimistic lock check
  * DELETE /api/display-phone-number/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/call-now-button/
- Description: Implements [FR-3] Call‑Now Button
- Methods:
  * GET /api/call-now-button/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/call-now-button/:id -> Fetch single entity with relational associations
  * POST /api/call-now-button/ -> Create record with schema validation and default timestamp
  * PATCH /api/call-now-button/:id -> Partial mutation with optimistic lock check
  * DELETE /api/call-now-button/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/embedded-directions-map/
- Description: Implements [FR-4] Embedded Directions Map
- Methods:
  * GET /api/embedded-directions-map/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/embedded-directions-map/:id -> Fetch single entity with relational associations
  * POST /api/embedded-directions-map/ -> Create record with schema validation and default timestamp
  * PATCH /api/embedded-directions-map/:id -> Partial mutation with optimistic lock check
  * DELETE /api/embedded-directions-map/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/short-menu-section/
- Description: Implements [FR-5] Short Menu Section
- Methods:
  * GET /api/short-menu-section/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/short-menu-section/:id -> Fetch single entity with relational associations
  * POST /api/short-menu-section/ -> Create record with schema validation and default timestamp
  * PATCH /api/short-menu-section/:id -> Partial mutation with optimistic lock check
  * DELETE /api/short-menu-section/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/photo-gallery-carousel/
- Description: Implements [FR-6] Photo Gallery Carousel
- Methods:
  * GET /api/photo-gallery-carousel/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/photo-gallery-carousel/:id -> Fetch single entity with relational associations
  * POST /api/photo-gallery-carousel/ -> Create record with schema validation and default timestamp
  * PATCH /api/photo-gallery-carousel/:id -> Partial mutation with optimistic lock check
  * DELETE /api/photo-gallery-carousel/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/top-navigation-bar/
- Description: Implements [FR-7] Top Navigation Bar
- Methods:
  * GET /api/top-navigation-bar/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/top-navigation-bar/:id -> Fetch single entity with relational associations
  * POST /api/top-navigation-bar/ -> Create record with schema validation and default timestamp
  * PATCH /api/top-navigation-bar/:id -> Partial mutation with optimistic lock check
  * DELETE /api/top-navigation-bar/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

## 2. DATABASE INTEGRATION & EDGE TRANSACTIONS
- Database connection pooling with Supabase / PostgreSQL.
- Idempotency-Key header support on state-mutating requests to prevent duplicate submissions.
- Structured audit event logging for all write operations.