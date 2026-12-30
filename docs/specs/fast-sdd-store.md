# Fast SDD: Fashion Storefront, AI Fitting Room & Staff Dashboard

## 1. Goal
Build a complete, modern fashion e-commerce platform inspired by the reference dark-luxury storefront with an interactive **AI Fitting Room**, **customer body-measurement profiles**, **staff order-approval dashboard**, **owner-managed RBAC staff accounts**, and a **mobile app experience**.

## 2. Scope (MVP Phase)
### A. Customer Storefront (`MVP/web/`) & Mobile Simulation (`MVP/mobile/`)
- **Navigation & Shell**: `HOME`, `SHOP`, `NEW ARRIVALS`, `SALE`, centered `STORE` logo, `AR/EN` language switcher (RTL/LTR), Dark/Light theme toggle, `⌘K` Quick Search modal, Account/Profile drawer, Cart drawer with live badge.
- **Catalog, Filters & Sorting**: Filter by category, price range (`IQD` / `د.ع`), size, color, rating, and Reset Filters; sort by Newest, Price (Low/High), Top Rated.
- **Product Cards & Details**: Wishlist heart, rating badge (`★ 4.3`), hanger button (send directly to Fitting Room), sale badge, quick add-to-bag, and detailed modal with size/color selection & AI size recommendation.
- **Customer Account & Body Measurements**: Registration/profile with name, `+964` Iraqi phone validation (10/11 digits), height (cm), weight (kg), fit preference (Slim / Regular / Oversized).
- **AI Fitting Room**: Interactive mannequin preview with layered outfit composition, smooth animations, zoom modal, "Your picks" piece stack with remove buttons, AI fit/size insight using user's height & weight, "Your API key" modal for AI try-on, and "Start over".
- **Checkout & Orders**: Cart management, Iraqi phone & address form, order placement, and live order status tracking.
- **Async States**: Delayed Skeleton screens (`>150ms` threshold, no artificial delay), empty states, validation errors, and preserved route/filter/tab state on reload.

### B. Staff & Owner Dashboard (`MVP/dashboard/`)
- **Order Management & Approval**: View incoming customer orders, inspect items/measurements/address, approve/reject/advance status (`Pending` → `Approved` → `Preparing` → `Shipped` → `Delivered`).
- **Owner RBAC & Staff Management**: Owner can create staff accounts, assign **custom job titles** (e.g. مدير مبيعات، مشرف طلبات، أمين مخزن) and **granular permissions** (view orders, approve orders, manage products, manage inventory, manage staff, view analytics, manage discounts), plus role-switcher preview to test permissions live.
- **Products, Inventory & Analytics**: Add/edit products in IQD, stock levels, sales KPIs.

## 3. Acceptance Criteria
1. All UI text is 100% translated in Arabic (RTL) and English (LTR) with Western digits (`0-9`) and `Tajawal` font.
2. Currency displays in Iraqi Dinar (`د.ع` / `IQD`) consistently.
3. Dark & Light theme switching works across all three MVP apps without contrast issues.
4. Customer can save body measurements (height, weight, fit) and see AI size recommendations + animated Fitting Room layering.
5. Staff dashboard enforces RBAC permissions per staff account and supports order approval workflow.
6. All source files comply with `maxFileLines: 300` and mandatory Line 1 Arabic header.
