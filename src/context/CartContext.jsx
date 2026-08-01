import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)
const STORAGE_PREFIX = 'mesho.cart.table.'

function loadInitial(tableNumber) {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_PREFIX + tableNumber)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { item, quantity, notes } = action.payload
      const existingIndex = state.findIndex((line) => line.id === item.id && line.notes === notes)
      if (existingIndex > -1) {
        const next = [...state]
        next[existingIndex] = { ...next[existingIndex], quantity: next[existingIndex].quantity + quantity }
        return next
      }
      return [...state, { id: item.id, name: item.name, price: item.price, image: item.image, quantity, notes }]
    }
    case 'REMOVE':
      return state.filter((_, i) => i !== action.payload.index)
    case 'UPDATE_QTY': {
      const next = [...state]
      const qty = Math.max(1, action.payload.quantity)
      next[action.payload.index] = { ...next[action.payload.index], quantity: qty }
      return next
    }
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ tableNumber, children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, () => loadInitial(tableNumber))

  useEffect(() => {
    window.sessionStorage.setItem(STORAGE_PREFIX + tableNumber, JSON.stringify(lines))
  }, [lines, tableNumber])

  const value = useMemo(() => {
    const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
    const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0)
    return {
      lines,
      subtotal,
      itemCount,
      addItem: (item, quantity = 1, notes = '') => dispatch({ type: 'ADD', payload: { item, quantity, notes } }),
      removeLine: (index) => dispatch({ type: 'REMOVE', payload: { index } }),
      updateQuantity: (index, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { index, quantity } }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }
  }, [lines])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
