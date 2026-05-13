import { create } from 'zustand'
import { seedCases, DEMO_CASE_ID } from '../data/seed'
import { emailTranslations } from '../data/emailTranslations'
import type { Case, Proposal, ProposalAgentState, CommAgentState, LegalAgentState, HumanGate } from '../types'

const DEMO_PROPOSAL: Proposal = {
  amount: 12_000_000,
  tenorMonths: 60,
  rateLabel: 'TIIE + 4.25%',
  effectiveRate: 0.158,
  monthlyPayment: 290_400,
  amortization: (() => {
    const rows = []
    let balance = 12_000_000
    const monthlyRate = 0.158 / 12
    const payment = (12_000_000 * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -60))
    for (let i = 1; i <= 60; i++) {
      const interest = balance * monthlyRate
      const principal = payment - interest
      balance -= principal
      const d = new Date('2026-06-01')
      d.setMonth(d.getMonth() + i - 1)
      rows.push({
        period: i,
        date: d.toISOString().split('T')[0],
        principal: Math.round(principal),
        interest: Math.round(interest),
        balance: Math.max(0, Math.round(balance)),
      })
    }
    return rows
  })(),
  reasoning:
    'Amount capped at 96% of recommended exposure to leave 4% headroom for policy buffer. Tenor aligned with average construction project cycle for this sector. Rate computed from TIIE base + 4.25% risk premium for B+ rating per pricing policy SME-2025.',
  status: 'draft',
}

interface CaseStore {
  cases: Case[]
  proposalState: ProposalAgentState
  commState: CommAgentState
  legalState: LegalAgentState
  activeGate: HumanGate
  emailLanguage: 'es' | 'en' | 'it' | 'fr'

  getCaseById: (id: string) => Case | undefined
  triggerProposal: () => void
  approveProposal: () => void
  rejectProposal: (reason: string) => void
  editProposal: (amount: number, tenorMonths: number, rateLabel: string) => void
  sendCommunication: () => void
  clientAccept: () => void
  clientReject: (reason: string) => void
  returnToProposal: () => void
  triggerLegal: () => void
  regenerateLegal: () => void
  approveLegal: () => void
  resetDemo: () => void
  setEmailLanguage: (lang: 'es' | 'en' | 'it' | 'fr') => void
  setActiveGate: (gate: HumanGate) => void
}

function addAudit(cases: Case[], caseId: string, actor: string, description: string): Case[] {
  const now = new Date().toISOString()
  return cases.map(c =>
    c.id === caseId
      ? { ...c, audit: [...c.audit, { id: crypto.randomUUID(), timestamp: now, actor, description }], updatedAt: now }
      : c
  )
}

function updateCase(cases: Case[], caseId: string, patch: Partial<Case>): Case[] {
  return cases.map(c => (c.id === caseId ? { ...c, ...patch } : c))
}

