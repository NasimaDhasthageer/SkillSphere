import { Flag } from 'lucide-react';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';

export function QuizQuestion({
  question,
  questionIndex,
  totalQuestions,
  selectedOption,
  isMarkedForReview,
  onSelectOption,
  onToggleReview,
}) {
  const isTrueFalse = question.type === 'true_false';
  const progressPercent = Math.round(((questionIndex + 1) / totalQuestions) * 100);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-primary dark:text-teal-secondary">
              Question {questionIndex + 1} of {totalQuestions}
            </span>
            <Badge variant={isTrueFalse ? 'default' : 'primary'}>
              {isTrueFalse ? 'True / False' : 'Multiple Choice'}
            </Badge>
          </div>

          <button
            type="button"
            onClick={onToggleReview}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isMarkedForReview
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-border-subtle bg-white text-text-muted hover:bg-surface-soft hover:text-navy-dark dark:border-navy-light dark:bg-navy-deep dark:text-slate-300 dark:hover:bg-navy-light'
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            {isMarkedForReview ? 'Marked for Review' : 'Mark for Review'}
          </button>
        </div>

        <ProgressBar value={progressPercent} size="sm" />

        <h2 className="pt-1 text-lg font-bold leading-snug text-navy-dark dark:text-white">
          {question.question}
        </h2>
      </div>

      {isTrueFalse ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {question.options.slice(0, 2).map((option, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onSelectOption(idx)}
                className={`flex items-center justify-center gap-2.5 rounded-2xl border p-5 text-base font-bold transition-all ${
                  isSelected
                    ? 'border-teal-primary bg-teal-light text-teal-primary ring-2 ring-teal-primary/25 dark:border-teal-secondary dark:bg-teal-primary/25 dark:text-white'
                    : 'border-border-subtle bg-white text-navy-dark hover:border-teal-primary/40 hover:bg-surface-soft dark:border-navy-light dark:bg-navy-deep dark:text-slate-200 dark:hover:bg-navy-light/50'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {question.options.slice(0, 4).map((option, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onSelectOption(idx)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left text-sm transition-all ${
                  isSelected
                    ? 'border-teal-primary bg-teal-light text-navy-dark ring-2 ring-teal-primary/20 dark:border-teal-secondary dark:bg-teal-primary/20 dark:text-white'
                    : 'border-border-subtle bg-white text-navy-dark hover:border-teal-primary/40 hover:bg-surface-soft dark:border-navy-light dark:bg-navy-deep dark:text-slate-200 dark:hover:bg-navy-light/50'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isSelected
                      ? 'bg-teal-primary text-white'
                      : 'bg-surface-soft text-navy-dark dark:bg-navy-light dark:text-slate-300'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="font-medium">{option}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
