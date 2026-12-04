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
### Route: /api/fr-001-sticky-navigation-bar-with-anchor-links/
- Description: Implements [FR-1] [FR-001] Sticky Navigation Bar with Anchor Links
- Methods:
  * GET /api/fr-001-sticky-navigation-bar-with-anchor-links/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-001-sticky-navigation-bar-with-anchor-links/:id -> Fetch single entity with relational associations
  * POST /api/fr-001-sticky-navigation-bar-with-anchor-links/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-001-sticky-navigation-bar-with-anchor-links/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-001-sticky-navigation-bar-with-anchor-links/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-002-hero-section-with-prominent-call-to-action/
- Description: Implements [FR-2] [FR-002] Hero Section with Prominent Call-to-Action
- Methods:
  * GET /api/fr-002-hero-section-with-prominent-call-to-action/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-002-hero-section-with-prominent-call-to-action/:id -> Fetch single entity with relational associations
  * POST /api/fr-002-hero-section-with-prominent-call-to-action/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-002-hero-section-with-prominent-call-to-action/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-002-hero-section-with-prominent-call-to-action/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-003-interactive-map-directions-embed/
- Description: Implements [FR-3] [FR-003] Interactive Map & Directions Embed
- Methods:
  * GET /api/fr-003-interactive-map-directions-embed/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-003-interactive-map-directions-embed/:id -> Fetch single entity with relational associations
  * POST /api/fr-003-interactive-map-directions-embed/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-003-interactive-map-directions-embed/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-003-interactive-map-directions-embed/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-004-digital-menu-showcase/
- Description: Implements [FR-4] [FR-004] Digital Menu Showcase
- Methods:
  * GET /api/fr-004-digital-menu-showcase/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-004-digital-menu-showcase/:id -> Fetch single entity with relational associations
  * POST /api/fr-004-digital-menu-showcase/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-004-digital-menu-showcase/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-004-digital-menu-showcase/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-005-photo-gallery-carousel/
- Description: Implements [FR-5] [FR-005] Photo Gallery Carousel
- Methods:
  * GET /api/fr-005-photo-gallery-carousel/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-005-photo-gallery-carousel/:id -> Fetch single entity with relational associations
  * POST /api/fr-005-photo-gallery-carousel/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-005-photo-gallery-carousel/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-005-photo-gallery-carousel/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-006-contact-business-information-footer/
- Description: Implements [FR-6] [FR-006] Contact & Business Information Footer
- Methods:
  * GET /api/fr-006-contact-business-information-footer/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-006-contact-business-information-footer/:id -> Fetch single entity with relational associations
  * POST /api/fr-006-contact-business-information-footer/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-006-contact-business-information-footer/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-006-contact-business-information-footer/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-007-smooth-scroll-interactions/
- Description: Implements [FR-7] [FR-007] Smooth Scroll Interactions
- Methods:
  * GET /api/fr-007-smooth-scroll-interactions/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-007-smooth-scroll-interactions/:id -> Fetch single entity with relational associations
  * POST /api/fr-007-smooth-scroll-interactions/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-007-smooth-scroll-interactions/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-007-smooth-scroll-interactions/:id -> Soft-delete (set is_deleted = true)
- Request Body Schema:
  {
    "title": "string (min 1, max 255)",
    "status": "string (active | archived | pending)",
    "payload": "object"
  }
- HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Error

### Route: /api/fr-008-mobile-first-responsive-design/
- Description: Implements [FR-8] [FR-008] Mobile-First Responsive Design
- Methods:
  * GET /api/fr-008-mobile-first-responsive-design/?search=&filter=&page=1&limit=20 -> Paginated list with multi-column filtering
  * GET /api/fr-008-mobile-first-responsive-design/:id -> Fetch single entity with relational associations
  * POST /api/fr-008-mobile-first-responsive-design/ -> Create record with schema validation and default timestamp
  * PATCH /api/fr-008-mobile-first-responsive-design/:id -> Partial mutation with optimistic lock check
  * DELETE /api/fr-008-mobile-first-responsive-design/:id -> Soft-delete (set is_deleted = true)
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