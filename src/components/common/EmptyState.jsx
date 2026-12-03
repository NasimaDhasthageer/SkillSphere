export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-subtle bg-white px-6 py-12 text-center dark:border-navy-light dark:bg-navy-dark">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="text-base font-semibold text-navy-dark dark:text-white">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-text-muted dark:text-slate-400">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
