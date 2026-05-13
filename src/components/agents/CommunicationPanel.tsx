import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Mail, CheckCircle2, XCircle, FlaskConical } from 'lucide-react'
import { useCaseStore } from '../../store/caseStore'
import { DEMO_CASE_ID } from '../../data/seed'
import { emailTranslations } from '../../data/emailTranslations'
import { StreamingSteps } from '../StreamingSteps'
import { Button } from '../ui/Button'
import { Card, CardContent } from '../ui/Card'

const LANG_FLAGS: Record<string, string> = { es: '🇪🇸 ES', en: '🇬🇧 EN', it: '🇮🇹 IT', fr: '🇫🇷 FR' }

export function CommunicationPanel() {
  const { t } = useTranslation()
  const { commState, clientAccept, clientReject, returnToProposal, emailLanguage, setEmailLanguage, getCaseById } = useCaseStore()
  const caseData = getCaseById(DEMO_CASE_ID)

  const steps = [
    { label: 'Detecting client language preference: Spanish', duration: 900 },
    { label: 'Selecting tone: formal — corporate SME', duration: 900 },
    { label: 'Generating proposal cover email…', duration: 1200 },
    { label: 'Rendering proposal PDF…', duration: 1200 },
    { label: 'Sending to client portal…', duration: 1300 },
  ]

  const email = emailTranslations[emailLanguage]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#0F2C5C] flex items-center justify-center">
          <Mail size={18} className="text-white" />
        </div>
        <h2 className="text-lg font-semibold text-[#0F2C5C]">{t('communication.title')}</h2>
      </div>

      {commState === 'drafting' && (
        <Card>
          <CardContent>
            <p className="text-sm font-medium text-[#0F2C5C] mb-4">{t('communication.drafting')}</p>
            <StreamingSteps steps={steps} />
          </CardContent>
        </Card>
      )}

      {(commState === 'sent' || commState === 'rejected') && caseData?.communication && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-gray-600">{t('communication.emailLanguage')}:</span>
            <div className="flex gap-1">
              {(['es', 'en', 'it', 'fr'] as const).map(lang => (
                <button
                  key={lang}
                  onClick={() => setEmailLanguage(lang)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    emailLanguage === lang ? 'bg-[#0F2C5C] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {LANG_FLAGS[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Email inviata</p>
                <p className="text-xs text-gray-400 mt-0.5">{email.subject}</p>
              </div>
              <CardContent>
                <pre className="text-xs text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{email.body}</pre>
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-amber-50/30">
              <div className="px-4 py-3 border-b border-amber-200 flex items-center gap-2">
                <FlaskConical size={14} className="text-amber-600" />
                <p className="text-xs font-semibold text-amber-700">{t('communication.clientView')}</p>
              </div>
              <CardContent>
                <p className="text-xs text-amber-600 italic mb-3">{t('communication.demoLabel')}</p>
                <pre className="text-xs text-gray-700 whitespace-pre-wrap font-sans leading-relaxed line-clamp-6">{email.body}</pre>
                {commState === 'sent' && (
                  <div className="flex gap-2 mt-4">
                    <Button onClick={clientAccept} variant="gold" size="sm" className="flex-1 gap-1">
                      <CheckCircle2 size={14} /> {t('communication.accept')}
                    </Button>
                    <Button onClick={() => clientReject('Condiciones no favorables')} variant="secondary" size="sm" className="flex-1 gap-1 text-red-600 border-red-200">
                      <XCircle size={14} /> {t('communication.reject')}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </motion.div>
      )}

      {commState === 'accepted' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 text-emerald-800 text-sm font-medium"
        >
          ✅ {t('communication.accepted')}
        </motion.div>
      )}

      {commState === 'rejected' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-red-800 text-sm font-medium">
            ❌ {t('communication.rejected')}
          </div>
          <p className="text-sm text-gray-500">{t('communication.rejectedHint')}</p>
          <Button onClick={returnToProposal} variant="secondary" size="sm" className="gap-2">
            ↩ {t('communication.returnProposal')}
          </Button>
        </motion.div>
      )}
    </div>
  )
}
