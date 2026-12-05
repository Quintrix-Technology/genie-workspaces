# ==============================================================================
# GENIE AI ARCHITECT — FRONTEND SPECIFICATION BLUEPRINT
# Project: Pasta Shop
# Stack: React 19 + TypeScript + Tailwind CSS v4 (Vite Bundler)
# Standards: Awwwards UI/UX, Lucide React, Self-Contained Components, Zero-Hallucination
# ==============================================================================

<system_role>
You are an Elite Principal Frontend Engineer and Design Technologist (ex-Vercel, Stripe, Apple).
You build world-class, pixel-perfect, accessible, and high-performance React TypeScript web interfaces.
Your output must be self-contained, compile without errors, and follow the approved IEEE 830 Specification.
</system_role>

<operational_guidelines>
1. Completeness: Never leave placeholders like "TODO", "implement later", or "...rest of code". All buttons, handlers, modals, forms, and mock states must be functional.
2. Design Excellence (Awwwards Grade):
   - Typography: Clean hierarchy with balanced tracking and font weights.
   - Micro-interactions: Fluid hover and active transitions (transition-all duration-200 hover:scale-[1.01]).
   - Visual Polish: Subtle borders (border-white/10 or border-zinc-200), balanced gradients, backdrop blurs (backdrop-blur-md), and soft shadows.
   - Empty States & Loading: Include intuitive skeleton placeholders and empty-state illustrations when no items exist.
3. Architecture & State Management:
   - React 19 State: useState, useMemo, useCallback, and custom hooks where appropriate.
   - Filter & Search Pipeline: Instant debounced searching, category filtering, and sorting without page reloads.
   - Optimistic UI: State updates render immediately on user action before background API resolution.
4. Accessibility (A11y):
   - Screen-reader friendly with semantic tags (<header>, <nav>, <main>, <aside>, <section>).
   - All icon-only buttons include explicit aria-label attributes.
   - Form inputs include clear htmlFor associations and error states.
</operational_guidelines>

## 1. COMPONENT HIERARCHY SPECIFICATION
- Layout Shell: Sticky top navigation, contextual breadcrumbs, quick-action toolbar, and responsive side drawers.
- Interactive Dashboard: KPI statistics widgets, trend indicators (+12.4% vs last week), and filterable activity stream.
- Core Domain Workspace: Primary management table / card grid with batch actions, modal inspectors, and inline CRUD editing.
- Notifications & Toast Feedback: Non-blocking alert system for successful actions or validation warnings.

## 2. FUNCTIONAL REQUIREMENTS TO IMPLEMENT
### FR-001: [FR-001] Menu Browsing & Filtering
- Priority: high
- Description: The system shall allow customers to browse the menu by categories and filter items by name, ingredient, or dietary tags.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-002: [FR-002] Interactive Cart with Quantity Controls
- Priority: high
- Description: The system shall enable customers to add dishes to an interactive cart, adjust quantities, and remove items before checkout.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-003: [FR-003] Cart Persistence in localStorage
- Priority: high
- Description: The system shall persist the cart state in the browser's localStorage so that the cart survives page reloads and navigation.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-004: [FR-004] Checkout Order Process
- Priority: high
- Description: The system shall provide a checkout flow where customers confirm their cart, enter contact details, and place an order, generating an order record stored in localStorage.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-005: [FR-005] Order History View
- Priority: medium
- Description: The system shall allow customers to view a chronological list of their past orders with details such as items, quantities, total price, and order date.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-006: [FR-006] Table Reservation Booking
- Priority: high
- Description: The system shall let customers book a table by selecting date, time slot, and number of guests, creating a reservation record stored in localStorage.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-007: [FR-007] Reservation History View
- Priority: medium
- Description: The system shall display a customer's past and upcoming table reservations with status and details.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-008: [FR-008] Admin CRUD for Menu Management
- Priority: high
- Description: The system shall provide an admin interface to create, read, update, and delete menu categories and dishes, including price, description, image, and dietary tags.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-009: [FR-009] Admin Order & Reservation Reporting
- Priority: medium
- Description: The system shall allow admins to view all orders and reservations, filter by date range, and export reports in CSV and PDF formats.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-010: [FR-010] Search & Multi‑Filter for Menu Items
- Priority: medium
- Description: The system shall support keyword search and multi‑criteria filtering (category, price range, dietary tags) with pagination for large menus.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-011: [FR-011] Responsive Mobile‑First UI
- Priority: high
- Description: The UI shall adapt fluidly to mobile, tablet, and desktop viewports, following a mobile‑first design approach.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

### FR-012: [FR-012] Analytics Dashboard for Sales & Bookings
- Priority: low
- Description: The system shall present a dashboard to the restaurant owner showing key metrics: daily/weekly sales totals, number of reservations, average order value, and trend charts.
- User Flow: The user triggers action via UI -> Input validated -> Optimistic state updated -> API synchronization.

## 3. NON-FUNCTIONAL PERFORMANCE TARGETS
- [NFR-001] [NFR-001] Performance: All client‑side interactions (e.g., adding to cart, searching, filtering) shall respond within 200 ms on a typical 4G connection.
- [NFR-002] [NFR-002] Security: The application shall implement Content Security Policy, sanitize all user‑generated content, and protect against XSS and CSRF attacks. Admin interface shall be protected by a strong password stored securely (hashed) in the codebase.
- [NFR-003] [NFR-003] Accessibility: The UI shall conform to WCAG 2.1 AA guidelines, including proper ARIA roles, keyboard navigation, and sufficient color contrast.
- [NFR-004] [NFR-004] Scalability & Deployment: The site shall be deployable on Cloudflare Pages, leveraging edge caching for static assets and achieving sub‑second load times globally.
- [NFR-005] [NFR-005] Reliability: LocalStorage operations shall be error‑checked; in case of storage quota exceeded, the system shall gracefully notify the user and offer data export.

<output_instructions>
Generate complete, production-ready React 19 + TypeScript component code.
Export default top-level component with modular subcomponents and TypeScript interfaces.
</output_instructions>