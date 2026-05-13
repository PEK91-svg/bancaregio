import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Scale, AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { useCaseStore } from '../../store/caseStore'
import { DEMO_CASE_ID } from '../../data/seed'
import { StreamingSteps } from '../StreamingSteps'
import { Button } from '../ui/Button'
import { Card, CardContent } from '../ui/Card'
import type { LegalFlag } from '../../types'

const SEVERITY_STYLES: Record<LegalFlag['severity'], { color: string; icon: React.ReactNode; label: string }> = {
  high: { color: 'text-red-700 bg-red-50 border-red-200', icon: <AlertTriangle size={14} className="text-red-600" />, label: '🔴 Alto' },
  medium: { color: 'text-amber-700 bg-amber-50 border-amber-200', icon: <AlertTriangle size={14} className="text-amber-600" />, label: '🟡 Medio' },
  low: { color: 'text-emerald-700 bg-emerald-50 border-emerald-200', icon: <CheckCircle2 size={14} className="text-emerald-600" />, label: '🟢 Basso' },
}

export function LegalPanel() {
  const { t } = useTranslation()
  const { legalState, setActiveGate, regenerateLegal, getCaseById } = useCaseStore()
  const caseData = getCaseById(DEMO_CASE_ID)
  const legal = caseData?.legal
  const [activeTab, setActiveTab] = useState<'contract' | 'dictamen' | 'risks'>('contract')

  const steps = [
    { label: 'Loading standard contract template: SME-Credit-2025-v3…', duration: 1000 },
    { label: 'Mapping proposal terms to contract variables…', duration: 1200 },
    { label: 'Verifying signatory powers from Registro Mercantil…', duration: 1200 },
    { label: 'Cross-checking clauses against bank policy…', duration: 1300 },
    { label: 'Drafting dictamen jurídico preliminar…', duration: 1500 },
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#0F2C5C] flex items-center justify-center">
          <Scale size={18} className="text-white" />
        </div>
        <h2 className="text-lg font-semibold text-[#0F2C5C]">{t('legal.title')}</h2>
      </div>

      {legalState === 'working' && (
        <Card>
          <CardContent>
            <p className="text-sm font-medium text-[#0F2C5C] mb-4">{t('legal.working')}</p>
            <StreamingSteps steps={steps} />
          </CardContent>
        </Card>
      )}

      {(legalState === 'output' || legalState === 'approved') && legal && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex gap-1 border-b border-gray-200">
            {(['contract', 'dictamen', 'risks'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab ? 'border-[#0F2C5C] text-[#0F2C5C]' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {t(`legal.${tab === 'contract' ? 'contractTab' : tab === 'dictamen' ? 'dictamenTab' : 'risksTab'}`)}
                {tab === 'risks' && (
                  <span className="ml-1.5 text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full">
                    {legal.flags.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {activeTab === 'contract' && (
            <Card>
              <div className="px-5 py-4 max-h-80 overflow-y-auto">
                <pre className="text-xs font-serif leading-relaxed text-gray-800 whitespace-pre-wrap"
                  style={{ fontFamily: 'Lora, serif' }}>
                  {legal.contractDraft}
                </pre>
              </div>
            </Card>
          )}

          {activeTab === 'dictamen' && (
            <Card>
              <div className="px-5 py-4 max-h-80 overflow-y-auto">
                <pre className="text-xs font-serif leading-relaxed text-gray-800 whitespace-pre-wrap"
                  style={{ fontFamily: 'Lora, serif' }}>
                  {legal.dictamen}
                </pre>
              </div>
            </Card>
          )}

          {activeTab === 'risks' && (
            <div className="space-y-3">
              {legal.flags.map((flag, i) => {
                const s = SEVERITY_STYLES[flag.severity]
                return (
                  <div key={i} className={`border rounded-xl p-4 ${s.color}`}>
                    <div className="flex items-start gap-2">
                      {s.icon}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold">{s.label}</span>
                          <span className="text-sm font-semibold">{flag.title}</span>
                        </div>
                        <p className="text-xs leading-relaxed opacity-90">{flag.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {legalState === 'output' && (
            <div className="flex gap-3">
              <Button size="lg" onClick={() => setActiveGate('legal')} className="flex-1">
                {t('legal.sendReview')}
              </Button>
              <Button variant="secondary" size="lg" onClick={regenerateLegal}>{t('legal.regenerate')}</Button>
            </div>
          )}

          {legalState === 'approved' && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-3 text-emerald-800 text-sm font-medium flex items-center gap-2">
              <Info size={16} /> Contratto approvato dall'ufficiale legale
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
