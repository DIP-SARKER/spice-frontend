import { useEffect, useRef, useState } from 'react'
import { Globe, Check } from 'lucide-react'
import { useTranslation } from '../../i18n/LanguageContext'

export default function LanguageSwitcher({ variant = 'light' }) {
  const { locale, setLocale, languages } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const current = languages.find((l) => l.code === locale)

  const buttonClasses =
    variant === 'light'
      ? 'border-ink/15 bg-paper/80 text-ink hover:bg-paper'
      : 'border-white/15 bg-white/5 text-paper hover:bg-white/10'

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${buttonClasses}`}
      >
        <Globe size={15} strokeWidth={2.25} />
        <span>{current?.nativeLabel}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-lift animate-pop"
        >
          {languages.map((lang) => (
            <li key={lang.code}>
              <button
                type="button"
                role="option"
                aria-selected={lang.code === locale}
                onClick={() => {
                  setLocale(lang.code)
                  setOpen(false)
                }}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-ink hover:bg-mango-50"
              >
                <span>{lang.nativeLabel}</span>
                {lang.code === locale && <Check size={15} className="text-mango-600" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
