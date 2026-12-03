export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-surface-soft text-navy-dark dark:bg-navy-light dark:text-slate-200',
    primary: 'bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary',
    success: 'bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary',
    warning: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    danger: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        variants[variant] || variants.default
      } ${className}`}
    >
      {children}
    </span>
  );
}
