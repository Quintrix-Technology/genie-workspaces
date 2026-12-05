# Software Requirements Specification (SRS)  
**Project:** Pasta Shop (Bella Pasta)  
**Version:** 1.0 – 2026‑12‑05  
**Prepared by:** GENIE Lead Requirements Engineer & Systems Architect  

---  

## 1. Introduction  

### 1.1 Purpose  
This document defines the complete set of software requirements for the **Pasta Shop** web application. It serves as the contractual baseline between the product owner, development team, QA, and any external stakeholders. All functional and non‑functional requirements are derived from the validated requirements JSON supplied by the client and are expressed in a manner that is testable, traceable, and unambiguous.  

### 1.2 Document Conventions & Scope  

| Symbol / Notation | Meaning |
|-------------------|---------|
| **FR‑xxx** | Functional Requirement identifier (e.g., FR‑001) |
| **NFR‑xxx** | Non‑Functional Requirement identifier (e.g., NFR‑001) |
| **UC‑xxx** | Use‑Case identifier (see Section 5.1) |
| **TC‑xxx** | Test‑Case identifier (see Section 5.2) |
| **↑** | “must” – mandatory requirement |
| **→** | “should” – desirable but not mandatory |
| **[ ]** | Optional element |
| **{ }** | Placeholder for runtime values |
| **⟨ ⟩** | Data type or format (e.g., ⟨UUID⟩) |

All requirements are expressed in **active voice**, **present tense**, and are **atomic** (one requirement per statement).  

### 1.3 Intended Audience & Reading Suggestions  

| Audience | Reason for Reading | Suggested Sections |
|----------|--------------------|--------------------|
| Product Owner / Business Stakeholders | Verify that business goals are captured | 1, 2, 5 |
| UI/UX Designers | Understand UI constraints, accessibility, responsiveness | 1.4, 2.5, 3.1, 3.3 |
| Front‑End Developers | Implement features, respect architecture, data contracts | 2, 3, 4 |
| QA Engineers | Derive test cases, traceability, acceptance criteria | 3, 5 |
| DevOps / Release Engineers | Deploy, monitor performance, scalability | 2.4, 4.1, 5 |
| Security Auditors | Review security controls, CSP, hashing | 3.3, 5.3 |

### 1.4 Product Overview & Strategic Goals  

Pasta Shop is a **mobile‑first, client‑side web application** that enables customers to browse a dynamic menu, manage a shopping cart, place orders, and reserve tables. An **admin dashboard** provides authenticated staff with CRUD capabilities for menu items, reporting, and analytics. All data is persisted in the browser’s **localStorage** to keep the solution lightweight and fully static, allowing deployment on **Cloudflare Pages** with edge caching.  

Strategic goals:  

1. **Fast, frictionless ordering** – UI interactions ≤ 200 ms on 4G.  
2. **Zero‑server architecture** – all core features operate offline after initial load.  
3. **Secure admin access** – hashed password, CSP, XSS/CSRF mitigations.  
4. **Scalable, globally fast delivery** – edge‑cached static assets.  
5. **Maintainable code base** – clear component boundaries, typed data models, exhaustive traceability.  

---  

## 2. Overall Description  

### 2.1 Product Perspective & Context  

| Aspect | Description |
|--------|-------------|
| **System Type** | Single‑page application (SPA) built with **React 18** (or compatible framework) and **Tailwind CSS v4**. |
| **External Interfaces** | Browser (HTML5, CSS3, ES2022), Cloudflare Pages CDN, optional serverless functions for future extensions. |
| **Data Persistence** | `localStorage` keys: `bellaPasta_menu`, `bellaPasta_cart`, `bellaPasta_orders`, `bellaPasta_reservations`. |
| **Interaction Model** | Users interact via touch or mouse; all state changes are reflected instantly in the UI (real‑time totals, pagination, etc.). |
| **Deployment** | Static site generated at build time, uploaded to Cloudflare Pages; assets cached at edge locations. |

### 2.2 Product Features & Capability Summary  

