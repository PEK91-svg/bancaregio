import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useCaseStore } from '../store/caseStore'
import { DEMO_CASE_ID } from '../data/seed'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { formatMXN, formatDate } from '../lib/utils'
import { Sparkles, ArrowRight, FolderOpen, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { motion, Variants } from 'framer-motion'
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

const containerVars: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVars: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
}

export function Dashboard() {
  const { t } = useTranslation()
  const { cases } = useCaseStore()
  const navigate = useNavigate()

  // Calculate metrics
  const totalCases = cases.length;
  const inProgress = cases.filter(c => c.status === 'in_progress').length;
  const pendingReview = cases.filter(c => c.status === 'pending_review').length;
  const blocked = cases.filter(c => c.status === 'blocked').length;

  return (
    <div className="flex-1 overflow-auto p-10 bg-[#F4F7FB] relative">
      {/* Decorative Background Blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-[#4F46E5]/5 to-transparent blur-[100px] pointer-events-none" />

      <motion.div 
        className="max-w-7xl mx-auto space-y-8 relative z-10"
        variants={containerVars}
        initial="hidden"
        animate="show"
      >
        
        {/* Header */}
        <motion.div variants={itemVars}>
          <h1 className="text-3xl font-black text-[#0F2C5C] tracking-tight">{t('dashboard.title', 'Dashboard')}</h1>
          <p className="text-[#64748B] mt-1.5 font-medium">Overview of your credit operations and active cases.</p>
        </motion.div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <motion.div variants={itemVars} className="group bg-white rounded-2xl border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 relative overflow-hidden hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Total Cases</p>
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FolderOpen size={16} className="text-[#3B82F6]" />
              </div>
            </div>
            <p className="text-4xl font-black text-[#0F2C5C] tracking-tight">{totalCases}</p>
            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-blue-400 to-blue-600 opacity-80 group-hover:opacity-100 transition-opacity" />
          </motion.div>

          <motion.div variants={itemVars} className="group bg-white rounded-2xl border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 relative overflow-hidden hover:shadow-[0_8px_30px_rgba(139,92,246,0.12)] hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">In Progress</p>
              <div className="w-8 h-8 rounded-full bg-violet-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Clock size={16} className="text-[#8B5CF6]" />
              </div>
            </div>
            <p className="text-4xl font-black text-[#8B5CF6] tracking-tight">{inProgress}</p>
            <p className="text-xs text-[#10B981] font-semibold mt-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> +12% vs previous period
            </p>
            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-violet-400 to-violet-600 opacity-80 group-hover:opacity-100 transition-opacity" />
          </motion.div>

          <motion.div variants={itemVars} className="group bg-white rounded-2xl border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 relative overflow-hidden hover:shadow-[0_8px_30px_rgba(245,158,11,0.12)] hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Pending Review</p>
              <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CheckCircle2 size={16} className="text-[#F59E0B]" />
              </div>
            </div>
            <p className="text-4xl font-black text-[#F59E0B] tracking-tight">{pendingReview}</p>
            <p className="text-xs text-[#64748B] font-medium mt-2">Requires immediate action</p>
            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-amber-400 to-orange-500 opacity-80 group-hover:opacity-100 transition-opacity" />
          </motion.div>

          <motion.div variants={itemVars} className="group bg-white rounded-2xl border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 relative overflow-hidden hover:shadow-[0_8px_30px_rgba(239,68,68,0.12)] hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Blocked</p>
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <AlertTriangle size={16} className="text-[#EF4444]" />
              </div>
            </div>
            <p className="text-4xl font-black text-[#EF4444] tracking-tight">{blocked}</p>
            <p className="text-xs text-[#EF4444] font-semibold mt-2">-2 issues resolved today</p>
            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-red-400 to-red-600 opacity-80 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        </div>

        {/* Demo case callout */}
        {(() => {
          const demo = cases.find(c => c.id === DEMO_CASE_ID)
          if (!demo) return null
          return (
            <motion.div variants={itemVars}>
              <div
                className="rounded-2xl border border-[#C9A75E]/30 bg-gradient-to-r from-[#FBF5E8] to-white px-6 py-4 flex items-center justify-between cursor-pointer group shadow-[0_4px_15px_rgba(201,167,94,0.1)] transition-all hover:shadow-[0_8px_25px_rgba(201,167,94,0.2)] hover:-translate-y-0.5"
                onClick={() => navigate(`/case/${DEMO_CASE_ID}`)}
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C9A75E]/20 to-[#a8853d]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Sparkles size={20} className="text-[#C9A75E]" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#0F2C5C]">{demo.client.name}</p>
                    <p className="text-sm text-[#64748B] mt-0.5">{demo.id} · Demo case — click to start</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#C9A75E] bg-white px-4 py-2 rounded-full shadow-sm group-hover:shadow group-hover:bg-[#C9A75E] group-hover:text-white transition-all duration-300">
                  <span className="text-sm font-bold">Open demo</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          )
        })()}

        {/* Table Area */}
        <motion.div variants={itemVars} className="bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col overflow-hidden">
          <div className="px-8 py-6 border-b border-[#E2E8F0] bg-white">
            <h2 className="text-sm font-black text-[#0F2C5C] uppercase tracking-[0.1em]">Active Credit Cases</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC]/80 backdrop-blur-sm">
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
                      className="text-left px-8 py-4 text-[10px] font-bold text-[#64748B] uppercase tracking-[0.15em] border-b border-[#E2E8F0]"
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
                        'group cursor-pointer transition-all duration-200',
                        'hover:bg-white hover:shadow-[0_0_20px_rgba(0,0,0,0.05)] relative z-0 hover:z-10',
                        idx < cases.length - 1 ? 'border-b border-[#E2E8F0]/70' : '',
                        isDemo ? 'bg-[#FBF5E8]/20' : '',
                      ].join(' ')}
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          {isDemo && (
                            <span className="w-2 h-2 rounded-full bg-[#C9A75E] flex-shrink-0 animate-pulse shadow-[0_0_8px_rgba(201,167,94,0.8)]" />
                          )}
                          <span className="text-xs font-mono font-bold text-[#0F2C5C] tracking-tight bg-[#F1F5F9] px-2 py-1 rounded-md">
                            {c.id}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-sm font-bold text-[#0F2C5C]">{c.client.name}</span>
                      </td>
                      <td className="px-8 py-5 text-xs text-[#64748B] font-semibold">{c.client.sector}</td>
                      <td className="px-8 py-5 text-sm font-bold text-[#0F2C5C] tabular">
                        {formatMXN(c.client.requestedAmount)}
                      </td>
                      <td className="px-8 py-5">
                        <Badge variant={STAGE_VARIANT[c.stage]} dot>
                          {t(`stages.${c.stage}`)}
                        </Badge>
                      </td>
                      <td className="px-8 py-5">
                        <Badge variant={STATUS_VARIANT[c.status]}>
                          {t(`status.${c.status}`)}
                        </Badge>
                      </td>
                      <td className="px-8 py-5 text-xs text-[#64748B] tabular font-semibold">{formatDate(c.updatedAt)}</td>
                      <td className="px-8 py-5 text-right">
                        <Button
                          size="sm"
                          variant={isDemo ? 'gold' : 'ghost'}
                          onClick={e => { e.stopPropagation(); navigate(`/case/${c.id}`) }}
                          className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0 gap-1.5"
                        >
                          {isDemo ? <><Sparkles size={14} /> Demo</> : <ArrowRight size={14} />}
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
