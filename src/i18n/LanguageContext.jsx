import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { translations, SUPPORTED_LOCALES } from './translations'

export const LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা' },
]

const STORAGE_KEY = 'mesho.locale'
const LanguageContext = createContext(null)

function getInitialLocale() {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored && SUPPORTED_LOCALES.includes(stored)) return stored
  const browser = window.navigator.language?.slice(0, 2)
  return SUPPORTED_LOCALES.includes(browser) ? browser : 'en'
}

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && key in acc ? acc[key] : undefined), obj)
}

function interpolate(str, vars) {
  if (!vars) return str
  return str.replace(/\{\{(\w+)\}\}/g, (_, key) => (vars[key] !== undefined ? vars[key] : `{{${key}}}`))
}

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(getInitialLocale)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale)
    document.documentElement.lang = locale
  }, [locale])

  const t = useCallback(
    (key, vars) => {
      const dict = translations[locale] || translations.en
      let value = resolvePath(dict, key)
      if (value === undefined) {
        value = resolvePath(translations.en, key)
      }
      if (value === undefined) return key
      if (vars?.count !== undefined && vars.count !== 1) {
        const pluralKey = `${key}_plural`
        const pluralValue = resolvePath(dict, pluralKey) ?? resolvePath(translations.en, pluralKey)
        if (pluralValue !== undefined) value = pluralValue
      }
      return interpolate(value, vars)
    },
    [locale]
  )

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      languages: LANGUAGES,
    }),
    [locale, t]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useTranslation() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useTranslation must be used within a LanguageProvider')
  return ctx
}