| Capability | Source Requirement(s) |
|------------|------------------------|
| Menu browsing, search, filter, pagination | FR‑001 |
| Interactive cart with quantity controls & persistence | FR‑002, FR‑003 |
| Checkout with contact validation & order storage | FR‑004 |
| Order history view & date‑range filter | FR‑005 |
| Table reservation booking (date, time slot, guest count) | FR‑006 |
| Reservation history view & status filter | FR‑007 |
| Admin CRUD for menu categories & dishes | FR‑008 |
| Admin reporting (orders & reservations, CSV/PDF export) | FR‑009 |
| Owner analytics dashboard (sales, bookings, trends) | FR‑010 |
| Mobile‑first responsive UI, touch‑friendly controls | FR‑011 |
| Admin login with hashed password | FR‑012 |
| Automatic purge of records > 12 months | FR‑013 |
| Performance ≤ 200 ms per interaction | NFR‑001 |
| Security (CSP, sanitisation, bcrypt) | NFR‑002 |
| Accessibility (WCAG 2.1 AA) | NFR‑003 |
| Edge‑cached deployment, sub‑second global load | NFR‑004 |
| Robust localStorage error handling | NFR‑005 |

### 2.3 User Classes and Characteristics  

| Role | Description | Permissions | Typical Persona |
|------|-------------|-------------|-----------------|
| **Guest Customer** | Visitor browsing the menu, adding items to cart, checking out as a guest. | View menu, use cart, place order, make reservation, view own order/reservation history. | *Maria, 28, busy professional, orders lunch on mobile.* |
| **Registered Customer** *(optional future)* | Same as Guest but with saved preferences. | Same as Guest + saved addresses (future). | *Luca, 35, frequent diner.* |
| **Admin** | Staff member managing menu, viewing reports, accessing analytics. | Full CRUD on menu, view/export all orders & reservations, access analytics dashboard. | *Chef Giulia, 42, oversees kitchen & inventory.* |
| **Owner** | Business owner with read‑only access to analytics and reports. | View analytics, export reports. | *Marco, 50, owner of Bella Pasta.* |

### 2.4 Operating Environment & Technology Stack  

| Layer | Technology |
|-------|------------|
| **Client Runtime** | Modern browsers (Chrome ≥ 90, Safari ≥ 14, Edge ≥ 90, Firefox ≥ 88) on desktop, tablet, or mobile. |
| **Language** | JavaScript (ES2022) + TypeScript for static typing. |
| **Framework** | React 18 (or compatible) with functional components & hooks. |
| **Styling** | Tailwind CSS v4 (mobile‑first). |
| **State Management** | React Context + `useReducer` (or Redux Toolkit). |
| **Persistence** | `window.localStorage` (wrapped with safe API). |
| **Build & Deploy** | Vite/webpack → static assets → Cloudflare Pages (edge caching). |
| **Security** | CSP header, bcrypt (client‑side hashing), DOMPurify for sanitisation. |
| **Testing** | Jest + React Testing Library (unit), Cypress (E2E). |
| **Analytics (future)** | Optional integration with Plausible or similar privacy‑first service. |

### 2.5 Design and Implementation Constraints  

1. **No server‑side database** – all persistent data must reside in `localStorage`.  
2. **Hard‑coded admin password** – stored as a bcrypt hash in source; must never be exposed in plain text.  
3. **LocalStorage quota** – typical browsers allow ~5 MB; the app must handle `QuotaExceededError`.  
4. **Static deployment** – no runtime server; any dynamic processing must be performed client‑side.  
5. **Tailwind v4** – all UI components must use utility‑first classes; no external CSS frameworks.  

### 2.6 Assumptions and Dependencies  

| Assumption | Rationale |
|------------|-----------|
| Users have JavaScript enabled. | Core SPA functionality depends on JS. |
| Browsers support `localStorage` and `fetch` APIs. | Required for persistence and optional future APIs. |
| Timezone of the client device is accurate. | Reservation slots and order timestamps rely on local time. |
| Admin password hash is generated with bcrypt 12 rounds. | Provides sufficient security for a static site. |
| Cloudflare Pages edge caching is enabled for all static assets. | Meets scalability & performance NFR‑004. |
| Users will not deliberately tamper with `localStorage` data. | Integrity checks (FR‑003) mitigate accidental corruption. |

---  

## 3. Specific Requirements  

### 3.1 External Interface Requirements  

#### 3.1.1 User Interfaces  

