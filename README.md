# Mesho — QR Restaurant Ordering (React Frontend)

A React frontend for the QR-based restaurant management system, built to sit in
front of the planned Laravel REST API. It currently runs entirely on **dummy
data** (`src/data/dummyData.js`) behind a mock API layer (`src/api/mockApi.js`)
that mirrors the real endpoints, so wiring up the real backend later is a
drop-in swap rather than a rewrite.

## Stack

- React 18 + Vite
- React Router v6
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- Context API for state (cart, auth/role, language) — no Redux needed at this scale
- `react-hot-toast` for notifications
- `qrcode.react` for generating real, scannable table QR codes
- `lucide-react` for icons

## Getting started

Requires Node 18+ (tested with Node 22 in this environment; your Node 24 /
npm 11 will work fine too).

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`). You'll land on
a role picker — pick **Customer**, **Admin**, **Waiter**, or **Kitchen** to
preview that dashboard. This screen stands in for (a) a customer scanning a
table QR code, and (b) staff logging in via Sanctum — replace it with real
auth when the backend is ready.

```bash
npm run build      # production build to dist/
npm run preview    # preview the production build locally
```

## Project structure

```
src/
  api/mockApi.js         # Mock REST client — swap internals for axios calls to Laravel
  data/dummyData.js       # ALL dummy data lives here (categories, menu, tables, staff, orders…)
  i18n/                   # Language system (English + Bengali out of the box)
  context/                # CartContext (per-table, session-scoped) + AuthContext (role)
  layouts/                # CustomerLayout, AdminLayout, WaiterLayout, KitchenLayout
  pages/customer/         # Menu, Cart, Checkout, Order tracking
  pages/admin/            # Dashboard, Categories, Menu items, Tables, QR codes,
                           # Orders, Payments, Staff, Reports, Settings
  pages/waiter/           # Dashboard, Payment requests, Active tables
  pages/kitchen/          # Kitchen display (New / Preparing / Ready columns)
  components/             # Shared + role-specific UI pieces
  utils/                  # formatCurrency, timeAgo, order-status helpers
```

## How the business workflow is modeled

- Visiting `/menu/table/:table` simulates scanning a table's QR code — no
  login required, exactly like the spec.
- An order is created in `waiting_payment` status and is **never** shown to
  the kitchen until payment is confirmed:
  - **Pay online** → `orderApi.payOnline()` simulates a successful gateway
    callback and immediately flips the order to `kitchen_received`.
  - **Pay to waiter** → `orderApi.requestWaiter()` creates a pending call;
    only `waiterApi.confirmPayment()` (from the Waiter dashboard) moves the
    order into `kitchen_received`.
- The customer's order-tracking page polls the mock API every few seconds,
  standing in for a Laravel Reverb/Echo broadcast of `order.status.updated`.
  Because the mock "database" lives in memory for the browser tab, you can
  open the Kitchen or Waiter dashboard in another tab of the same session and
  watch the customer's tracking page update as you advance the order.
- Kitchen staff advance orders `kitchen_received → preparing → ready → served`
  from a three-column display, matching the "Kitchen: New Orders / Preparing /
  Ready Orders" module list in the brief.

## Language switching

The globe icon in the header (customer app and every staff dashboard) toggles
between English and Bengali (বাংলা). Translations live in
`src/i18n/translations.js` as a flat dictionary — add a new locale by adding a
key there and to `LANGUAGES` in `src/i18n/LanguageContext.jsx`. The selection
is remembered in `localStorage` across visits.

## Wiring up the real Laravel API

Every function in `src/api/mockApi.js` is written with the same signature and
return shape the real endpoints from the spec would have
(`GET /api/menu/{table}`, `POST /api/orders`, `POST /api/payments/online`,
`POST /api/payments/request-waiter`, `POST /api/payments/confirm`,
`PUT /api/orders/{id}/status`, …). To connect the real backend:

1. Add an `axios` instance (base URL, Sanctum cookie/token handling).
2. Replace each function body with the matching `axios` call.
3. Leave the call sites in components untouched — they already await these
   functions and expect the same shapes.
4. Swap the polling in `OrderTrackingPage`, `WaiterDashboard`, and
   `KitchenDisplay` for Laravel Echo channel subscriptions when Reverb is
   wired up.

## Notes

- Cart contents are stored in `sessionStorage`, scoped per table number, so
  refreshing the menu page doesn't lose the customer's cart, but a different
  table starts fresh.
- Role sessions (`AuthContext`) are a lightweight stand-in for Sanctum —
  picking a role from the landing page "logs in" as the first staff member
  with that role from the dummy data.
