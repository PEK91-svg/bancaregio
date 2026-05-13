import { cn } from '../../lib/utils'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'muted'
  dot?: boolean
  children: React.ReactNode
  className?: string
}

const variants = {
  default: 'bg-[#0F2C5C]/10 text-[#0F2C5C] ring-1 ring-[#0F2C5C]/15',
  success: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  danger:  'bg-red-50 text-red-700 ring-1 ring-red-200',
  info:    'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  muted:   'bg-gray-100 text-gray-500 ring-1 ring-gray-200',
}

const dotColors = {
  default: 'bg-[#0F2C5C]',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger:  'bg-red-500',
  info:    'bg-blue-500',
  muted:   'bg-gray-400',
}

export function Badge({ variant = 'default', dot = false, children, className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium tracking-wide',
      variants[variant],
      className
    )}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant])} />}
      {children}
    </span>
  )
}
