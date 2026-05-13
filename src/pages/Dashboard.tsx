import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useCaseStore } from '../store/caseStore'
import { DEMO_CASE_ID } from '../data/seed'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { formatMXN, formatDate } from '../lib/utils'
import { ExternalLink, Bot } from 'lucide-react'
import type { Stage, Status } from '../types'

const STAGE_VARIANT: Record<Stage, 'info' | 'warning' | 'success' | 'danger' | 'muted' | 'default'> = {
  document: 'muted',
  analysis: 'info',
  proposal: 'warning',
  communication: 'warning',
  legal: 'info',
  completed: 'success',
  blocked: 'danger',
}

const STATUS_VARIANT: Record<Status, 'info' | 'warning' | 'success' | 'danger' | 'muted' | 'default'> = {
  in_progress: 'info',
  pending_review: 'warning',
  blocked: 'danger',
  completed: 'success',
}

export function Dashboard() {
  const { t } = useTranslation()
  const { cases } = useCaseStore()
  const navigate = useNavigate()

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-[#0F2C5C]">{t('dashboard.title')}</h1>
          <span className="text-sm text-gray-500">{cases.length} pratiche attive</span>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {[
                  t('dashboard.columns.caseId'),
                  t('dashboard.columns.client'),
                  t('dashboard.columns.sector'),
                  t('dashboard.columns.amount'),
                  t('dashboard.columns.stage'),
                  t('dashboard.columns.status'),
                  t('dashboard.columns.updated'),
                  '',
                ].map(col => (
                  <th key={col} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {cases.map(c => {
                const isDemo = c.id === DEMO_CASE_ID
                return (
                  <tr
                    key={c.id}
                    onClick={() => navigate(`/case/${c.id}`)}
                    className={`hover:bg-blue-50/30 cursor-pointer transition-colors ${isDemo ? 'bg-[#C9A75E]/5' : ''}`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {isDemo && <span className="w-2 h-2 rounded-full bg-[#C9A75E] flex-shrink-0" />}
                        <span className="text-sm font-mono font-medium text-[#0F2C5C]">{c.id}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-gray-900">{c.client.name}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{c.client.sector}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {formatMXN(c.client.requestedAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={STAGE_VARIANT[c.stage]}>{t(`stages.${c.stage}`)}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={STATUS_VARIANT[c.status]}>{t(`status.${c.status}`)}</Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">{formatDate(c.updatedAt)}</td>
                    <td className="px-4 py-3">
                      <Button
                        size="sm"
                        variant={isDemo ? 'primary' : 'ghost'}
                        onClick={e => { e.stopPropagation(); navigate(`/case/${c.id}`) }}
                        className="gap-1.5"
                      >
                        {isDemo ? <><Bot size={13} /> Demo</> : <ExternalLink size={13} />}
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
