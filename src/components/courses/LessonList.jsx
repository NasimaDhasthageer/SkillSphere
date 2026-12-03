import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, PlayCircle } from 'lucide-react';

export function LessonList({ courseId, modules, completedLessonIds = [], isEnrolled }) {
  return (
    <div className="space-y-4">
      {modules.map((mod, idx) => (
        <div
          key={mod.id}
          className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm dark:border-navy-light dark:bg-navy-dark"
        >
          <div className="border-b border-border-subtle bg-teal-light/50 px-5 py-3.5 dark:border-navy-light dark:bg-navy-light/40">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-primary dark:text-teal-secondary">
              Module {idx + 1}
            </p>
            <h3 className="text-sm font-bold text-navy-dark dark:text-white">{mod.title}</h3>
          </div>

          <ul className="divide-y divide-border-subtle dark:divide-navy-light">
            {mod.lessons.map((lesson) => {
              const done = completedLessonIds.includes(lesson.id);
              return (
                <li
                  key={lesson.id}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-surface-soft/70 dark:hover:bg-navy-light/30"
                >
                  <div className="flex items-center gap-3">
                    {done ? (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-teal-primary dark:text-teal-secondary" />
                    ) : (
                      <Circle className="h-4.5 w-4.5 shrink-0 text-slate-300 dark:text-slate-600" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-navy-dark dark:text-slate-100">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-text-muted dark:text-slate-400">
                        {lesson.duration}
                      </p>
                    </div>
                  </div>

                  {isEnrolled && (
                    <Link
                      to={`/learn/${courseId}?lesson=${lesson.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-teal-primary hover:bg-teal-light dark:text-teal-secondary dark:hover:bg-navy-light"
                    >
                      <PlayCircle className="h-4 w-4" />
                      Watch
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
