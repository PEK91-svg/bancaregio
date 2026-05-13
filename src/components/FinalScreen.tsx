import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { CheckCircle2, Download, Send } from 'lucide-react'
import { Button } from './ui/Button'
import { useState } from 'react'

export function FinalScreen() {
  const { t } = useTranslation()
  const [toastVisible, setToastVisible] = useState(false)

  function handleSendSignature() {
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  return (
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
        <p className="text-gray-500 text-sm mt-2">Tutte le fasi completate · BB-2026-00427</p>
      </div>

      <div className="flex gap-3 mt-2">
        <Button variant="secondary" className="gap-2">
          <Download size={16} /> {t('final.download')}
        </Button>
        <Button variant="secondary" className="gap-2">
          <Download size={16} /> {t('final.downloadDictamen')}
        </Button>
        <Button onClick={handleSendSignature} variant="gold" className="gap-2">
          <Send size={16} /> {t('final.sendSignature')}
        </Button>
      </div>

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
    </motion.div>
  )
}