| UI Screen | Primary Elements | Navigation |
|-----------|------------------|------------|
| **Home / Menu** | Search bar, filter panel (category, price range, dietary tags), paginated list of dishes (≤ 20 per page), pagination controls (Prev/Next). | Header → Menu |
| **Cart** | List of cart items with +/- quantity controls, remove button, subtotal, total, “Proceed to Checkout” button. | Header → Cart |
| **Checkout** | Contact form (name, email, phone), order summary, “Place Order” button, validation messages. | Cart → Checkout |
| **Order History** | Chronological list of orders, filter by date range, order details modal. | Header → Order History |
| **Reservation** | Date picker, time‑slot selector (30‑min increments, 11:00‑22:00), guest count selector (1‑8), “Book Table” button. | Header → Reservation |
| **Reservation History** | List of past/upcoming reservations, status badge, filter controls. | Header → Reservation History |
| **Admin Dashboard** | Sidebar navigation (Menu Management, Orders, Reservations, Reports, Analytics), login modal, content area per module. | `/admin` route (protected) |
| **Login Modal** (Admin) | Password input, “Login” button, error toast. | Admin Dashboard → Login |

All interactive elements meet the **44 × 44 px** minimum touch target size (FR‑011).  

#### 3.1.2 Software Interfaces  

| Interface | Description | Protocol / Format |
|-----------|-------------|-------------------|
| **LocalStorage API** | Wrapper library `storageService` exposing `get(key)`, `set(key, value)`, `remove(key)`. Handles JSON serialization, error catching, and quota checks. | JavaScript `localStorage` (key/value strings). |
| **Menu Data Load** | At build time, a static JSON file `menu.json` is bundled and loaded via `fetch('/menu.json')`. | `application/json` |
| **Export Service** (Admin) | Generates CSV and PDF files from order/reservation data. Uses `Blob` and `FileSaver`. | `text/csv`, `application/pdf` |
| **Optional Serverless API** (future) | Placeholder for `/api/health` health‑check endpoint. | HTTP GET, JSON response. |

#### 3.1.3 Hardware / Network Requirements  

| Requirement | Detail |
|-------------|--------|
| **Network** | Minimum 4G bandwidth to meet NFR‑001 (≤ 200 ms UI response). |
| **Device** | Any device capable of rendering HTML5/CSS3 and executing JavaScript (desktop, tablet, smartphone). |
| **Storage** | Browser `localStorage` quota ≥ 5 MB; app must gracefully handle quota exceed (NFR‑005). |

---

### 3.2 System Features & Functional Requirements  

> **Notation** – Each functional requirement is presented as a table with the fields **ID**, **Title**, **Priority**, **Description**, **Inputs**, **Processing Logic**, **Outputs**, **Error Handling**.

