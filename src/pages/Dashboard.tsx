import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useCaseStore } from '../store/caseStore'
import { DEMO_CASE_ID } from '../data/seed'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { formatMXN, formatDate } from '../lib/utils'
import { Sparkles, ArrowRight } from 'lucide-react'
import type { Stage, Status } from '../types'

const STAGE_VARIANT: Record<Stage, 'info' | 'warning' | 'success' | 'danger' | 'muted' | 'default'> = {
  document:      'muted',
  analysis:      'info',
  proposal:      'warning',
  communication: 'warning',
  legal:         'info',
  completed:     'success',
  blocked:       'danger',
}

const STATUS_VARIANT: Record<Status, 'info' | 'warning' | 'success' | 'danger' | 'muted' | 'default'> = {
  in_progress:    'info',
  pending_review: 'warning',
  blocked:        'danger',
  completed:      'success',
}

export function Dashboard() {
  const { t } = useTranslation()
  const { cases } = useCaseStore()
  const navigate = useNavigate()

  return (
    <div className="flex-1 overflow-auto p-6 bg-[#F7F8FC]">
      <div className="max-w-7xl mx-auto space-y-4">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-[#0F2C5C] tracking-tight">{t('dashboard.title')}</h1>
            <p className="text-xs text-[#8C96A8] mt-0.5">{cases.length} {t('dashboard.activeCases')}</p>
          </div>
        </div>

        {/* Demo case callout */}
        {(() => {
          const demo = cases.find(c => c.id === DEMO_CASE_ID)
          if (!demo) return null
          return (
            <div
              className="rounded-xl border border-[#C9A75E]/30 bg-gradient-to-r from-[#FBF5E8] to-white px-5 py-3.5 flex items-center justify-between cursor-pointer group"
              style={{ boxShadow: '0 1px 4px rgba(201,167,94,.15)' }}
              onClick={() => navigate(`/case/${DEMO_CASE_ID}`)}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#C9A75E]/15 flex items-center justify-center">
                  <Sparkles size={15} className="text-[#C9A75E]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F2C5C]">{demo.client.name}</p>
                  <p className="text-xs text-[#8C96A8]">{demo.id} · Demo case — click to start</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#C9A75E] group-hover:translate-x-0.5 transition-transform">
                <span className="text-xs font-medium">Open demo</span>
                <ArrowRight size={14} />
              </div>
            </div>
          )
        })()}

        {/* Table */}
        <div className="bg-white rounded-xl border border-[#E4E7EF] overflow-hidden"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)' }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ background: 'linear-gradient(to bottom, #F7F8FC, #F1F3F8)' }}>
                {[
                  t('dashboard.columns.caseId'),
                  t('dashboard.columns.client'),
                  t('dashboard.columns.sector'),
                  t('dashboard.columns.amount'),
                  t('dashboard.columns.stage'),
                  t('dashboard.columns.status'),
                  t('dashboard.columns.updated'),
                  '',
                ].map((col, i) => (
                  <th
                    key={i}
                    className="text-left px-4 py-3 text-[10px] font-semibold text-[#8C96A8] uppercase tracking-wider border-b border-[#E4E7EF]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cases.map((c, idx) => {
                const isDemo = c.id === DEMO_CASE_ID
                return (
                  <tr
                    key={c.id}
                    onClick={() => navigate(`/case/${c.id}`)}
                    className={[
                      'group cursor-pointer transition-colors duration-100',
                      'hover:bg-[#EEF2F9]/60',
                      idx < cases.length - 1 ? 'border-b border-[#E4E7EF]/70' : '',
                      isDemo ? 'bg-[#FBF5E8]/60' : '',
                    ].join(' ')}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {isDemo && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A75E] flex-shrink-0 animate-pulse" />
                        )}
                        <span className="text-xs font-mono font-semibold text-[#0F2C5C] tracking-tight">
                          {c.id}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-gray-900">{c.client.name}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#556070]">{c.client.sector}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900 tabular">
                      {formatMXN(c.client.requestedAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={STAGE_VARIANT[c.stage]} dot>
                        {t(`stages.${c.stage}`)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={STATUS_VARIANT[c.status]}>
                        {t(`status.${c.status}`)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#8C96A8] tabular">{formatDate(c.updatedAt)}</td>
                    <td className="px-4 py-3">
                      <Button
                        size="sm"
                        variant={isDemo ? 'gold' : 'ghost'}
                        onClick={e => { e.stopPropagation(); navigate(`/case/${c.id}`) }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity gap-1"
                      >
                        {isDemo ? <><Sparkles size={11} /> Demo</> : <ArrowRight size={12} />}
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
