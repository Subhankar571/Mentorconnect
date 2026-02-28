import { cn } from '../../utils/cn'

export function Select({ label, options, className, ...props }) {
  return (
    <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
      {label ? <span>{label}</span> : null}
      <select
        className={cn(
          'w-full rounded-xl border border-slate-200 bg-white/85 px-3 py-2.5 text-slate-900 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:focus:border-brand-400 dark:focus:ring-brand-900/40',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
