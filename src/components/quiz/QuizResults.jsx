import { CheckCircle2, Clock, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizResults({ quiz, answers, result, onRetry, onBack }) {
  return (
    <div className="space-y-6">
      <Card className="sm:p-8">
        <div className="text-center">
          <Badge variant={result.passed ? 'success' : 'danger'}>
            {result.passed ? 'PASSED' : 'FAILED'} &middot; Passing Score {quiz.passingScore}%
          </Badge>

          <h2 className="mt-3 text-4xl font-extrabold text-navy-dark dark:text-white">
            {result.score}%
          </h2>
          <p className="mt-1 text-sm text-text-muted dark:text-slate-400">
            {quiz.topic} ({quiz.difficulty})
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-xl bg-surface-soft p-3.5 text-center dark:bg-navy-deep">
            <p className="text-[11px] font-medium text-text-muted dark:text-slate-400">Total</p>
            <p className="mt-1 text-lg font-bold text-navy-dark dark:text-white">
              {result.totalQuestions}
            </p>
          </div>
          <div className="rounded-xl bg-teal-light p-3.5 text-center dark:bg-teal-primary/20">
            <p className="text-[11px] font-medium text-teal-primary dark:text-teal-secondary">
              Correct
            </p>
            <p className="mt-1 text-lg font-bold text-teal-primary dark:text-white">
              {result.correctCount}
            </p>
          </div>
          <div className="rounded-xl bg-rose-50 p-3.5 text-center dark:bg-rose-950/40">
            <p className="text-[11px] font-medium text-rose-700 dark:text-rose-300">Wrong</p>
            <p className="mt-1 text-lg font-bold text-rose-700 dark:text-rose-300">
              {result.wrongCount}
            </p>
          </div>
          <div className="rounded-xl bg-surface-soft p-3.5 text-center dark:bg-navy-deep">
            <p className="text-[11px] font-medium text-text-muted dark:text-slate-400">
              Unanswered
            </p>
            <p className="mt-1 text-lg font-bold text-navy-dark dark:text-white">
              {result.unansweredCount}
            </p>
          </div>
          <div className="col-span-2 rounded-xl bg-surface-soft p-3.5 text-center dark:bg-navy-deep sm:col-span-1">
            <p className="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted dark:text-slate-400">
              <Clock className="h-3 w-3" />
              Time Taken
            </p>
            <p className="mt-1 text-lg font-bold text-navy-dark dark:text-white">
              {formatDuration(result.timeTakenSeconds || 0)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={onRetry}>
            <RotateCcw className="h-4 w-4" />
            Retake Quiz
          </Button>
          <Button variant="outline" onClick={onBack}>
            Back to All Quizzes
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="text-base font-bold text-navy-dark dark:text-white">
          Answer Review &amp; Explanations
        </h3>

        {quiz.questions.map((q, idx) => {
          const userAns = answers[idx];
          const isUnanswered = userAns === undefined || userAns === null;
          const isCorrect = !isUnanswered && userAns === q.correctIndex;

          return (
            <Card key={q.id} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Badge variant={q.type === 'true_false' ? 'default' : 'primary'}>
                      {q.type === 'true_false' ? 'True / False' : 'MCQ'}
                    </Badge>
                  </div>
                  <p className="text-sm font-bold text-navy-dark dark:text-white">
                    {idx + 1}. {q.question}
                  </p>
                </div>
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-primary dark:text-teal-secondary" />
                ) : isUnanswered ? (
                  <HelpCircle className="h-5 w-5 shrink-0 text-text-muted" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                )}
              </div>

              <div className="space-y-1.5 text-xs">
                <p className="text-navy-dark/85 dark:text-slate-300">
                  <span className="font-semibold">Your answer:</span>{' '}
                  {!isUnanswered ? q.options[userAns] : 'Unanswered'}
                </p>
                {!isCorrect && (
                  <p className="text-teal-primary dark:text-teal-secondary">
                    <span className="font-semibold">Correct answer:</span>{' '}
                    {q.options[q.correctIndex]}
                  </p>
                )}
                <p className="rounded-xl bg-surface-soft p-3 text-text-muted dark:bg-navy-deep dark:text-slate-300">
                  {q.explanation}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
