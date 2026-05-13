import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChevronLeft, RotateCcw } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { DEMO_CASE_ID } from '../data/seed'
import { AgentStepper } from '../components/AgentStepper'
import { ClientPanel } from '../components/ClientPanel'
import { ProposalPanel } from '../components/agents/ProposalPanel'
import { Gate1Modal } from '../components/agents/Gate1Modal'
import { CommunicationPanel } from '../components/agents/CommunicationPanel'
import { LegalPanel } from '../components/agents/LegalPanel'
import { Gate2Modal } from '../components/agents/Gate2Modal'
import { FinalScreen } from '../components/FinalScreen'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import type { Stage, Status } from '../types'

const STATUS_VARIANT: Record<Status, 'info' | 'warning' | 'success' | 'danger' | 'muted' | 'default'> = {
  in_progress: 'info',
  pending_review: 'warning',
  blocked: 'danger',
  completed: 'success',
}

function ActivePanel({ caseId, stage }: { caseId: string; stage: Stage }) {
  const { proposalState, commState, legalState } = useCaseStore()

  if (stage === 'completed' || legalState === 'approved') return <FinalScreen />

  if (stage === 'legal' || legalState === 'working' || legalState === 'output') return <LegalPanel />

  if (stage === 'communication' || commState === 'drafting' || commState === 'sent' || commState === 'accepted' || commState === 'rejected') {
    return <CommunicationPanel />
  }

  if (caseId === DEMO_CASE_ID) return <ProposalPanel />

  return (
    <div className="flex items-center justify-center h-full text-gray-400 text-sm">
      Seleziona la pratica demo per avviare la demo
    </div>
  )
}

export function CaseDetail() {
  const { caseId } = useParams<{ caseId: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { getCaseById, resetDemo } = useCaseStore()

  const caseData = getCaseById(caseId ?? '')

  if (!caseData) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        Pratica non trovata
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0F2C5C] transition-colors">
            <ChevronLeft size={16} />
            {t('common.cases')}
          </button>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-semibold text-[#0F2C5C]">{caseData.id} — {caseData.client.name}</span>
          <Badge variant={STATUS_VARIANT[caseData.status]}>{t(`status.${caseData.status}`)}</Badge>
        </div>
        <Button variant="secondary" size="sm" onClick={resetDemo} className="gap-2">
          <RotateCcw size={14} /> {t('common.replay')}
        </Button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-52 flex-shrink-0 border-r border-[#E4E7EF] bg-white px-2 overflow-y-auto">
          <AgentStepper currentStage={caseData.stage} />
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-[#F7F8FC]">
          <ActivePanel caseId={caseData.id} stage={caseData.stage} />
        </div>

        <div className="w-72 flex-shrink-0 border-l border-[#E4E7EF] bg-[#F7F8FC] px-3 overflow-y-auto py-4">
          <ClientPanel caseData={caseData} />
        </div>
      </div>

      <Gate1Modal />
      <Gate2Modal />
    </div>
  )
}
