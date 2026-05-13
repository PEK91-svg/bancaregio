import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, FileSignature } from 'lucide-react'
import { useCaseStore } from '../../store/caseStore'
import { DEMO_CASE_ID } from '../../data/seed'
import { StreamingSteps } from '../StreamingSteps'
import { Button } from '../ui/Button'
import { Card, CardContent } from '../ui/Card'
import { formatMXN } from '../../lib/utils'

export function ProposalPanel() {
  const { t } = useTranslation()
  const { proposalState, triggerProposal, setActiveGate, getCaseById } = useCaseStore()
  const caseData = getCaseById(DEMO_CASE_ID)
  const proposal = caseData?.proposal
  const [showAll, setShowAll] = useState(false)
  const [showReasoning, setShowReasoning] = useState(false)

  const steps = [
    { label: 'Computing maximum exposure within policy limits…', duration: 1200 },
    { label: 'Selecting tenor based on cash flow profile…', duration: 1200 },
    { label: 'Pricing risk-adjusted rate…', duration: 1200 },
    { label: 'Building amortization schedule…', duration: 2000 },
  ]

  const amortRows = proposal?.amortization ?? []
  const displayRows = showAll ? amortRows : amortRows.slice(0, 6)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#0F2C5C] flex items-center justify-center">
          <FileSignature size={18} className="text-white" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-[#0F2C5C]">{t('proposal.title')}</h2>
          {proposalState === 'idle' && (
            <p className="text-sm text-gray-500">{t('proposal.subtitle')}</p>
          )}
        </div>
      </div>

      {proposalState === 'idle' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card>
            <CardContent>
              <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">Analisi finanziaria</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Stat label="Risk rating" value="B+" />
                <Stat label="DSCR" value="1.42" />
                <Stat label="Esposizione raccomandata" value="14.0M MXN" />
                <Stat label="Policy" value="SME-Standard" />
              </div>
            </CardContent>
          </Card>
          <div className="mt-5">
            <Button size="lg" onClick={triggerProposal} className="w-full">
              {t('proposal.generate')}
            </Button>
          </div>
        </motion.div>
      )}

      {proposalState === 'generating' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card>
            <CardContent>
              <p className="text-sm font-medium text-[#0F2C5C] mb-4">Agente in elaborazione…</p>
              <StreamingSteps steps={steps} />
            </CardContent>
          </Card>
        </motion.div>
      )}

      {proposalState === 'output' && proposal && (
        <AnimatePresence>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            <p className="text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2">
              ✅ {t('proposal.ready')}
            </p>

            <div className="grid grid-cols-2 gap-4">
              <StatCard label={t('proposal.amount')} value={formatMXN(proposal.amount)} />
              <StatCard label={t('proposal.tenor')} value={`${proposal.tenorMonths} ${t('proposal.months')}`} />
              <StatCard label={t('proposal.rate')} value={proposal.rateLabel} sub={`~${(proposal.effectiveRate * 100).toFixed(1)}% EA`} />
              <StatCard label={t('proposal.monthlyPayment')} value={formatMXN(proposal.monthlyPayment)} />
            </div>

            <Card>
              <div className="px-5 py-3 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-700">{t('proposal.amortization')}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500">
                      {['#', t('proposal.date'), t('proposal.principal'), t('proposal.interest'), t('proposal.balance')].map(h => (
                        <th key={h} className="text-left px-4 py-2 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {displayRows.map(row => (
                      <tr key={row.period} className="border-t border-gray-50 hover:bg-gray-50/50">
                        <td className="px-4 py-1.5 text-gray-500">{row.period}</td>
                        <td className="px-4 py-1.5">{row.date}</td>
                        <td className="px-4 py-1.5">{formatMXN(row.principal)}</td>
                        <td className="px-4 py-1.5">{formatMXN(row.interest)}</td>
                        <td className="px-4 py-1.5 font-medium">{formatMXN(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {amortRows.length > 6 && (
                  <button
                    onClick={() => setShowAll(!showAll)}
                    className="w-full py-2 text-xs text-[#0F2C5C] hover:bg-gray-50 flex items-center justify-center gap-1 border-t border-gray-100"
                  >
                    {showAll ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    {showAll ? 'Nascondi' : t('proposal.showAll', { n: amortRows.length })}
                  </button>
                )}
              </div>
            </Card>

            <Card>
              <button
                onClick={() => setShowReasoning(!showReasoning)}
                className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                {t('proposal.reasoning')}
                {showReasoning ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              <AnimatePresence>
                {showReasoning && (
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 text-sm text-gray-600 italic border-t border-gray-100 pt-3">
                      "{proposal.reasoning}"
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>

            <div className="flex gap-3">
              <Button size="lg" onClick={() => setActiveGate('proposal')} className="flex-1">
                {t('proposal.sendReview')}
              </Button>
              <Button variant="secondary" size="lg" onClick={() => setActiveGate('proposal')}>{t('proposal.editParams')}</Button>
              <Button variant="ghost" size="lg" onClick={triggerProposal}>{t('proposal.regenerate')}</Button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-[#0F2C5C]">{value}</p>
    </div>
  )
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div
      className="rounded-xl p-4 border border-[#0F2C5C]/10"
      style={{
        background: 'linear-gradient(135deg, #EEF2F9 0%, #F7F9FC 100%)',
        boxShadow: '0 1px 3px rgba(15,44,92,.06), inset 0 1px 0 rgba(255,255,255,.8)',
      }}
    >
      <p className="text-[10px] text-[#8C96A8] uppercase tracking-wider font-medium mb-1.5">{label}</p>
      <p className="text-xl font-bold text-[#0F2C5C] tabular leading-tight">{value}</p>
      {sub && <p className="text-xs text-[#8C96A8] mt-1 font-medium">{sub}</p>}
    </div>
  )
}
