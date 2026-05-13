import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { useCaseStore } from '../../store/caseStore'
import { DEMO_CASE_ID } from '../../data/seed'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { AlertTriangle, CheckCircle2, ArrowUpCircle } from 'lucide-react'

export function Gate2Modal() {
  const { t } = useTranslation()
  const { activeGate, setActiveGate, approveLegal, getCaseById } = useCaseStore()
  const caseData = getCaseById(DEMO_CASE_ID)
  const legal = caseData?.legal
  const open = activeGate === 'legal'
  const [escalated, setEscalated] = useState(false)

  function handleClose() {
    setActiveGate('none')
    setEscalated(false)
  }
  function handleApprove() { approveLegal(); handleClose() }
  function handleEscalate() { setEscalated(true) }

  if (!legal) return null

  return (
    <Modal open={open} onClose={handleClose} title={t('gate2.title')}>
      <AnimatePresence mode="wait">
        {escalated ? (
          <motion.div
            key="escalated"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
              <ArrowUpCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-800">{t('gate2.escalatedTitle')}</p>
                <p className="text-xs text-amber-700 mt-1">{t('gate2.escalatedBody')}</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-600 space-y-1">
              <p className="font-semibold text-gray-700">{t('gate2.pendingReviewsTitle')}</p>
              <p>— {t('gate2.pendingCase')} BB-2026-00427 · Constructora Mendoza · {t('gate2.pendingReason')}</p>
            </div>
            <Button variant="secondary" onClick={handleClose} className="w-full">{t('common.close')}</Button>
          </motion.div>
        ) : (
          <motion.div key="review" className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">{t('gate2.flags')}</p>
              {legal.flags.map((flag, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <AlertTriangle size={14} className={
                    flag.severity === 'high' ? 'text-red-500 mt-0.5' :
                    flag.severity === 'medium' ? 'text-amber-500 mt-0.5' : 'text-emerald-500 mt-0.5'
                  } />
                  <div>
                    <span className="font-medium text-gray-800">{flag.title}</span>
                    <p className="text-xs text-gray-500">{flag.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={handleApprove} className="flex-1 gap-1.5">
                <CheckCircle2 size={16} /> {t('gate2.approve')}
              </Button>
              <Button variant="secondary" onClick={handleClose}>{t('gate2.requestRevision')}</Button>
              <Button variant="danger" onClick={handleEscalate} className="gap-1.5">
                <ArrowUpCircle size={14} /> {t('gate2.escalate')}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  )
}
