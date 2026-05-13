import { useTranslation } from 'react-i18next'
import { Building2, User } from 'lucide-react'

export function TopBar() {
  const { t, i18n } = useTranslation()

  function toggleLang() {
    const next = i18n.language === 'it' ? 'en' : 'it'
    i18n.changeLanguage(next)
    localStorage.setItem('ui-lang', next)
  }

  return (
    <header className="h-14 bg-[#0F2C5C] text-white flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#C9A75E] flex items-center justify-center font-bold text-sm">A</div>
        <span className="font-semibold text-sm tracking-wide">{t('nav.title')}</span>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={toggleLang}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-xs font-medium"
        >
          <Building2 size={14} />
          {i18n.language === 'it' ? '🇮🇹 IT' : '🇬🇧 EN'}
        </button>
        <div className="flex items-center gap-2 text-sm text-white/80">
          <div className="w-7 h-7 rounded-full bg-[#C9A75E] flex items-center justify-center">
            <User size={14} className="text-white" />
          </div>
          {t('nav.operator')}
        </div>
      </div>
    </header>
  )
}
