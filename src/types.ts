export type AgentId = 'document' | 'analysis' | 'proposal' | 'communication' | 'legal'
export type Stage = 'document' | 'analysis' | 'proposal' | 'communication' | 'legal' | 'completed' | 'blocked'
export type Status = 'in_progress' | 'pending_review' | 'blocked' | 'completed'

export interface Client {
  id: string
  name: string
  taxId: string
  sector: string
  requestedAmount: number
  currency: 'MXN'
  language: 'es' | 'en' | 'it' | 'fr'
}

export interface FinancialAnalysis {
  riskRating: 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D'
  dscr: number
  recommendedExposure: number
  policyTag: string
}

export interface AmortizationRow {
  period: number
  date: string
  principal: number
  interest: number
  balance: number
}

export interface Proposal {
  amount: number
  tenorMonths: number
  rateLabel: string
  effectiveRate: number
  monthlyPayment: number
  amortization: AmortizationRow[]
  reasoning: string
  status: 'draft' | 'approved' | 'rejected' | 'revised'
}

export interface CommunicationEvent {
  channel: 'email'
  language: 'es' | 'en' | 'it' | 'fr'
  subject: string
  body: string
  sentAt: string
  clientResponse?: 'accepted' | 'rejected'
  rejectReason?: string
}

export interface LegalFlag {
  severity: 'low' | 'medium' | 'high'
  title: string
  description: string
}

export interface LegalOutput {
  contractDraft: string
  dictamen: string
  flags: LegalFlag[]
  status: 'draft' | 'approved' | 'revision_requested' | 'escalated'
}

export interface AuditEvent {
  id: string
  timestamp: string
  actor: string
  description: string
}

export interface Case {
  id: string
  client: Client
  stage: Stage
  status: Status
  analysis: FinancialAnalysis
  proposal?: Proposal
  communication?: CommunicationEvent
  legal?: LegalOutput
  audit: AuditEvent[]
  createdAt: string
  updatedAt: string
}

export type ProposalAgentState = 'idle' | 'generating' | 'output'
export type CommAgentState = 'idle' | 'drafting' | 'sent' | 'accepted' | 'rejected'
export type LegalAgentState = 'idle' | 'working' | 'output' | 'approved'
export type HumanGate = 'none' | 'proposal' | 'legal'
