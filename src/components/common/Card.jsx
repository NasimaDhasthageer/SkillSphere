export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-border-subtle bg-white p-6 shadow-sm dark:border-navy-light dark:bg-navy-dark ${
        hover
          ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-primary/50 hover:shadow-md dark:hover:border-teal-secondary/60'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
