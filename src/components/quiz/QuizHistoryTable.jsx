import { RotateCcw } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

function formatTime(seconds) {
  if (typeof seconds !== 'number') return '—';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizHistoryTable({ history, onRetake }) {
  if (!history || history.length === 0) {
    return (
      <Card className="py-8 text-center text-sm text-text-muted dark:text-slate-400">
        No quiz attempts recorded yet. Select a course topic and difficulty above to begin.
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-border-subtle px-6 py-4 dark:border-navy-light">
        <h3 className="text-base font-bold text-navy-dark dark:text-white">Quiz History</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-soft text-xs uppercase text-text-muted dark:bg-navy-deep dark:text-slate-400">
            <tr>
              <th className="px-6 py-3">Course &amp; Topic</th>
              <th className="px-6 py-3">Difficulty</th>
              <th className="px-6 py-3">Score</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Time</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle dark:divide-navy-light">
            {history.map((item) => (
              <tr key={item.id} className="hover:bg-surface-soft/70 dark:hover:bg-navy-light/30">
                <td className="px-6 py-3.5">
                  <p className="font-semibold text-navy-dark dark:text-white">
                    {item.topic || item.quizTitle}
                  </p>
                  <p className="text-xs text-text-muted dark:text-slate-400">
                    {item.courseTitle}
                  </p>
                </td>
                <td className="px-6 py-3.5">
                  <Badge variant="default">{item.difficulty || 'Standard'}</Badge>
                </td>
                <td className="px-6 py-3.5 font-semibold text-navy-dark dark:text-slate-200">
                  {item.score}% ({item.correctCount}/{item.totalQuestions})
                </td>
                <td className="px-6 py-3.5">
                  <Badge variant={item.passed ? 'success' : 'danger'}>
                    {item.passed ? 'Passed' : 'Failed'}
                  </Badge>
                </td>
                <td className="px-6 py-3.5 text-xs text-text-muted dark:text-slate-400">
                  {formatTime(item.timeTakenSeconds)}
                </td>
                <td className="px-6 py-3.5 text-xs text-text-muted dark:text-slate-400">
                  {new Date(item.takenAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </td>
                <td className="px-6 py-3.5 text-right">
                  {onRetake && item.courseId && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onRetake(item.courseId, item.difficulty || 'Easy')}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Retake
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
