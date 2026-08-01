import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { STAFF } from '../data/dummyData'

const AuthContext = createContext(null)
const STORAGE_KEY = 'mesho.session'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    else window.localStorage.removeItem(STORAGE_KEY)
  }, [session])

  const value = useMemo(
    () => ({
      session,
      // In production this hits Laravel Sanctum's /login endpoint.
      // Here we just impersonate the first staff member with the chosen role.
      loginAs: (role) => {
        const user = STAFF.find((s) => s.role === role) ?? { id: 'demo', name: 'Demo user', role }
        setSession(user)
      },
      logout: () => setSession(null),
    }),
    [session]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
