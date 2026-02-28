import { cn } from '../../utils/cn'

export function Button({ className, variant = 'primary', asChild = false, ...props }) {
  const Component = asChild ? 'span' : 'button'
  const baseStyles =
    'inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 disabled:cursor-not-allowed disabled:opacity-60'
  const variantStyles = {
    primary:
      'bg-gradient-to-r from-brand-500 to-sky-500 text-white shadow-soft hover:-translate-y-0.5 hover:shadow-lg',
    secondary:
      'glass text-slate-700 hover:bg-white dark:text-slate-100 dark:hover:bg-slate-800/80',
    ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
    danger: 'bg-rose-500 text-white hover:bg-rose-600',
  }

  return <Component className={cn(baseStyles, variantStyles[variant], className)} {...props} />
}
