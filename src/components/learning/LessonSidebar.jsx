import { CheckCircle2, Circle, PlayCircle } from 'lucide-react';
import { ProgressBar } from '../common/ProgressBar';

export function LessonSidebar({
  modules,
  activeLessonId,
  completedLessonIds = [],
  progressPercentage,
  onSelectLesson,
  onToggleComplete,
}) {
  return (
    <aside className="rounded-2xl border border-border-subtle bg-white shadow-sm dark:border-navy-light dark:bg-navy-dark">
      <div className="border-b border-border-subtle p-5 dark:border-navy-light">
        <h2 className="text-sm font-bold text-navy-dark dark:text-white">Course Content</h2>
        <div className="mt-3">
          <ProgressBar value={progressPercentage} showLabel size="sm" />
        </div>
      </div>

      <div className="max-h-[600px] divide-y divide-border-subtle overflow-y-auto dark:divide-navy-light">
        {modules.map((mod, idx) => (
          <div key={mod.id} className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-primary dark:text-teal-secondary">
              Module {idx + 1}
            </p>
            <h3 className="mt-0.5 text-sm font-bold text-navy-dark dark:text-white">
              {mod.title}
            </h3>

            <ul className="mt-3 space-y-1.5">
              {mod.lessons.map((lesson) => {
                const isActive = lesson.id === activeLessonId;
                const isDone = completedLessonIds.includes(lesson.id);

                return (
                  <li
                    key={lesson.id}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'bg-teal-light text-navy-dark dark:bg-teal-primary/25 dark:text-white'
                        : 'hover:bg-surface-soft dark:hover:bg-navy-light/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectLesson(lesson.id)}
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                    >
                      {isActive ? (
                        <PlayCircle className="h-4 w-4 shrink-0 text-teal-primary dark:text-teal-secondary" />
                      ) : (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-navy-dark dark:text-slate-100">
                          {lesson.title}
                        </p>
                        <p className="text-[11px] text-text-muted dark:text-slate-400">
                          {lesson.duration}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleComplete(lesson.id)}
                      title={isDone ? 'Mark as incomplete' : 'Mark as completed'}
                      className="shrink-0 rounded-lg p-1 text-text-muted hover:bg-white dark:hover:bg-navy-light"
                      aria-label={isDone ? 'Mark lesson incomplete' : 'Mark lesson completed'}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4.5 w-4.5 text-teal-primary dark:text-teal-secondary" />
                      ) : (
                        <Circle className="h-4.5 w-4.5 text-slate-300 dark:text-slate-600" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
