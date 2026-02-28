import { cn } from '../../utils/cn'

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'glass rounded-2xl border border-slate-200/50 p-5 dark:border-slate-700/50',
        className,
      )}
      {...props}
    />
  )
}
