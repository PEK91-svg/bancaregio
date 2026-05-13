import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'

interface Step {
  label: string
  duration: number
}

interface StreamingStepsProps {
  steps: Step[]
  onComplete?: () => void
}

export function StreamingSteps({ steps, onComplete }: StreamingStepsProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  useEffect(() => {
    let elapsed = 0
    const timers: ReturnType<typeof setTimeout>[] = []

    steps.forEach((step, i) => {
      const t = setTimeout(() => {
        setCurrentStep(i + 1)
        setCompletedSteps(prev => [...prev, i])
        if (i === steps.length - 1) {
          setTimeout(() => onComplete?.(), 300)
        }
      }, elapsed + step.duration)
      timers.push(t)
      elapsed += step.duration
    })

    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="space-y-3 py-2">
      {steps.map((step, i) => {
        const done = completedSteps.includes(i)
        const active = currentStep === i

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3"
          >
            <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
              {done ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                  <Check size={12} className="text-white" strokeWidth={3} />
                </motion.div>
              ) : active ? (
                <Loader2 size={18} className="text-[#C9A75E] animate-spin" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-gray-200" />
              )}
            </div>
            <span className={`text-sm ${done ? 'text-gray-500 line-through' : active ? 'text-[#0F2C5C] font-medium' : 'text-gray-400'}`}>
              {step.label}
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}
