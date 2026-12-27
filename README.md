# JACART — Online Shopping & Inventory Management System (Frontend Prototype)

**Tagline:** *Shop smarter. Manage better.*

A clean, Apple-inspired, frontend-only interactive prototype built from the **JACART** Google Stitch design system for college project presentations, faculty evaluations, and live demonstrations.

> **Prototype Notice:** All products, user accounts, orders, payments, and inventory updates are simulated locally in the browser using `LocalStorage` and mock datasets. No real backend, database, or payment gateway is connected.

---

## Technology Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router DOM v7
- **Icons:** Lucide React
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Notifications:** React Hot Toast
- **State & Persistence:** React Context API + Browser `LocalStorage`
- **Deployment Target:** Vercel (static SPA with `vercel.json` rewrites)

---

## Features Implemented

### Customer Storefront
- **Homepage (`/`):** Hero showcase, category shortcuts, featured products, promotional banners, and new arrivals.
- **Product Catalog (`/products`):** 28 sample products across 4 categories (`Electronics`, `Clothing`, `Groceries`, `Others`) with search, category filter, price range filter, sorting, and empty-state recovery.
- **Product Details (`/products/:id`):** Specifications, stock availability badge, quantity selector capped at available simulated stock, Add to Cart, Buy Now, and related products.
- **Authentication (`/login`, `/register`):** Simulated login/registration with validation, password visibility toggle, and one-click **Demo Customer** / **Demo Admin** login buttons.
- **Shopping Bag (`/cart`):** Persistent cart with quantity controls and academic demonstration pricing rules (10% demo discount at ₹2,000+, 5% simulated GST, free delivery at ₹999+).
- **Simulated Checkout (`/checkout`):** Customer/address form, 4 simulated payment methods (no real card/PIN/OTP data collected), toggleable payment failure state, and **Simulate Payment** action.
- **Order Confirmation (`/orders/confirmation/:id`):** Animated confirmation screen with generated demo order ID (`ORD-2026-XXXX`).
- **My Orders (`/orders`, `/orders/:id`):** Order history with expandable details and eligible order cancellation that restores local inventory stock once.
- **Customer Profile (`/profile`):** View and edit simulated customer details and preferences.

### Admin Console
- **Admin Dashboard (`/admin`):** Live KPIs (simulated revenue, total orders, total products, demo customers), Recharts monthly sales chart, category inventory breakdown, low-stock alerts, and recent orders table.
- **Inventory Management (`/admin/inventory`):** Search, filter by category/stock status, add product, edit product, inline stock adjustment, and delete product with confirmation dialog.
- **Admin Order Management (`/admin/orders`):** Search and filter orders, inspect customer/item details, and update fulfillment status (cancelling restores stock).

### Presentation Utilities
- **Prototype Demo – Simulated Data** badge in navigation + interactive **12-Step Demo Walkthrough** modal.
- **Reset Demo Data** button in footer and admin sidebar to restore initial sample data after confirmation.

---

## Folder Structure

```text
jacart-prototype/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── common/          # ConfirmDialog, DemoGuideModal, ProductVisual, SkeletonCard, StatusBadge
│   │   ├── layout/          # Navbar, Footer, StorefrontLayout, AdminLayout
│   │   └── products/        # ProductCard
│   ├── context/             # AuthContext, CartContext, StoreContext
│   ├── data/                # products.js, users.js, orders.js
│   ├── pages/               # All 13+ storefront & admin pages
│   ├── services/            # storageService.js, pricingService.js, orderService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

---

## Local Setup & Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## Vercel Deployment Instructions

1. Push the `jacart-prototype` folder (or repository) to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Set **Root Directory** to `jacart-prototype` (if deploying from a parent repo).
4. Keep the build settings:
   - **Framework Preset:** Vite
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. `vercel.json` is already configured with SPA rewrites so direct URL access and page refreshes on any route work seamlessly.

---

## Future Backend Integration Plan

Business logic is separated into `src/services/`:
- `storageService.js` → Replace with REST/GraphQL API calls to **Java Spring Boot** + **Supabase PostgreSQL**.
- `pricingService.js` → Move discount/tax/shipping calculations to server-side checkout endpoints.
- `orderService.js` → Replace client-side stock checks with atomic database transactions and real payment gateway webhooks.
