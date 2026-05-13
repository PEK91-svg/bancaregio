import { useTranslation } from 'react-i18next'
import { LayoutDashboard, Globe, ChevronRight } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

import logoUrl from '../assets/altermaind-1.png'

export function Sidebar() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()

  function toggleLang() {
    const next = i18n.language === 'it' ? 'en' : 'it'
    i18n.changeLanguage(next)
    localStorage.setItem('ui-lang', next)
  }

  const isDashboard = location.pathname === '/' || location.pathname.startsWith('/case')

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0f111a 0%, #171926 100%)' }}>
      {/* Decorative glow */}
      <div className="absolute top-0 left-0 w-full h-64 bg-[#4F46E5]/10 blur-[80px] pointer-events-none" />

      {/* Logo Area */}
      <div className="py-8 flex items-center justify-start px-8 border-b border-white/5 relative z-10">
        <img src={logoUrl} alt="Altermaind Logo" className="w-44 h-auto object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
      </div>

      {/* Navigation */}
      <div className="flex-1 py-8 px-4 space-y-1 relative z-10">
        <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] px-3 mb-4">
          General
        </div>
        <button
          onClick={() => navigate('/')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 text-sm font-semibold relative overflow-hidden group ${
            isDashboard 
              ? 'text-white border border-white/10 shadow-[0_4px_20px_rgba(79,70,229,0.25)]' 
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          {isDashboard && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/80 to-[#6366f1]/80 opacity-100 z-0" />
          )}
          <div className="flex items-center gap-3 relative z-10">
            <LayoutDashboard size={18} className={`transition-colors ${isDashboard ? 'text-white' : 'text-white/40 group-hover:text-[#4F46E5]'}`} />
            <span className="tracking-wide">{t('nav.title', 'Dashboard')}</span>
          </div>
          {isDashboard && <ChevronRight size={16} className="text-white/70 relative z-10" />}
        </button>
      </div>

      {/* Footer Area */}
      <div className="p-5 border-t border-white/5 relative z-10">
        <button
          onClick={toggleLang}
          aria-label="Toggle language"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1e2235]/50 backdrop-blur-md hover:bg-white/10 active:bg-white/5 transition-all duration-300 text-xs font-semibold text-white/70 border border-white/5 hover:border-white/10"
        >
          <Globe size={14} className="opacity-70" />
          {i18n.language === 'it' ? 'Italiano (IT)' : 'English (EN)'}
        </button>
      </div>
    </aside>
  )
}
