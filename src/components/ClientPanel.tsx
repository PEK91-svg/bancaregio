import { useTranslation } from 'react-i18next'
import type { Case } from '../types'
import { formatMXN, formatTime } from '../lib/utils'
import { Card, CardHeader, CardContent } from './ui/Card'
import { Clock } from 'lucide-react'

interface ClientPanelProps {
  caseData: Case
}

export function ClientPanel({ caseData }: ClientPanelProps) {
  const { t } = useTranslation()
  const { client, analysis, audit } = caseData

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-[#0F2C5C]">{t('client.title')}</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="font-semibold text-gray-900 leading-tight">{client.name}</div>
            <Row label={t('client.taxId')} value={client.taxId} />
            <Row label={t('client.sector')} value={client.sector} />
            <Row label={t('client.requested')} value={formatMXN(client.requestedAmount)} />
            <div className="border-t border-gray-100 pt-2 mt-2 space-y-2">
              <Row label={t('client.riskRating')} value={
                <span className="font-bold text-[#0F2C5C]">{analysis.riskRating}</span>
              } />
              <Row label={t('client.dscr')} value={analysis.dscr.toFixed(2)} />
              <Row label={t('client.exposure')} value={formatMXN(analysis.recommendedExposure)} />
              <Row label={t('client.policy')} value={analysis.policyTag} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-[#0F2C5C]">{t('audit.title')}</h3>
        </CardHeader>
        <div className="px-4 pb-4 max-h-64 overflow-y-auto">
          {audit.length === 0 ? (
            <p className="text-xs text-gray-400 py-2">{t('audit.noEvents')}</p>
          ) : (
            <div className="space-y-3 mt-2">
              {audit.map(ev => (
                <div key={ev.id} className="flex gap-2 text-xs">
                  <div className="flex-shrink-0 text-gray-400 flex items-start gap-1 pt-0.5">
                    <Clock size={10} />
                    <span>{formatTime(ev.timestamp)}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">{ev.actor}</span>
                    <span className="text-gray-500"> — {ev.description}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-start gap-2">
      <span className="text-gray-500 flex-shrink-0">{label}</span>
      <span className="text-gray-900 text-right font-medium">{value}</span>
    </div>
  )
}
