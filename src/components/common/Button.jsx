export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-primary/40 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-teal-primary text-white hover:bg-teal-hover active:bg-navy-dark shadow-sm',
    secondary:
      'border border-teal-primary bg-white text-navy-dark hover:bg-teal-light dark:border-teal-secondary dark:bg-navy-dark dark:text-white dark:hover:bg-navy-light',
    outline:
      'border border-teal-primary bg-white text-navy-dark hover:bg-teal-light dark:border-teal-secondary/70 dark:bg-transparent dark:text-slate-100 dark:hover:bg-navy-light/50',
    ghost:
      'bg-transparent text-navy-dark hover:bg-teal-light dark:text-slate-200 dark:hover:bg-navy-light/50',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 shadow-sm',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
