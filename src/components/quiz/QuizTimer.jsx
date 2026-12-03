import { Clock } from 'lucide-react';

export function QuizTimer({ secondsLeft }) {
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isLow = secondsLeft <= 30;

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-bold tabular-nums ${
        isLow
          ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300'
          : 'border-border-subtle bg-white text-navy-dark dark:border-navy-light dark:bg-navy-dark dark:text-white'
      }`}
    >
      <Clock className="h-4 w-4 text-teal-primary dark:text-teal-secondary" />
      {formatted}
    </div>
  );
}