export const useCaseStore = create<CaseStore>((set, get) => ({
  cases: seedCases,
  proposalState: 'idle',
  commState: 'idle',
  legalState: 'idle',
  activeGate: 'none',
  emailLanguage: 'es',

  getCaseById: (id) => get().cases.find(c => c.id === id),

  triggerProposal: () => {
    set({ proposalState: 'generating' })
    let cases = addAudit(get().cases, DEMO_CASE_ID, 'Operator (Maria L.)', 'Triggered Proposal Agent')
    set({ cases })
    setTimeout(() => {
      const proposal = { ...DEMO_PROPOSAL, status: 'draft' as const }
      cases = updateCase(get().cases, DEMO_CASE_ID, { proposal })
      cases = addAudit(cases, DEMO_CASE_ID, 'Proposal Agent', 'Proposal generated: 12.0M MXN, 60 months, TIIE+4.25%')
      set({ proposalState: 'output', cases })
    }, 6200)
  },

  approveProposal: () => {
    let cases = updateCase(get().cases, DEMO_CASE_ID, {
      proposal: { ...DEMO_PROPOSAL, status: 'approved' },
    })
    cases = addAudit(cases, DEMO_CASE_ID, 'Operator (Maria L.)', 'Approved proposal')
    set({ cases, activeGate: 'none', commState: 'drafting' })
    setTimeout(() => {
      const email = emailTranslations[get().emailLanguage]
      const comm = {
        channel: 'email' as const,
        language: get().emailLanguage,
        subject: email.subject,
        body: email.body,
        sentAt: new Date().toISOString(),
      }
      let c = updateCase(get().cases, DEMO_CASE_ID, { communication: comm, stage: 'communication' })
      c = addAudit(c, DEMO_CASE_ID, 'Communication Agent', 'Email sent to client in Spanish')
      set({ commState: 'sent', cases: c })
    }, 5500)
  },

  editProposal: (amount: number, tenorMonths: number, rateLabel: string) => {
    const monthlyRate = 0.158 / 12
    const payment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -tenorMonths))
    const amortization: Proposal['amortization'] = []
    let balance = amount
    for (let i = 1; i <= tenorMonths; i++) {
      const interest = balance * monthlyRate
      const principal = payment - interest
      balance -= principal
      const d = new Date('2026-06-01')
      d.setMonth(d.getMonth() + i - 1)
      amortization.push({
        period: i,
        date: d.toISOString().split('T')[0],
        principal: Math.round(principal),
        interest: Math.round(interest),
        balance: Math.max(0, Math.round(balance)),
      })
    }
    const proposal: Proposal = {
      amount,
      tenorMonths,
      rateLabel,
      effectiveRate: 0.158,
      monthlyPayment: Math.round(payment),
      amortization,
      reasoning: DEMO_PROPOSAL.reasoning,
      status: 'approved',
    }
    let cases = updateCase(get().cases, DEMO_CASE_ID, { proposal })
    cases = addAudit(cases, DEMO_CASE_ID, 'Operator (Maria L.)', `Edited and approved proposal: ${(amount / 1_000_000).toFixed(1)}M MXN, ${tenorMonths} months, ${rateLabel}`)
    set({ cases, activeGate: 'none', commState: 'drafting' })
    setTimeout(() => {
      const email = emailTranslations[get().emailLanguage]
      const comm = {
        channel: 'email' as const,
        language: get().emailLanguage,
        subject: email.subject,
        body: email.body,
        sentAt: new Date().toISOString(),
      }
      let c = updateCase(get().cases, DEMO_CASE_ID, { communication: comm, stage: 'communication' })
      c = addAudit(c, DEMO_CASE_ID, 'Communication Agent', 'Email sent to client in Spanish')
      set({ commState: 'sent', cases: c })
    }, 5500)
  },

  rejectProposal: (_reason: string) => {
    let cases = addAudit(get().cases, DEMO_CASE_ID, 'Operator (Maria L.)', 'Rejected proposal — regenerating')
    set({ cases, activeGate: 'none', proposalState: 'generating' })
    setTimeout(() => {
      const revised = { ...DEMO_PROPOSAL, amount: 11_000_000, monthlyPayment: 265_000, status: 'revised' as const }
      cases = updateCase(get().cases, DEMO_CASE_ID, { proposal: revised })
      cases = addAudit(cases, DEMO_CASE_ID, 'Proposal Agent', 'Revised proposal: 11.0M MXN (adjusted per feedback)')
      set({ proposalState: 'output', cases })
    }, 5000)
  },

  sendCommunication: () => {
    set({ commState: 'drafting' })
  },

  clientAccept: () => {
    const now = new Date().toISOString()
    let cases = get().cases
    const comm = cases.find(c => c.id === DEMO_CASE_ID)?.communication
    if (comm) {
      cases = updateCase(cases, DEMO_CASE_ID, { communication: { ...comm, clientResponse: 'accepted' } })
    }
    cases = addAudit(cases, DEMO_CASE_ID, 'Client', 'Accepted proposal')
    set({ commState: 'accepted', cases })
    setTimeout(() => {
      set({ legalState: 'working' })
      let c = addAudit(get().cases, DEMO_CASE_ID, 'Legal Agent', 'Contract draft generation started')
      set({ cases: c })
      setTimeout(() => {
        const legal = {
          contractDraft: generateContractDraft(),
          dictamen: generateDictamen(),
          flags: [
            { severity: 'medium' as const, title: "Power of attorney expiry", description: "Apoderado's power of attorney expires in 8 months. Recommend renewal clause." },
            { severity: 'low' as const, title: "Standard guarantee clause", description: "Standard guarantee clause applied; no deviation from policy." },
            { severity: 'high' as const, title: "Non-standard early repayment clause", description: "Client requested early repayment clause deviating from standard SME-2025 terms. Requires senior legal review." },
          ],
          status: 'draft' as const,
        }
        let lc = updateCase(get().cases, DEMO_CASE_ID, { legal, stage: 'legal' })
        lc = addAudit(lc, DEMO_CASE_ID, 'Legal Agent', 'Contract draft generated, 2 risks flagged')
        set({ legalState: 'output', cases: lc })
      }, 6000)
    }, 1500)
    void now
  },

  clientReject: (reason: string) => {
    let cases = get().cases
    const comm = cases.find(c => c.id === DEMO_CASE_ID)?.communication
    if (comm) {
      cases = updateCase(cases, DEMO_CASE_ID, { communication: { ...comm, clientResponse: 'rejected', rejectReason: reason } })
    }
    cases = addAudit(cases, DEMO_CASE_ID, 'Client', `Rejected proposal. Reason: ${reason}`)
    set({ commState: 'rejected', cases })
  },

  returnToProposal: () => {
    let cases = updateCase(get().cases, DEMO_CASE_ID, { stage: 'proposal', status: 'in_progress', communication: undefined })
    cases = addAudit(cases, DEMO_CASE_ID, 'System', 'Returned to Proposal Agent — revising terms based on client feedback')
    set({ commState: 'idle', proposalState: 'idle', cases })
  },

  triggerLegal: () => {
    set({ legalState: 'working' })
  },

  regenerateLegal: () => {
    let cases = addAudit(get().cases, DEMO_CASE_ID, 'Operator (Maria L.)', 'Requested legal document regeneration')
    set({ legalState: 'working', cases })
    setTimeout(() => {
      const legal = {
        contractDraft: generateContractDraft(),
        dictamen: generateDictamen(),
        flags: [
          { severity: 'medium' as const, title: 'Power of attorney expiry', description: "Apoderado's power of attorney expires in 8 months. Recommend renewal clause." },
          { severity: 'low' as const, title: 'Standard guarantee clause', description: 'Standard guarantee clause applied; no deviation from policy.' },
          { severity: 'high' as const, title: 'Non-standard early repayment clause', description: 'Client requested early repayment clause deviating from standard SME-2025 terms. Requires senior legal review.' },
        ],
        status: 'draft' as const,
      }
      let lc = updateCase(get().cases, DEMO_CASE_ID, { legal })
      lc = addAudit(lc, DEMO_CASE_ID, 'Legal Agent', 'Contract draft regenerated')
      set({ legalState: 'output', cases: lc })
    }, 6000)
  },

  approveLegal: () => {
    let cases = get().cases
    const legal = cases.find(c => c.id === DEMO_CASE_ID)?.legal
    if (legal) {
      cases = updateCase(cases, DEMO_CASE_ID, { legal: { ...legal, status: 'approved' }, stage: 'completed', status: 'completed' })
    }
    cases = addAudit(cases, DEMO_CASE_ID, 'Legal Officer (Carlos R.)', 'Approved contract')
    cases = addAudit(cases, DEMO_CASE_ID, 'System', 'Contract ready for signature')
    set({ legalState: 'approved', activeGate: 'none', cases })
  },

  resetDemo: () => {
    set({
      cases: seedCases,
      proposalState: 'idle',
      commState: 'idle',
      legalState: 'idle',
      activeGate: 'none',
      emailLanguage: 'es',
    })
  },

  setEmailLanguage: (lang) => set({ emailLanguage: lang }),
  setActiveGate: (gate) => set({ activeGate: gate }),
}))