| ID | Title | Priority | Description | Inputs | Processing Logic | Outputs | Error Handling |
|----|-------|----------|-------------|--------|------------------|---------|----------------|
| **FR‑001** | Menu Browsing, Searching, and Filtering with Pagination | High | Customers can view the full menu, search by keyword, and apply filters for category, price range, and dietary tags. Results are paginated (≤ 20 items per page) with navigation controls. | • Search term (string) <br>• Selected categories (array) <br>• Price range (min, max) <br>• Dietary tags (array) <br>• Page number (int) | 1. Load full menu from `bellaPasta_menu` (or static JSON). <br>2. Apply search (case‑insensitive substring). <br>3. Apply filters (AND logic). <br>4. Compute total pages = ceil(filteredCount / 20). <br>5. Slice items for requested page. | • Paginated list of dishes (≤ 20) <br>• Pagination metadata (currentPage, totalPages) | • If page number > totalPages → clamp to last page and display warning toast. |
| **FR‑002** | Interactive Cart with Quantity Controls | High | Users can add dishes to a cart, adjust quantities using +/- controls, and remove items. Cart totals update in real time and persist in `localStorage`. | • Dish ID (string) <br>• Quantity change (+1 / –1) <br>• Remove action | 1. Retrieve cart from `bellaPasta_cart`. <br>2. If dish not present, add with quantity = 1. <br>3. On +/-: increment/decrement quantity (min 1). <br>4. Recalculate subtotal per item and cart total. <br>5. Store updated cart back to `localStorage`. | • Updated cart object (items, totals) <br>• UI reflects new totals instantly | • If `localStorage` write fails → show modal (see NFR‑005). |
| **FR‑003** | Cart Persistence and Integrity | High | On app load, the cart is rehydrated from `bellaPasta_cart`. The system validates that stored items still exist in the current menu and are available; unavailable items are removed and the user is notified. | • Stored cart JSON <br>• Current menu catalog | 1. Load cart and menu. <br>2. For each cart item, verify dish ID exists and `availability === true`. <br>3. Remove invalid items, collect list of removed items. <br>4. Update cart in `localStorage`. | • Cleaned cart object <br>• Notification toast listing removed items (if any) | • If parsing fails → clear cart and show error toast. |
| **FR‑004** | Checkout Order Process | High | Users confirm the cart, enter validated contact details, and place an order. An order record (UUID, timestamp, items, total) is stored under `bellaPasta_orders`. Cart is cleared after successful checkout. | • Cart object <br>• Contact fields: name, email, phone | 1. Validate contact fields (non‑empty, email format, phone regex). <br>2. Generate UUID (`crypto.randomUUID()`). <br>3. Build order record with timestamp (`new Date().toISOString()`). <br>4. Append order to existing orders array in `localStorage`. <br>5. Clear cart (`bellaPasta_cart`). | • Order record persisted <br>• Success confirmation UI | • Validation failure → inline field errors. <br>• Storage error → modal with export option (NFR‑005). |
| **FR‑005** | Order History View | Medium | Customers can view a chronological list of past orders, sorted newest first. Each record shows items, quantities, total price, order date, and status (Pending/Completed). Users can filter by date range. | • Optional date range (start, end) | 1. Load orders from `bellaPasta_orders`. <br>2. Sort descending by timestamp. <br>3. If date filter supplied, keep orders where timestamp ∈ range. | • Rendered list of order cards | • No orders → display “No orders found” placeholder. |
| **FR‑006** | Table Reservation Booking | High | Customers book a table by selecting a future date, a 30‑minute time slot within operating hours (11:00‑22:00), and number of guests (max 8). System validates slot availability and stores reservation under `bellaPasta_reservations`. | • Date (YYYY‑MM‑DD) <br>• Time slot (HH:MM) <br>• Guest count (1‑8) | 1. Verify date is future (≥ today). <br>2. Verify time slot aligns to 30‑min increments and within 11:00‑22:00. <br>3. Load existing reservations; count reservations for same date‑time. <br>4. If count < maxTables (configurable, default 10) → accept; else reject. <br>5. Create reservation record with UUID, timestamp, status = “Confirmed”. <br>6. Persist to `localStorage`. | • Reservation record persisted <br>• Confirmation UI | • Slot unavailable → toast “Selected slot is fully booked”. <br>• Invalid input → inline validation messages. |
| **FR‑007** | Reservation History View | Medium | Users can view past and upcoming reservations with status indicators (Confirmed/Cancelled). Records are filterable by date and status. | • Optional date range <br>• Optional status filter | 1. Load reservations from `bellaPasta_reservations`. <br>2. Apply date and status filters. <br>3. Sort ascending by reservation date. | • Rendered list of reservation cards | • No matching reservations → placeholder message. |
| **FR‑008** | Admin CRUD for Menu Management | High | Authenticated admins can create, read, update, and delete menu categories and dishes. Each dish includes name, description, price, image URL, availability flag, and dietary tags. Changes propagate instantly to the public site. | • Admin session token (in‑memory) <br>• Dish/category data payloads | 1. Verify admin session (password hash match). <br>2. For **Create**: generate UUID for dish/category, append to `bellaPasta_menu`. <br>3. For **Read**: return current menu JSON. <br>4. For **Update**: locate by ID, merge changes, persist. <br>5. For **Delete**: remove entity; if category, cascade delete dishes. <br>6. Emit UI refresh event. | • Updated menu persisted <br>• Success toast | • Unauthorized attempt → redirect to login modal. <br>• Validation error (e.g., negative price) → inline error. |
| **FR‑009** | Admin Order & Reservation Reporting | Medium | Admins can view all orders and reservations, filter by date range, and export reports in CSV and PDF formats. Export files include headers and generation timestamps. | • Date range (start, end) <br>• Export format (CSV / PDF) | 1. Load orders/reservations. <br>2. Apply date filter. <br>3. Generate tabular data. <br>4. For CSV: `Blob` with `text/csv`; for PDF: use `jsPDF` library. <br>5. Trigger download with filename `BellaPasta_<type>_<timestamp>.<ext>`. | • Downloaded file on client side | • No data → disable export button and show tooltip. |
| **FR‑010** | Analytics Dashboard for Sales & Bookings | Low | Owner dashboard displays daily/weekly sales totals, total reservations, average order value, and trend charts over selectable date ranges. Data is computed from `localStorage` records and refreshed every 5 minutes. | • Selected date range | 1. Aggregate orders & reservations for range. <br>2. Compute metrics: total sales, total reservations, avg order value, daily/weekly series. <br>3. Render charts using Chart.js. <br>4. Set interval timer (5 min) to recompute. | • Updated charts and metric cards | • If computation exceeds 200 ms → defer to Web Worker (maintain NFR‑001). |
| **FR‑011** | Responsive Mobile‑First UI | High | UI follows mobile‑first principles, adapts to tablet and desktop viewports using Tailwind CSS v4. All interactive elements are at least 44 × 44 px. | – | 1. Design breakpoints: `sm` (≥ 640 px), `md` (≥ 768 px), `lg` (≥ 1024 px). <br>2. Use Tailwind utility classes for layout. <br>3. Verify touch target size via automated UI tests. | – | – |
| **FR‑012** | Admin Access Security | High | Admin login uses a hard‑coded bcrypt‑hashed password stored in the codebase. On login, entered password is hashed client‑side and compared; only a match grants dashboard access. | • Password entered by admin | 1. Load hard‑coded hash (`ADMIN_HASH`). <br>2. Hash entered password with bcrypt (same salt/rounds). <br>3. Compare hashes. <br>4. If match → set in‑memory flag `isAdminAuthenticated = true`. | • Authenticated session flag (in memory) | • Mismatch → show error toast “Invalid credentials”. |
| **FR‑013** | Auto‑Purge Old Records | Medium | Order and reservation records older than 12 months are automatically deleted during app initialization or when a new record is added. Users are notified if an old record was purged. | – | 1. Compute cutoff date = now – 12 months. <br>2. Filter `bellaPasta_orders` and `bellaPasta_reservations` to keep only records ≥ cutoff. <br>3. If any deletions occurred, show toast “X old records were removed”. | – | – |

