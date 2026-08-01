// ---------------------------------------------------------------------------
// Mock API layer.
//
// This mimics the shape of the real Laravel REST API described in the
// project brief (GET /api/menu, POST /api/orders, etc.) using in-memory
// dummy data and artificial latency, wrapped in Promises. When the real
// backend is ready, swap the bodies of these functions for axios calls —
// the function signatures and return shapes are designed to stay the same.
// ---------------------------------------------------------------------------
import {
  CATEGORIES,
  MENU_ITEMS,
  TABLES,
  STAFF,
  PAYMENT_METHODS,
  INITIAL_ORDERS,
  WAITER_CALLS,
  REPORT_SUMMARY,
  RESTAURANT_SETTINGS,
} from '../data/dummyData'

const LATENCY = 380

// In-memory mutable "database" for this session.
const db = {
  categories: [...CATEGORIES],
  menuItems: [...MENU_ITEMS],
  tables: [...TABLES],
  staff: [...STAFF],
  orders: [...INITIAL_ORDERS],
  waiterCalls: [...WAITER_CALLS],
  settings: { ...RESTAURANT_SETTINGS },
}

function delay(data, ms = LATENCY) {
  return new Promise((resolve) => setTimeout(() => resolve(structuredClone(data)), ms))
}

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------
export const menuApi = {
  async getCategories() {
    return delay(db.categories)
  },
  async getMenu({ tableNumber } = {}) {
    // Mirrors GET /api/menu/{table} — table is echoed back for context.
    return delay({ tableNumber: tableNumber ?? null, categories: db.categories, items: db.menuItems })
  },
  async getItem(id) {
    const item = db.menuItems.find((i) => i.id === id)
    return delay(item ?? null)
  },
  async createItem(payload) {
    const item = { id: uid('item'), available: true, tags: [], ...payload }
    db.menuItems.push(item)
    return delay(item)
  },
  async updateItem(id, payload) {
    db.menuItems = db.menuItems.map((i) => (i.id === id ? { ...i, ...payload } : i))
    return delay(db.menuItems.find((i) => i.id === id))
  },
  async deleteItem(id) {
    db.menuItems = db.menuItems.filter((i) => i.id !== id)
    return delay({ success: true })
  },
  async createCategory(payload) {
    const category = { id: uid('cat'), sortOrder: db.categories.length + 1, ...payload }
    db.categories.push(category)
    return delay(category)
  },
  async deleteCategory(id) {
    db.categories = db.categories.filter((c) => c.id !== id)
    return delay({ success: true })
  },
}

// ---------------------------------------------------------------------------
// Tables
// ---------------------------------------------------------------------------
export const tableApi = {
  async getTables() {
    return delay(db.tables)
  },
  async createTable(payload) {
    const nextNumber = Math.max(0, ...db.tables.map((t) => t.number)) + 1
    const table = {
      id: uid('table'),
      number: nextNumber,
      status: 'free',
      qrUrl: `/menu/table/${nextNumber}`,
      ...payload,
    }
    db.tables.push(table)
    return delay(table)
  },
  async deleteTable(id) {
    db.tables = db.tables.filter((t) => t.id !== id)
    return delay({ success: true })
  },
}

// ---------------------------------------------------------------------------
// Staff
// ---------------------------------------------------------------------------
export const staffApi = {
  async getStaff() {
    return delay(db.staff)
  },
  async createStaff(payload) {
    const member = { id: uid('staff'), active: true, ...payload }
    db.staff.push(member)
    return delay(member)
  },
  async updateStaff(id, payload) {
    db.staff = db.staff.map((s) => (s.id === id ? { ...s, ...payload } : s))
    return delay(db.staff.find((s) => s.id === id))
  },
  async deleteStaff(id) {
    db.staff = db.staff.filter((s) => s.id !== id)
    return delay({ success: true })
  },
}

// ---------------------------------------------------------------------------
// Payment methods
// ---------------------------------------------------------------------------
export const paymentMethodApi = {
  async getMethods() {
    return delay(PAYMENT_METHODS)
  },
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------
export const orderApi = {
  async getOrders(filter = {}) {
    let orders = db.orders
    if (filter.status) orders = orders.filter((o) => o.status === filter.status)
    if (filter.statuses) orders = orders.filter((o) => filter.statuses.includes(o.status))
    return delay(orders.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
  },
  async getOrder(id) {
    return delay(db.orders.find((o) => o.id === id) ?? null)
  },
  // POST /api/orders — creates an order in "waiting_payment" status.
  // Per the business workflow, it is NEVER created as kitchen-visible yet.
  async createOrder(payload) {
    const order = {
      id: `order-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'waiting_payment',
      createdAt: new Date().toISOString(),
      ...payload,
    }
    db.orders.unshift(order)
    return delay(order)
  },
  // POST /api/payments/online — simulates gateway success.
  async payOnline(orderId) {
    db.orders = db.orders.map((o) =>
      o.id === orderId ? { ...o, status: 'kitchen_received', paidAt: new Date().toISOString() } : o
    )
    return delay(db.orders.find((o) => o.id === orderId))
  },
  // POST /api/payments/request-waiter — customer requests a waiter to collect cash/card payment.
  async requestWaiter(orderId, tableNumber, amountDue) {
    const call = {
      id: uid('call'),
      tableNumber,
      orderId,
      amountDue,
      requestedAt: new Date().toISOString(),
      status: 'pending',
    }
    db.waiterCalls.unshift(call)
    return delay(call)
  },
  // PUT /api/orders/{id}/status
  async updateStatus(orderId, status) {
    db.orders = db.orders.map((o) => (o.id === orderId ? { ...o, status } : o))
    return delay(db.orders.find((o) => o.id === orderId))
  },
}

// ---------------------------------------------------------------------------
// Waiter
// ---------------------------------------------------------------------------
export const waiterApi = {
  async getPendingCalls() {
    return delay(db.waiterCalls.filter((c) => c.status === 'pending'))
  },
  // POST /api/payments/confirm — waiter confirms cash/card received table-side.
  // This is the ONLY path that moves a "pay to waiter" order into the kitchen.
  async confirmPayment(callId) {
    const call = db.waiterCalls.find((c) => c.id === callId)
    db.waiterCalls = db.waiterCalls.map((c) => (c.id === callId ? { ...c, status: 'confirmed' } : c))
    if (call?.orderId) {
      db.orders = db.orders.map((o) =>
        o.id === call.orderId ? { ...o, status: 'kitchen_received', paidAt: new Date().toISOString() } : o
      )
    }
    return delay({ call, order: db.orders.find((o) => o.id === call?.orderId) })
  },
}

// ---------------------------------------------------------------------------
// Reports / dashboard
// ---------------------------------------------------------------------------
export const reportApi = {
  async getSummary() {
    return delay(REPORT_SUMMARY)
  },
}

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------
export const settingsApi = {
  async getSettings() {
    return delay(db.settings)
  },
  async updateSettings(payload) {
    db.settings = { ...db.settings, ...payload }
    return delay(db.settings)
  },
}
