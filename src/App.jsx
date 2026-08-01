import { Navigate, Route, Routes } from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import RoleSelect from './pages/RoleSelect'
import NotFound from './pages/NotFound'
import RequireRole from './routes/RequireRole'

import CustomerLayout from './layouts/CustomerLayout'
import MenuPage from './pages/customer/MenuPage'
import CartPage from './pages/customer/CartPage'
import CheckoutPage from './pages/customer/CheckoutPage'
import OrderTrackingPage from './pages/customer/OrderTrackingPage'

import AdminLayout from './layouts/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Categories from './pages/admin/Categories'
import MenuItems from './pages/admin/MenuItems'
import Tables from './pages/admin/Tables'
import QRGenerator from './pages/admin/QRGenerator'
import Orders from './pages/admin/Orders'
import Payments from './pages/admin/Payments'
import Staff from './pages/admin/Staff'
import Reports from './pages/admin/Reports'
import Settings from './pages/admin/Settings'

import WaiterLayout from './layouts/WaiterLayout'
import WaiterDashboard from './pages/waiter/WaiterDashboard'
import PaymentRequests from './pages/waiter/PaymentRequests'
import ActiveTables from './pages/waiter/ActiveTables'

import KitchenLayout from './layouts/KitchenLayout'
import KitchenDisplay from './pages/kitchen/KitchenDisplay'

export default function App() {
  return (
    <Routes>
      {/* Public marketing landing page */}
      <Route path="/" element={<LandingPage />} />

      {/* Demo entry point: role picker (stands in for real Sanctum login / QR scan) */}
      <Route path="/start" element={<RoleSelect />} />

      {/* Customer — no auth required, table number comes from the QR URL */}
      <Route path="/menu/table/:table" element={<CustomerLayout />}>
        <Route index element={<MenuPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="orders/:orderId" element={<OrderTrackingPage />} />
      </Route>

      {/* Admin */}
      <Route element={<RequireRole role="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="menu" element={<MenuItems />} />
          <Route path="tables" element={<Tables />} />
          <Route path="qr" element={<QRGenerator />} />
          <Route path="orders" element={<Orders />} />
          <Route path="payments" element={<Payments />} />
          <Route path="staff" element={<Staff />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Waiter */}
      <Route element={<RequireRole role="waiter" />}>
        <Route path="/waiter" element={<WaiterLayout />}>
          <Route index element={<WaiterDashboard />} />
          <Route path="requests" element={<PaymentRequests />} />
          <Route path="tables" element={<ActiveTables />} />
        </Route>
      </Route>

      {/* Kitchen */}
      <Route element={<RequireRole role="kitchen" />}>
        <Route path="/kitchen" element={<KitchenLayout />}>
          <Route index element={<KitchenDisplay />} />
        </Route>
      </Route>

      <Route path="/menu" element={<Navigate to="/menu/table/1" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
