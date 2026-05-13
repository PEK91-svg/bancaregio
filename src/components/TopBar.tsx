import { useTranslation } from 'react-i18next'
import { User, Globe } from 'lucide-react'

export function TopBar() {
  const { t, i18n } = useTranslation()

  function toggleLang() {
    const next = i18n.language === 'it' ? 'en' : 'it'
    i18n.changeLanguage(next)
    localStorage.setItem('ui-lang', next)
  }

  return (
    <header className="h-14 flex-shrink-0 flex items-center justify-between px-6"
      style={{
        background: 'linear-gradient(135deg, #0a2148 0%, #0F2C5C 60%, #173565 100%)',
        boxShadow: '0 1px 0 rgba(255,255,255,.06), 0 2px 12px rgba(0,0,0,.25)',
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm text-white select-none"
          style={{ background: 'linear-gradient(135deg, #C9A75E, #a8853d)', boxShadow: '0 1px 4px rgba(0,0,0,.3)' }}
        >
          A
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-white/95 tracking-wide">{t('nav.title')}</span>
          <span className="hidden sm:inline text-white/20 select-none">|</span>
          <span className="hidden sm:inline text-xs text-white/45 font-medium">Credit Operations</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleLang}
          aria-label="Toggle language"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/18 active:bg-white/8 transition-all text-xs font-medium text-white/85 border border-white/10"
        >
          <Globe size={13} className="opacity-70" />
          {i18n.language === 'it' ? 'IT' : 'EN'}
        </button>

        <div className="flex items-center gap-2 pl-2 border-l border-white/15">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white"
            style={{ background: 'linear-gradient(135deg, #C9A75E, #a8853d)' }}
          >
            <User size={13} />
          </div>
          <span className="text-xs text-white/70 font-medium pr-1">{t('nav.operator')}</span>
        </div>
      </div>
    </header>
  )
}
