import { useTranslation } from 'react-i18next'
import type { Case } from '../types'
import { formatMXN, formatTime } from '../lib/utils'
import { Clock, User, Activity } from 'lucide-react'

interface ClientPanelProps {
  caseData: Case
}

export function ClientPanel({ caseData }: ClientPanelProps) {
  const { t } = useTranslation()
  const { client, analysis, audit } = caseData

  return (
    <div className="flex flex-col gap-4">
      {/* Client card */}
      <div className="rounded-xl border border-[#E4E7EF] bg-white overflow-hidden"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}
      >
        <div className="px-4 py-3 border-b border-[#E4E7EF] bg-[#F7F8FC]/60 flex items-center gap-2">
          <User size={13} className="text-[#C9A75E]" />
          <h3 className="text-xs font-semibold text-[#0F2C5C] uppercase tracking-wider">{t('client.title')}</h3>
        </div>
        <div className="px-4 py-3 space-y-2.5">
          <p className="text-sm font-bold text-[#0F2C5C] leading-tight">{client.name}</p>
          <div className="space-y-1.5">
            <Row label={t('client.taxId')} value={<span className="font-mono">{client.taxId}</span>} />
            <Row label={t('client.sector')} value={client.sector} />
            <Row label={t('client.requested')} value={
              <span className="tabular font-semibold text-[#0F2C5C]">{formatMXN(client.requestedAmount)}</span>
            } />
          </div>
          <div className="border-t border-[#E4E7EF] pt-2.5 space-y-1.5">
            <Row label={t('client.riskRating')} value={
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#0F2C5C]/10 text-[#0F2C5C] text-xs font-bold">
                {analysis.riskRating}
              </span>
            } />
            <Row label={t('client.dscr')} value={
              <span className="tabular font-medium">{analysis.dscr.toFixed(2)}</span>
            } />
            <Row label={t('client.exposure')} value={
              <span className="tabular font-medium">{formatMXN(analysis.recommendedExposure)}</span>
            } />
            <Row label={t('client.policy')} value={
              <span className="text-[10px] font-medium bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                {analysis.policyTag}
              </span>
            } />
          </div>
        </div>
      </div>

      {/* Audit timeline */}
      <div className="rounded-xl border border-[#E4E7EF] bg-white overflow-hidden"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}
      >
        <div className="px-4 py-3 border-b border-[#E4E7EF] bg-[#F7F8FC]/60 flex items-center gap-2">
          <Activity size={13} className="text-[#C9A75E]" />
          <h3 className="text-xs font-semibold text-[#0F2C5C] uppercase tracking-wider">{t('audit.title')}</h3>
          {audit.length > 0 && (
            <span className="ml-auto text-[10px] font-medium bg-[#0F2C5C]/10 text-[#0F2C5C] px-1.5 py-0.5 rounded-full">
              {audit.length}
            </span>
          )}
        </div>
        <div className="px-4 py-3 max-h-72 overflow-y-auto">
          {audit.length === 0 ? (
            <p className="text-xs text-[#8C96A8] py-2 text-center">{t('audit.noEvents')}</p>
          ) : (
            <div className="space-y-3">
              {audit.map((ev, i) => (
                <div key={ev.id} className="flex gap-2.5 text-xs group">
                  <div className="flex-shrink-0 flex flex-col items-center pt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A75E] mt-0.5" />
                    {i < audit.length - 1 && (
                      <div className="w-px flex-1 bg-[#E4E7EF] mt-1" />
                    )}
                  </div>
                  <div className="pb-2.5 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-[#0F2C5C] truncate">{ev.actor}</span>
                      <span className="text-[#8C96A8] flex items-center gap-0.5 flex-shrink-0">
                        <Clock size={9} />
                        {formatTime(ev.timestamp)}
                      </span>
                    </div>
                    <p className="text-[#556070] leading-snug mt-0.5">{ev.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center gap-2">
      <span className="text-xs text-[#8C96A8] flex-shrink-0">{label}</span>
      <span className="text-xs text-right">{value}</span>
    </div>
  )
}