function generateContractDraft(): string {
  return `# CONTRATO DE CRÉDITO SIMPLE
**No. BB-2026-00427-C**

---

## PARTES

**EL BANCO:** Banco del Bajío, S.A., Institución de Banca Múltiple, con domicilio en León, Guanajuato, representado en este acto por el Lic. Roberto Herrera Torres, en su carácter de Apoderado Legal.

**EL ACREDITADO:** Constructora Mendoza S.A. de C.V., con RFC CME-990315-7H2, representada por el Ing. Carlos Mendoza Ortiz, en su carácter de Apoderado General.

---

## CLÁUSULAS

**PRIMERA — OBJETO DEL CONTRATO**
El Banco otorga al Acreditado un crédito simple por la cantidad de **$12,000,000.00 M.N. (doce millones de pesos 00/100 moneda nacional)**.

**SEGUNDA — DESTINO DEL CRÉDITO**
Los recursos del presente crédito serán destinados exclusivamente para capital de trabajo y adquisición de maquinaria para proyectos de construcción.

**TERCERA — PLAZO**
El presente crédito tendrá una vigencia de **60 (sesenta) meses** contados a partir de la fecha de disposición.

**CUARTA — TASA DE INTERÉS**
Se aplicará la tasa de interés equivalente a la TIIE (Tasa de Interés Interbancaria de Equilibrio) a 28 días más **4.25 puntos porcentuales**, resultando en una tasa efectiva anual aproximada del **15.8%**.

**QUINTA — FORMA DE PAGO**
El Acreditado pagará mensualmente la cantidad de **$290,400.00 M.N.** conforme al plan de amortización anexo al presente contrato como Anexo "A".

**SEXTA — GARANTÍAS**
Como garantía del presente crédito, el Acreditado constituye:
a) Hipoteca en primer lugar sobre el inmueble ubicado en Calle Industria No. 245, León, Gto.
b) Aval personal del Ing. Carlos Mendoza Ortiz.

**SÉPTIMA — VENCIMIENTO ANTICIPADO**
El Banco podrá dar por vencido anticipadamente el presente crédito en caso de incumplimiento de cualquiera de las obligaciones establecidas en el presente contrato.

**OCTAVA — PODERES DEL REPRESENTANTE**
El Acreditado declara que el Ing. Carlos Mendoza Ortiz cuenta con poderes suficientes para suscribir el presente contrato, los cuales constan en escritura pública No. 12,847 de fecha 15 de octubre de 2018, otorgada ante el Notario Público No. 23 de León, Guanajuato.

---

*Firmado en la ciudad de León, Guanajuato, a los 12 días del mes de mayo de 2026.*`
}