### 3.3 Non‑Functional Requirements  

| ID | Title | Description | Priority | Acceptance Criteria |
|----|-------|-------------|----------|---------------------|
| **NFR‑001** | Performance | All client‑side interactions (add to cart, search, filter, checkout) must complete within **200 ms** on a standard 4G connection, measured from UI event to UI update. | High | Automated performance tests (Lighthouse, Cypress) report ≤ 200 ms for each interaction under throttled 4G network. |
| **NFR‑002** | Security | • Content Security Policy (CSP) allows only inline scripts for admin password hashing. <br>• All user‑generated content is sanitized (DOMPurify). <br>• XSS and CSRF protections are in place. <br>• Admin password stored as bcrypt hash; never exposed in plain text. | High | Security audit confirms CSP header, no unsafe‑eval, no external script injection, and bcrypt hash is present only in source. |
| **NFR‑003** | Accessibility | UI complies with **WCAG 2.1 AA**: ARIA labels on all interactive elements, full keyboard navigation, visible focus states, color contrast ≥ 4.5:1. | Medium | Accessibility testing (axe-core) reports zero violations at AA level. |
| **NFR‑004** | Scalability & Deployment | Site is deployed on **Cloudflare Pages** with edge caching of all static assets. Load time from any global edge node must be **< 1 second** for the initial page load. | High | WebPageTest from at least three geographic locations shows first‑byte ≤ 200 ms, full page ≤ 1 s. |
| **NFR‑005** | Reliability | All `localStorage` operations are wrapped in try/catch. On `QuotaExceededError`, the app displays a modal notifying the user, offers data export, and allows clearing old records. | Medium | Simulated quota exceed in test environment triggers modal with correct options; after user clears data, app continues without crash. |

### 3.4 Business Rules & Logic Workflows  

| Rule ID | Description |
|---------|-------------|
| **BR‑01** | **Cart‑Menu Consistency** – When rehydrating the cart (FR‑003), any cart item whose dish is no longer present **or** has `availability = false` must be removed and the user notified. |
| **BR‑02** | **Reservation Capacity** – Maximum simultaneous reservations per 30‑min slot is configurable (`MAX