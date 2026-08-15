# Spice — QR Restaurant Management System (React Frontend)

A modern React frontend for **Spice**, a QR-based restaurant management system designed for digital menu browsing, table ordering, payment workflows, kitchen operations, and restaurant administration.

This frontend is built as a standalone application that communicates with a planned **Laravel REST API backend**. Currently, it operates using a mock API layer (`src/api/mockApi.js`) with local development data (`src/data/dummyData.js`) that follows the same structure as the upcoming backend endpoints, allowing a smooth transition to the production API without major frontend changes.

---

## Features

### Customer Experience
<<<<<<< HEAD

=======
>>>>>>> 6d36695f7cb6d93cd6cdd6fe4cb05534e485def6
- Scan table QR code to access digital menu
- Browse categories and menu items
- Add items to cart
- Place orders without customer registration
- Track order status
- Support online payment and waiter payment requests

### Restaurant Management
<<<<<<< HEAD

=======
>>>>>>> 6d36695f7cb6d93cd6cdd6fe4cb05534e485def6
- Admin dashboard
- Menu and category management
- Table management
- QR code generation
- Order management
- Payment tracking
- Staff management
- Reports overview

### Staff Operations
<<<<<<< HEAD

=======
>>>>>>> 6d36695f7cb6d93cd6cdd6fe4cb05534e485def6
- Waiter dashboard for payment confirmation
- Kitchen Display System (KDS)
- Order status workflow:

```
Waiting Payment
        ↓
Kitchen Received
        ↓
Preparing
        ↓
Ready
        ↓
Served
```

### Additional Features
<<<<<<< HEAD

=======
>>>>>>> 6d36695f7cb6d93cd6cdd6fe4cb05534e485def6
- English / Bengali language support
- Responsive design
- Role-based dashboards
- Toast notifications
- QR code generation

---

## Tech Stack

- React 18
- Vite
- React Router v6
- Tailwind CSS
- Context API (Cart, Authentication, Language state)
- Axios (planned API integration)
- react-hot-toast
- qrcode.react
- lucide-react

---

## Getting Started

### Prerequisites

- Node.js 18+

(Tested with Node.js 22)

### Installation

```bash
git clone https://github.com/DipSarker/spice-frontend.git

cd spice-frontend

npm install
```

### Run Development Server

```bash
npm run dev
```

Open the displayed local URL:

```
http://localhost:5173
```

The application currently starts with a role selection screen where you can preview:

- Customer
- Admin
- Waiter
- Kitchen

This simulates QR scanning and staff authentication before Laravel Sanctum integration.

---

## Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Project Structure

```
src/
│
├── api/
│   └── mockApi.js              # Mock REST API layer (replace with Laravel API calls)
│
├── data/
│   └── dummyData.js            # Development data for menus, tables, orders, staff
│
├── i18n/
│   └── translations.js          # English and Bengali translations
│
├── context/
│   ├── CartContext.jsx          # Cart state management
│   ├── AuthContext.jsx          # Authentication and role handling
│   └── LanguageContext.jsx     # Language management
│
├── layouts/
│   ├── CustomerLayout.jsx
│   ├── AdminLayout.jsx
│   ├── WaiterLayout.jsx
│   └── KitchenLayout.jsx
│
├── pages/
│   ├── customer/
│   │   ├── Menu
│   │   ├── Cart
│   │   ├── Checkout
│   │   └── Order Tracking
│   │
│   ├── admin/
│   │   ├── Dashboard
│   │   ├── Menu Management
│   │   ├── Table Management
│   │   ├── QR Management
│   │   ├── Orders
│   │   ├── Payments
│   │   └── Reports
│   │
│   ├── waiter/
│   │   └── Payment Requests
│   │
│   └── kitchen/
│       └── Kitchen Display System
│
├── components/
│   └── Shared and reusable UI components
│
└── utils/
    ├── Currency formatting
    ├── Date helpers
    └── Order status utilities
```

---

## Application Workflow

### Customer Ordering Flow

1. Customer scans table QR code.
2. System opens the table-specific menu.
3. Customer selects food items.
4. Customer places an order.
5. Order enters:

```
waiting_payment
```

6. Payment confirmation moves the order to:

```
kitchen_received
```

7. Kitchen staff process the order.
8. Customer tracks order progress.

---

## Payment Workflow

### Online Payment

```
Customer Payment
        ↓
Payment Gateway Callback
        ↓
Order Confirmed
        ↓
Kitchen Receives Order
```

### Pay Through Waiter

```
Customer Requests Waiter
        ↓
Waiter Confirms Payment
        ↓
Kitchen Receives Order
```

---

## Real-Time Integration Plan

Currently, order tracking uses polling with the mock API.

The production version will replace polling with:

- Laravel Reverb
- Laravel Echo
- WebSocket events

Example event:

```
order.status.updated
```

This will allow instant updates between:

- Customer screen
- Waiter dashboard
- Kitchen display

---

## Connecting Laravel API Backend

The mock API layer is intentionally designed to match future Laravel API endpoints.

Example endpoints:

```
GET    /api/menu/{table}

POST   /api/orders

POST   /api/payments/online

POST   /api/payments/request-waiter

POST   /api/payments/confirm

PUT    /api/orders/{id}/status
```

Migration steps:

1. Create Axios API client.
2. Configure Laravel API base URL.
3. Add Laravel Sanctum authentication.
4. Replace mock API functions with Axios requests.
5. Replace polling with Laravel Echo/Reverb events.

Existing components will continue working because API responses maintain the same structure.

---

## Development Notes

- Cart data is stored using `sessionStorage`.
- Cart state is isolated by table number.
- Language preference is stored in `localStorage`.
- Authentication is currently simulated using role selection.
- Production authentication will use Laravel Sanctum.

---

## Related Repository

Backend API:

```
spice-api
```