function generateDictamen(): string {
  return `# DICTAMEN JURÍDICO PRELIMINAR
**Expediente:** BB-2026-00427
**Fecha:** 12 de mayo de 2026
**Preparado por:** Agente Legal IA — Banco del Bajío

---

## I. OBJETO

El presente dictamen tiene por objeto emitir opinión jurídica sobre la viabilidad legal de la operación de crédito simple a favor de Constructora Mendoza S.A. de C.V. por un monto de $12,000,000.00 MXN.

## II. DOCUMENTOS REVISADOS

1. Acta constitutiva de Constructora Mendoza S.A. de C.V.
2. Poderes notariales del representante legal
3. Estados financieros auditados 2023-2025
4. Escritura de propiedad del inmueble en garantía
5. RFC y documentación fiscal vigente
6. Reporte de buró de crédito (CIRBE)

## III. ANÁLISIS JURÍDICO

La sociedad se encuentra debidamente constituida conforme a las leyes mexicanas y se encuentra al corriente de sus obligaciones fiscales. El representante legal cuenta con facultades suficientes para obligar a la sociedad, con la salvedad señalada en el apartado de riesgos.

El inmueble ofrecido en garantía no presenta gravámenes previos según el Registro Público de la Propiedad y del Comercio de León, Gto.

## IV. CONCLUSIÓN

**Esta operación CUMPLE** con los requisitos legales y normativos establecidos por Banco del Bajío y las disposiciones aplicables de la Ley de Instituciones de Crédito, sujeto a la subsanación de las observaciones indicadas en la sección de riesgos.

---

*Lic. Sistema Legal IA — Banco del Bajío*`
}
