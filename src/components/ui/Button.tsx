import { cn } from '../../lib/utils'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'gold'
  size?: 'sm' | 'md' | 'lg'
}

const variants = {
  primary:   'bg-[#0F2C5C] hover:bg-[#1a3d7a] active:bg-[#0a1f42] text-white shadow-sm focus-visible:ring-2 focus-visible:ring-[#0F2C5C]/40 focus-visible:ring-offset-1',
  secondary: 'bg-white hover:bg-[#F7F8FC] active:bg-[#EEF0F6] text-[#0F2C5C] border border-[#E4E7EF] shadow-sm focus-visible:ring-2 focus-visible:ring-[#0F2C5C]/20 focus-visible:ring-offset-1',
  ghost:     'hover:bg-[#EEF2F9] active:bg-[#e0e7f2] text-[#556070] focus-visible:ring-2 focus-visible:ring-[#0F2C5C]/20 focus-visible:ring-offset-1',
  danger:    'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white shadow-sm focus-visible:ring-2 focus-visible:ring-red-500/40 focus-visible:ring-offset-1',
  gold:      'bg-[#C9A75E] hover:bg-[#b8964d] active:bg-[#a8863d] text-white shadow-sm focus-visible:ring-2 focus-visible:ring-[#C9A75E]/40 focus-visible:ring-offset-1',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs h-7',
  md: 'px-4 py-2 text-sm h-9',
  lg: 'px-5 py-2.5 text-sm h-10',
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-lg font-medium',
        'transition-all duration-150 outline-none',
        'active:scale-[0.97]',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
