import { useTranslation } from 'react-i18next'
import { useCaseStore } from '../../store/caseStore'
import { DEMO_CASE_ID } from '../../data/seed'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'

export function Gate2Modal() {
  const { t } = useTranslation()
  const { activeGate, setActiveGate, approveLegal, getCaseById } = useCaseStore()
  const caseData = getCaseById(DEMO_CASE_ID)
  const legal = caseData?.legal
  const open = activeGate === 'legal'

  function handleClose() { setActiveGate('none') }
  function handleApprove() { approveLegal(); handleClose() }

  if (!legal) return null

  return (
    <Modal open={open} onClose={handleClose} title={t('gate2.title')}>
      <div className="space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Segnalazioni</p>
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
          <Button variant="danger" onClick={handleClose}>{t('gate2.escalate')}</Button>
        </div>
      </div>
    </Modal>
  )
}
