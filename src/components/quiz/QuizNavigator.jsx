import { Flag } from 'lucide-react';
import { Card } from '../common/Card';

export function QuizNavigator({
  questions,
  currentIndex,
  answers,
  markedForReview,
  onJumpTo,
}) {
  const answeredCount = Object.keys(answers).length;
  const markedCount = markedForReview.length;

  return (
    <Card className="space-y-5">
      <div>
        <h3 className="text-sm font-bold text-navy-dark dark:text-white">
          Question Navigator
        </h3>
        <p className="mt-0.5 text-xs text-text-muted dark:text-slate-400">
          {answeredCount}/{questions.length} answered &middot; {markedCount} marked
        </p>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[idx] !== undefined && answers[idx] !== null;
          const isMarked = markedForReview.includes(idx);

          let btnStyle =
            'border-border-subtle bg-white text-navy-dark hover:bg-surface-soft dark:border-navy-light dark:bg-navy-deep dark:text-slate-200';

          if (isMarked) {
            btnStyle =
              'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300';
          } else if (isAnswered) {
            btnStyle =
              'border-teal-primary bg-teal-light text-teal-primary dark:border-teal-secondary dark:bg-teal-primary/25 dark:text-white';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJumpTo(idx)}
              className={`relative flex h-10 items-center justify-center rounded-xl border text-xs font-bold transition-all ${btnStyle} ${
                isCurrent ? 'ring-2 ring-navy-dark dark:ring-white' : ''
              }`}
              aria-label={`Go to question ${idx + 1}`}
            >
              {idx + 1}
              {isMarked && (
                <Flag className="absolute top-1 right-1 h-2.5 w-2.5 fill-amber-500 text-amber-500" />
              )}
            </button>
          );
        })}
      </div>

      <div className="space-y-2 border-t border-border-subtle pt-4 text-xs text-text-muted dark:border-navy-light dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-teal-primary bg-teal-light" />
          <span>Answered</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-amber-400 bg-amber-50" />
          <span>Marked for Review</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-border-subtle bg-white dark:bg-navy-deep" />
          <span>Unanswered</span>
        </div>
      </div>
    </Card>
  );
}
