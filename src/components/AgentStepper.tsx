import { useTranslation } from 'react-i18next'
import { Check, FileText, BarChart2, FileSignature, Mail, Scale } from 'lucide-react'
import type { Stage } from '../types'
import { cn } from '../lib/utils'

const AGENTS = [
  { id: 'document',      icon: FileText },
  { id: 'analysis',      icon: BarChart2 },
  { id: 'proposal',      icon: FileSignature },
  { id: 'communication', icon: Mail },
  { id: 'legal',         icon: Scale },
] as const

const STAGE_ORDER: Stage[] = ['document', 'analysis', 'proposal', 'communication', 'legal', 'completed']

export function AgentStepper({ currentStage }: { currentStage: Stage }) {
  const { t } = useTranslation()
  const currentIdx = STAGE_ORDER.indexOf(currentStage)

  return (
    <div className="flex flex-col gap-0.5 py-5">
      {AGENTS.map((agent, i) => {
        const done   = currentIdx > i || currentStage === 'completed'
        const active = currentIdx === i
        const future = !done && !active
        const Icon   = agent.icon

        return (
          <div key={agent.id} className="relative">
            {/* Connector line */}
            {i < AGENTS.length - 1 && (
              <div
                className={cn(
                  'absolute left-[19px] top-[38px] w-0.5 h-6 z-0 rounded-full transition-colors duration-500',
                  done ? 'bg-emerald-400' : 'bg-[#E4E7EF]'
                )}
              />
            )}

            <div className={cn(
              'relative z-10 flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
              active && 'bg-[#EEF2F9] border border-[#0F2C5C]/12',
              done && !active && 'opacity-60',
              future && 'opacity-35',
            )}>
              {/* Step icon */}
              <div className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300',
                done
                  ? 'bg-emerald-500 shadow-sm'
                  : active
                    ? 'bg-[#0F2C5C] shadow-[0_2px_8px_rgba(15,44,92,.35)]'
                    : 'bg-[#E4E7EF]',
              )}>
                {done ? (
                  <Check size={15} className="text-white" strokeWidth={2.5} />
                ) : (
                  <Icon size={15} className={active ? 'text-white' : 'text-[#8C96A8]'} />
                )}
                {active && (
                  <span className="absolute inset-0 rounded-xl animate-ping opacity-20 bg-[#0F2C5C]" />
                )}
              </div>

              <div className="min-w-0">
                <p className={cn(
                  'text-xs font-semibold leading-tight truncate',
                  active ? 'text-[#0F2C5C]' : done ? 'text-[#556070]' : 'text-[#8C96A8]'
                )}>
                  {t(`agents.${agent.id}`)}
                </p>
                <p className={cn(
                  'text-[10px] leading-tight mt-0.5',
                  active ? 'text-[#C9A75E] font-medium' : 'text-[#8C96A8]'
                )}>
                  {done
                    ? `✓ ${t('stepper.done')}`
                    : active
                      ? t('stepper.active')
                      : t('stepper.waiting')}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
