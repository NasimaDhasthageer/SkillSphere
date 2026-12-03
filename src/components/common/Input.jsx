export function Input({
  label,
  error,
  id,
  className = '',
  icon: Icon,
  ...props
}) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-navy-dark dark:text-slate-200"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        )}
        <input
          id={id}
          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-dark placeholder-text-muted transition-colors focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-teal-primary/20 dark:bg-navy-deep dark:text-white dark:placeholder-slate-400 ${
            Icon ? 'pl-10' : ''
          } ${
            error
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
              : 'border-border-subtle dark:border-navy-light'
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}
