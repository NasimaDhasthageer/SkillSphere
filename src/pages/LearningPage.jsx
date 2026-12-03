import { useEffect, useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
} from 'lucide-react';
import { getAllLessons, getCourseById } from '../data/courses';
import { useLearning } from '../context/LearningContext';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { VideoPlayer } from '../components/learning/VideoPlayer';
import { LessonSidebar } from '../components/learning/LessonSidebar';

export function LearningPage() {
  const { courseId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const course = getCourseById(courseId);

  const {
    completedLessons,
    lastLessonByCourse,
    enrollCourse,
    enrolledCourseIds,
    toggleLessonComplete,
    setLastAccessedLesson,
    getCourseProgress,
  } = useLearning();

  const allLessons = useMemo(() => getAllLessons(course), [course]);
  const requestedLessonId = searchParams.get('lesson');
  const activeLessonId =
    (requestedLessonId && allLessons.some((l) => l.id === requestedLessonId) && requestedLessonId) ||
    lastLessonByCourse[courseId] ||
    allLessons[0]?.id ||
    '';

  const activeIndex = allLessons.findIndex((l) => l.id === activeLessonId);
  const activeLesson = allLessons[activeIndex] || allLessons[0] || null;

  useEffect(() => {
    if (!course) return;
    if (!enrolledCourseIds.includes(course.id)) {
      enrollCourse(course.id);
    }
  }, [course, enrolledCourseIds, enrollCourse]);

  useEffect(() => {
    if (course && activeLesson?.id) {
      setLastAccessedLesson(course.id, activeLesson.id);
    }
  }, [course, activeLesson?.id]);

  if (!course || !activeLesson) {
    return (
      <Card className="py-12 text-center">
        <h2 className="text-lg font-bold text-navy-dark dark:text-white">Course not found</h2>
        <Link to="/courses" className="mt-4 inline-block">
          <Button>Back to Courses</Button>
        </Link>
      </Card>
    );
  }

  const completedIds = completedLessons[course.id] || [];
  const isLessonDone = completedIds.includes(activeLesson.id);
  const progress = getCourseProgress(course.id);

  const selectLesson = (lessonId) => {
    setSearchParams({ lesson: lessonId }, { replace: true });
  };

  const prevLesson = activeIndex > 0 ? allLessons[activeIndex - 1] : null;
  const nextLesson = activeIndex < allLessons.length - 1 ? allLessons[activeIndex + 1] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/courses/${course.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-teal-primary dark:text-slate-400 dark:hover:text-teal-secondary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {course.title}
        </Link>

        <div className="flex items-center gap-2">
          <Link to={`/quiz?course=${course.id}`}>
            <Button variant="outline" size="sm">
              <ClipboardCheck className="h-4 w-4 text-teal-primary dark:text-teal-secondary" />
              Course Quiz
            </Button>
          </Link>
        </div>
      </div>

      {progress.isCompleted && (
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-teal-primary/30 bg-teal-light p-4 dark:border-teal-secondary/30 dark:bg-teal-primary/20 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Award className="h-6 w-6 shrink-0 text-teal-primary dark:text-teal-secondary" />
            <div>
              <p className="text-sm font-bold text-navy-dark dark:text-white">
                Congratulations! You completed {course.title}
              </p>
              <p className="text-xs text-teal-primary dark:text-teal-secondary">
                Your certificate is ready to view, print, or download.
              </p>
            </div>
          </div>
          <Link to="/certificates">
            <Button size="sm">View Certificate</Button>
          </Link>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <VideoPlayer
            lesson={activeLesson}
            onComplete={() => toggleLessonComplete(course.id, activeLesson.id, true)}
          />

          <Card>
            <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 dark:border-navy-light sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-primary dark:text-teal-secondary">
                  {activeLesson.moduleTitle}
                </p>
                <h1 className="mt-1 text-xl font-bold text-navy-dark dark:text-white">
                  {activeLesson.title}
                </h1>
              </div>

              <Button
                variant={isLessonDone ? 'secondary' : 'primary'}
                onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
              >
                <CheckCircle2
                  className={`h-4 w-4 ${isLessonDone ? 'text-teal-primary dark:text-teal-secondary' : ''}`}
                />
                {isLessonDone ? 'Completed' : 'Mark as Completed'}
              </Button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-text-muted dark:text-slate-300">
              {activeLesson.summary}
            </p>

            {activeLesson.keyPoints?.length > 0 && (
              <div className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted dark:text-slate-400">
                  Key Takeaways
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {activeLesson.keyPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-sm text-navy-dark dark:text-slate-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-primary dark:bg-teal-secondary" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-5 dark:border-navy-light">
              <Button
                variant="outline"
                size="sm"
                disabled={!prevLesson}
                onClick={() => prevLesson && selectLesson(prevLesson.id)}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous Lesson
              </Button>

              <Button
                size="sm"
                disabled={!nextLesson}
                onClick={() => nextLesson && selectLesson(nextLesson.id)}
              >
                Next Lesson
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <LessonSidebar
            modules={course.modules}
            activeLessonId={activeLesson.id}
            completedLessonIds={completedIds}
            progressPercentage={progress.percentage}
            onSelectLesson={selectLesson}
            onToggleComplete={(id) => toggleLessonComplete(course.id, id)}
          />
        </div>
      </div>
    </div>
  );
}
