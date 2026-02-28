export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 space-y-3">
      {eyebrow ? (
        <p className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle ? <p className="max-w-3xl text-slate-600 dark:text-slate-300">{subtitle}</p> : null}
    </div>
  )
}
