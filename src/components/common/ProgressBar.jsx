export function ProgressBar({ value = 0, showLabel = false, size = 'md', className = '' }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-text-muted dark:text-slate-400">
          <span>Progress</span>
          <span className="font-semibold text-navy-dark dark:text-white">{clamped}%</span>
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-teal-light dark:bg-navy-light ${
          heights[size] || heights.md
        }`}
      >
        <div
          className="h-full rounded-full bg-teal-primary transition-all duration-500 dark:bg-teal-secondary"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
