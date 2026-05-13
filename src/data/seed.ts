import type { Case, AmortizationRow } from '../types'

function buildAmortization(amount: number, months: number, annualRate: number): AmortizationRow[] {
  const monthlyRate = annualRate / 12
  const payment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
  const rows: AmortizationRow[] = []
  let balance = amount
  const start = new Date('2026-06-01')
  for (let i = 1; i <= months; i++) {
    const interest = balance * monthlyRate
    const principal = payment - interest
    balance -= principal
    const date = new Date(start)
    date.setMonth(start.getMonth() + i - 1)
    rows.push({
      period: i,
      date: date.toISOString().split('T')[0],
      principal: Math.round(principal),
      interest: Math.round(interest),
      balance: Math.max(0, Math.round(balance)),
    })
  }
  return rows
}

export const seedCases: Case[] = [
  {
    id: 'BB-2026-00427',
    client: {
      id: 'c1',
      name: 'Constructora Mendoza S.A. de C.V.',
      taxId: 'CME-990315-7H2',
      sector: 'Construction',
      requestedAmount: 12_500_000,
      currency: 'MXN',
      language: 'es',
    },
    stage: 'proposal',
    status: 'in_progress',
    analysis: {
      riskRating: 'B+',
      dscr: 1.42,
      recommendedExposure: 14_000_000,
      policyTag: 'SME-Standard',
    },
    audit: [
      { id: 'a1', timestamp: '2026-05-12T09:14:00Z', actor: 'Document Agent', description: '12 documents validated' },
      { id: 'a2', timestamp: '2026-05-12T09:47:00Z', actor: 'Financial Analysis Agent', description: 'Risk rating B+ assigned' },
    ],
    createdAt: '2026-05-10T08:00:00Z',
    updatedAt: '2026-05-12T09:47:00Z',
  },
  {
    id: 'BB-2026-00421',
    client: { id: 'c2', name: 'AgroBajío Cooperativa', taxId: 'ABC-010420-3K1', sector: 'Agriculture', requestedAmount: 4_800_000, currency: 'MXN', language: 'es' },
    stage: 'analysis',
    status: 'in_progress',
    analysis: { riskRating: 'B', dscr: 1.28, recommendedExposure: 5_000_000, policyTag: 'SME-Agro' },
    audit: [{ id: 'b1', timestamp: '2026-05-11T10:00:00Z', actor: 'Document Agent', description: '9 documents validated' }],
    createdAt: '2026-05-09T08:00:00Z',
    updatedAt: '2026-05-11T10:00:00Z',
  },
  {
    id: 'BB-2026-00415',
    client: { id: 'c3', name: 'Textiles del Norte S.A.', taxId: 'TNS-050812-4A9', sector: 'Manufacturing', requestedAmount: 7_200_000, currency: 'MXN', language: 'es' },
    stage: 'communication',
    status: 'pending_review',
    analysis: { riskRating: 'B+', dscr: 1.51, recommendedExposure: 8_000_000, policyTag: 'SME-Standard' },
    proposal: {
      amount: 7_000_000, tenorMonths: 48, rateLabel: 'TIIE + 3.75%', effectiveRate: 0.148,
      monthlyPayment: 193_200, amortization: buildAmortization(7_000_000, 48, 0.148),
      reasoning: 'Amount within recommended exposure. 48-month tenor aligned with manufacturing equipment lifecycle.',
      status: 'approved',
    },
    audit: [],
    createdAt: '2026-05-08T08:00:00Z',
    updatedAt: '2026-05-12T08:00:00Z',
  },
  {
    id: 'BB-2026-00408',
    client: { id: 'c4', name: 'Logística Pacífico S.A.', taxId: 'LPS-030901-2B5', sector: 'Logistics', requestedAmount: 18_000_000, currency: 'MXN', language: 'es' },
    stage: 'legal',
    status: 'pending_review',
    analysis: { riskRating: 'A', dscr: 1.78, recommendedExposure: 20_000_000, policyTag: 'Corporate-Standard' },
    proposal: {
      amount: 17_500_000, tenorMonths: 72, rateLabel: 'TIIE + 2.50%', effectiveRate: 0.135,
      monthlyPayment: 340_000, amortization: buildAmortization(17_500_000, 72, 0.135),
      reasoning: 'High DSCR supports generous tenor. Rate reflects A rating.',
      status: 'approved',
    },
    audit: [],
    createdAt: '2026-05-05T08:00:00Z',
    updatedAt: '2026-05-11T15:00:00Z',
  },
  {
    id: 'BB-2026-00402',
    client: { id: 'c5', name: 'Panadería La Espiga', taxId: 'PLE-120503-8C3', sector: 'Retail / F&B', requestedAmount: 850_000, currency: 'MXN', language: 'es' },
    stage: 'completed',
    status: 'completed',
    analysis: { riskRating: 'B', dscr: 1.35, recommendedExposure: 900_000, policyTag: 'Micro-SME' },
    audit: [],
    createdAt: '2026-04-28T08:00:00Z',
    updatedAt: '2026-05-10T12:00:00Z',
  },
  {
    id: 'BB-2026-00396',
    client: { id: 'c6', name: 'Servicios Industriales Aguilar', taxId: 'SIA-870614-5D7', sector: 'Industrial services', requestedAmount: 3_400_000, currency: 'MXN', language: 'es' },
    stage: 'document',
    status: 'in_progress',
    analysis: { riskRating: 'C+', dscr: 1.12, recommendedExposure: 3_500_000, policyTag: 'SME-Standard' },
    audit: [],
    createdAt: '2026-05-12T07:00:00Z',
    updatedAt: '2026-05-12T07:00:00Z',
  },
  {
    id: 'BB-2026-00389',
    client: { id: 'c7', name: 'Distribuidora Vega', taxId: 'DVE-950228-1F4', sector: 'Wholesale', requestedAmount: 9_600_000, currency: 'MXN', language: 'es' },
    stage: 'document',
    status: 'blocked',
    analysis: { riskRating: 'B', dscr: 1.21, recommendedExposure: 10_000_000, policyTag: 'SME-Standard' },
    audit: [],
    createdAt: '2026-05-07T08:00:00Z',
    updatedAt: '2026-05-09T10:00:00Z',
  },
]

export const DEMO_CASE_ID = 'BB-2026-00427'
