# Banco del Bajío — AI Agents Credit Process Demo

Frontend prototype for **Altermind Sales** demos. Shows an end-to-end AI-assisted SME credit workflow: Proposal Agent → Communication Agent → Legal Agent, with two human-in-the-loop gates.

> All AI behavior is mocked. No backend, no real LLM calls. State lives in memory only.

---

## How to run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

The app starts in Italian. Use the **IT / EN** toggle in the top bar to switch languages.

---

## Demo script (5–7 minutes)

| # | Step | What to do | What to highlight |
|---|------|------------|-------------------|
| 1 | Open dashboard | App loads on the case list | Cases pipeline view |
| 2 | Open the demo case | Click row **BB-2026-00427 — Constructora Mendoza** | Multi-agent orchestration in the left stepper |
| 3 | Trigger Proposal Agent | Click **"Genera proposta"** | Agent thinking in real time (streaming animation) |
| 4 | Proposal output | Wait ~6 s for the 4 stat cards + amortization table | Explainable AI output with reasoning |
| 5 | Human gate #1 | Click **"Invia a revisione umana"** → approve, edit, or reject | Human-in-the-loop gate |
| 6 | Communication Agent activates | Watch 5-step drafting animation → email preview appears | Multilingual client communication |
| 7 | Simulate client response | In the right card click **"Accetta proposta"** | Client experience simulation |
| 8 | Legal Agent activates | Watch 5-step legal generation animation | Legal automation |
| 9 | Legal output | Browse 3 tabs: Contract / Legal opinion / Risks | Compliance & risk surfacing |
| 10 | Human gate #2 | Click **"Invia a revisione legale"** → approve | End-to-end completion |
| 11 | Final screen | ✅ "Contratto pronto per la firma" — download previews, send to DocuSign | Done |

**Reset at any time:** click **"Ripristina demo"** in the case detail header.

### Alternate paths to demo

- **Reject proposal (gate #1):** click Reject → enter reason → agent regenerates with adjusted amount (11M instead of 12M)
- **Edit proposal parameters (gate #1):** click Edit → change amount/tenor/rate → amortization recalculates automatically → proceeds to communication
- **Client rejects:** in the client simulation panel click Reject → "Torna all'Agente Proposta" resets to proposal phase
- **Legal escalation:** at gate #2 click "Escalation legale senior" → shows pending senior review panel
- **Email language toggle:** during Communication Agent, switch the email between ES / EN / IT / FR

---

## Stack

| Layer | Technology |
|-------|-----------|
| Scaffold | Vite 8 + React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Components | Radix UI primitives + custom shadcn-style components |
| State | Zustand |
| Routing | React Router v7 |
| Animations | Framer Motion |
| i18n | react-i18next (IT / EN) |

---

## Known limitations (out of scope for this prototype)

- No authentication or login
- No backend API or persistence — all state resets on page refresh
- Document Agent and Financial Analysis Agent are shown as completed in the stepper but are not interactive
- No real LLM calls — all agent output is hardcoded mock data
- No real PDF generation — contract and legal opinion open as styled HTML previews
- No Spanish or French operator UI — only the client-facing email supports those languages
- Single case workflow — the demo is designed around one case at a time
