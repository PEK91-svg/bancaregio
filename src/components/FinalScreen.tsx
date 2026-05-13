import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { CheckCircle2, Download, Send, X } from 'lucide-react'
import { Button } from './ui/Button'
import { useState } from 'react'
import { useCaseStore } from '../store/caseStore'
import { DEMO_CASE_ID } from '../data/seed'

type PreviewDoc = 'contract' | 'dictamen' | null

export function FinalScreen() {
  const { t } = useTranslation()
  const { getCaseById } = useCaseStore()
  const caseData = getCaseById(DEMO_CASE_ID)
  const [toastVisible, setToastVisible] = useState(false)
  const [previewDoc, setPreviewDoc] = useState<PreviewDoc>(null)

  function handleSendSignature() {
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  const docContent = previewDoc === 'contract'
    ? caseData?.legal?.contractDraft ?? ''
    : caseData?.legal?.dictamen ?? ''

  const docTitle = previewDoc === 'contract' ? t('final.download') : t('final.downloadDictamen')

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-16 gap-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle2 size={72} className="text-emerald-500" strokeWidth={1.5} />
        </motion.div>

        <div>
          <h2 className="text-2xl font-bold text-[#0F2C5C]">{t('final.title')}</h2>
          <p className="text-gray-500 text-sm mt-2">{t('final.subtitle')} · BB-2026-00427</p>
        </div>

        <div className="flex gap-3 mt-2">
          <Button variant="secondary" onClick={() => setPreviewDoc('contract')} className="gap-2">
            <Download size={16} /> {t('final.download')}
          </Button>
          <Button variant="secondary" onClick={() => setPreviewDoc('dictamen')} className="gap-2">
            <Download size={16} /> {t('final.downloadDictamen')}
          </Button>
          <Button onClick={handleSendSignature} variant="gold" className="gap-2">
            <Send size={16} /> {t('final.sendSignature')}
          </Button>
        </div>

        <AnimatePresence>
          {toastVisible && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed bottom-6 right-6 bg-[#0F2C5C] text-white text-sm px-5 py-3 rounded-xl shadow-lg"
            >
              ✅ {t('toast.sent')}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {previewDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40"
              onClick={() => setPreviewDoc(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
                <h2 className="text-base font-semibold text-[#0F2C5C]">{docTitle}</h2>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">{t('final.mockLabel')}</span>
                  <button onClick={() => setPreviewDoc(null)} className="text-gray-400 hover:text-gray-600">
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="overflow-y-auto px-8 py-6 flex-1">
                <pre
                  className="text-sm leading-relaxed text-gray-800 whitespace-pre-wrap"
                  style={{ fontFamily: 'Lora, serif' }}
                >
                  {docContent}
                </pre>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
