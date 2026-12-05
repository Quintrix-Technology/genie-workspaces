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
### Route: /api/fr-001-menu-browsing-filtering/
- Description: Implements [FR-1] [FR-001] Menu Browsing & Filtering
- Methods:
  * GET /api/fr-001-menu-browsing-filtering/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-001-menu-browsing-filtering/:id -> Fetch single entity with relational associations
  * POST /api/fr-001-menu-browsing-filtering/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-001-menu-browsing-filtering/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-001-menu-browsing-filtering/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-002-interactive-cart-with-quantity-controls/
- Description: Implements [FR-2] [FR-002] Interactive Cart with Quantity Controls
- Methods:
  * GET /api/fr-002-interactive-cart-with-quantity-controls/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-002-interactive-cart-with-quantity-controls/:id -> Fetch single entity with relational associations
  * POST /api/fr-002-interactive-cart-with-quantity-controls/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-002-interactive-cart-with-quantity-controls/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-002-interactive-cart-with-quantity-controls/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-003-cart-persistence-in-localstorage/
- Description: Implements [FR-3] [FR-003] Cart Persistence in localStorage
- Methods:
  * GET /api/fr-003-cart-persistence-in-localstorage/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-003-cart-persistence-in-localstorage/:id -> Fetch single entity with relational associations
  * POST /api/fr-003-cart-persistence-in-localstorage/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-003-cart-persistence-in-localstorage/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-003-cart-persistence-in-localstorage/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-004-checkout-order-process/
- Description: Implements [FR-4] [FR-004] Checkout Order Process
- Methods:
  * GET /api/fr-004-checkout-order-process/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-004-checkout-order-process/:id -> Fetch single entity with relational associations
  * POST /api/fr-004-checkout-order-process/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-004-checkout-order-process/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-004-checkout-order-process/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-005-order-history-view/
- Description: Implements [FR-5] [FR-005] Order History View
- Methods:
  * GET /api/fr-005-order-history-view/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-005-order-history-view/:id -> Fetch single entity with relational associations
  * POST /api/fr-005-order-history-view/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-005-order-history-view/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-005-order-history-view/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-006-table-reservation-booking/
- Description: Implements [FR-6] [FR-006] Table Reservation Booking
- Methods:
  * GET /api/fr-006-table-reservation-booking/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-006-table-reservation-booking/:id -> Fetch single entity with relational associations
  * POST /api/fr-006-table-reservation-booking/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-006-table-reservation-booking/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-006-table-reservation-booking/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-007-reservation-history-view/
- Description: Implements [FR-7] [FR-007] Reservation History View
- Methods:
  * GET /api/fr-007-reservation-history-view/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-007-reservation-history-view/:id -> Fetch single entity with relational associations
  * POST /api/fr-007-reservation-history-view/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-007-reservation-history-view/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-007-reservation-history-view/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-008-admin-crud-for-menu-management/
- Description: Implements [FR-8] [FR-008] Admin CRUD for Menu Management
- Methods:
  * GET /api/fr-008-admin-crud-for-menu-management/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-008-admin-crud-for-menu-management/:id -> Fetch single entity with relational associations
  * POST /api/fr-008-admin-crud-for-menu-management/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-008-admin-crud-for-menu-management/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-008-admin-crud-for-menu-management/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-009-admin-order-reservation-reporting/
- Description: Implements [FR-9] [FR-009] Admin Order & Reservation Reporting
- Methods:
  * GET /api/fr-009-admin-order-reservation-reporting/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-009-admin-order-reservation-reporting/:id -> Fetch single entity with relational associations
  * POST /api/fr-009-admin-order-reservation-reporting/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-009-admin-order-reservation-reporting/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-009-admin-order-reservation-reporting/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-010-search-multi-filter-for-menu-items/
- Description: Implements [FR-10] [FR-010] Search & Multi‑Filter for Menu Items
- Methods:
  * GET /api/fr-010-search-multi-filter-for-menu-items/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-010-search-multi-filter-for-menu-items/:id -> Fetch single entity with relational associations
  * POST /api/fr-010-search-multi-filter-for-menu-items/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-010-search-multi-filter-for-menu-items/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-010-search-multi-filter-for-menu-items/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-011-responsive-mobile-first-ui/
- Description: Implements [FR-11] [FR-011] Responsive Mobile‑First UI
- Methods:
  * GET /api/fr-011-responsive-mobile-first-ui/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-011-responsive-mobile-first-ui/:id -> Fetch single entity with relational associations
  * POST /api/fr-011-responsive-mobile-first-ui/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-011-responsive-mobile-first-ui/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-011-responsive-mobile-first-ui/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-012-analytics-dashboard-for-sales-bookings/
- Description: Implements [FR-12] [FR-012] Analytics Dashboard for Sales & Bookings
- Methods:
  * GET /api/fr-012-analytics-dashboard-for-sales-bookings/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-012-analytics-dashboard-for-sales-bookings/:id -> Fetch single entity with relational associations
  * POST /api/fr-012-analytics-dashboard-for-sales-bookings/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-012-analytics-dashboard-for-sales-bookings/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-012-analytics-dashboard-for-sales-bookings/:id -> Soft-delete (set is_deleted = true)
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