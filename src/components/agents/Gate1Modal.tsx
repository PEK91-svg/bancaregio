import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useCaseStore } from '../../store/caseStore'
import { DEMO_CASE_ID } from '../../data/seed'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { formatMXN } from '../../lib/utils'
import { CheckCircle2, XCircle, Edit3 } from 'lucide-react'

export function Gate1Modal() {
  const { t } = useTranslation()
  const { activeGate, setActiveGate, approveProposal, rejectProposal, getCaseById } = useCaseStore()
  const caseData = getCaseById(DEMO_CASE_ID)
  const proposal = caseData?.proposal
  const [rejectReason, setRejectReason] = useState('')
  const [mode, setMode] = useState<'review' | 'reject'>('review')

  const open = activeGate === 'proposal'

  function handleClose() {
    setActiveGate('none')
    setMode('review')
    setRejectReason('')
  }

  function handleApprove() {
    approveProposal()
    handleClose()
  }

  function handleReject() {
    if (!rejectReason.trim()) return
    rejectProposal(rejectReason)
    handleClose()
  }

  if (!proposal) return null

  return (
    <Modal open={open} onClose={handleClose} title={t('gate1.title')} className="max-w-md">
      {mode === 'review' ? (
        <div className="space-y-5">
          <div className="bg-[#0F2C5C]/5 rounded-xl p-4 space-y-2 text-sm">
            <Row label={t('proposal.amount')} value={formatMXN(proposal.amount)} bold />
            <Row label={t('proposal.tenor')} value={`${proposal.tenorMonths} mesi`} />
            <Row label={t('proposal.rate')} value={proposal.rateLabel} />
            <Row label={t('proposal.monthlyPayment')} value={formatMXN(proposal.monthlyPayment)} />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleApprove} className="flex-1 gap-1.5">
              <CheckCircle2 size={16} /> {t('gate1.approve')}
            </Button>
            <Button variant="secondary" onClick={() => {}} className="gap-1.5">
              <Edit3 size={16} /> {t('gate1.edit')}
            </Button>
            <Button variant="danger" onClick={() => setMode('reject')} className="gap-1.5">
              <XCircle size={16} /> {t('gate1.reject')}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">{t('gate1.rejectReason')}</label>
          <textarea
            value={rejectReason}
            onChange={e => setRejectReason(e.target.value)}
            placeholder={t('gate1.rejectPlaceholder')}
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0F2C5C]/30"
          />
          <div className="flex gap-2">
            <Button variant="danger" onClick={handleReject} disabled={!rejectReason.trim()} className="flex-1">
              {t('gate1.reject')}
            </Button>
            <Button variant="secondary" onClick={() => setMode('review')}>{t('common.cancel')}</Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className={bold ? 'font-bold text-[#0F2C5C]' : 'font-medium text-gray-800'}>{value}</span>
    </div>
  )
}
