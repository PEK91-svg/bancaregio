import { useTranslation } from 'react-i18next'
import { Check, FileText, BarChart2, FileSignature, Mail, Scale } from 'lucide-react'
import type { Stage } from '../types'
import { cn } from '../lib/utils'

const AGENTS = [
  { id: 'document', icon: FileText },
  { id: 'analysis', icon: BarChart2 },
  { id: 'proposal', icon: FileSignature },
  { id: 'communication', icon: Mail },
  { id: 'legal', icon: Scale },
] as const

const STAGE_ORDER: Stage[] = ['document', 'analysis', 'proposal', 'communication', 'legal', 'completed']

interface AgentStepperProps {
  currentStage: Stage
}

export function AgentStepper({ currentStage }: AgentStepperProps) {
  const { t } = useTranslation()
  const currentIdx = STAGE_ORDER.indexOf(currentStage)

  return (
    <div className="flex flex-col gap-1 py-4">
      {AGENTS.map((agent, i) => {
        const done = currentIdx > i || currentStage === 'completed'
        const active = currentIdx === i
        const future = currentIdx < i && currentStage !== 'completed'
        const Icon = agent.icon

        return (
          <div key={agent.id} className="relative">
            {i < AGENTS.length - 1 && (
              <div className={cn('absolute left-5 top-10 w-0.5 h-6 z-0', done ? 'bg-emerald-400' : 'bg-gray-200')} />
            )}
            <div className={cn(
              'relative z-10 flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
              active && 'bg-blue-50 border border-blue-200',
              done && !active && 'opacity-70',
              future && 'opacity-40',
            )}>
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                done ? 'bg-emerald-500' : active ? 'bg-[#0F2C5C]' : 'bg-gray-200',
              )}>
                {done
                  ? <Check size={14} className="text-white" strokeWidth={3} />
                  : <Icon size={15} className={active ? 'text-white' : 'text-gray-400'} />
                }
              </div>
              <div>
                <p className={cn('text-xs font-medium leading-tight', active ? 'text-[#0F2C5C]' : done ? 'text-gray-600' : 'text-gray-400')}>
                  {t(`agents.${agent.id}`)}
                </p>
                <p className="text-[10px] text-gray-400 leading-tight mt-0.5">
                  {done ? `✓ ${t('stepper.done')}` : active ? t('stepper.active') : t('stepper.waiting')}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
