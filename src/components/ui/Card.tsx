import { cn } from '../../lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  elevated?: boolean
}

export function Card({ children, className, elevated = false }: CardProps) {
  return (
    <div className={cn(
      'bg-white rounded-xl border border-[#E4E7EF]',
      elevated
        ? 'shadow-[0_4px_14px_rgba(0,0,0,.09),0_2px_4px_rgba(0,0,0,.05)]'
        : 'shadow-[0_1px_3px_rgba(0,0,0,.06),0_1px_2px_rgba(0,0,0,.04)]',
      className
    )}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-5 py-3.5 border-b border-[#E4E7EF] bg-[#F7F8FC]/50 rounded-t-xl', className)}>
      {children}
    </div>
  )
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4', className)}>{children}</div>
}
