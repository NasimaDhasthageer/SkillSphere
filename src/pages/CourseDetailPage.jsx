import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Play,
  Star,
  Users,
} from 'lucide-react';
import { getAllLessons, getCourseById } from '../data/courses';
import { useLearning } from '../context/LearningContext';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { LessonList } from '../components/courses/LessonList';

export function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = getCourseById(courseId);

  const {
    enrolledCourseIds,
    completedLessons,
    enrollCourse,
    unenrollCourse,
    getCourseProgress,
  } = useLearning();

  if (!course) {
    return (
      <Card className="py-12 text-center">
        <h2 className="text-lg font-bold text-navy-dark dark:text-white">Course not found</h2>
        <p className="mt-1 text-sm text-text-muted">
          The course you are looking for does not exist.
        </p>
        <Link to="/courses" className="mt-4 inline-block">
          <Button>Back to Courses</Button>
        </Link>
      </Card>
    );
  }

  const isEnrolled = enrolledCourseIds.includes(course.id);
  const progress = getCourseProgress(course.id);
  const allLessons = getAllLessons(course);
  const completedIds = completedLessons[course.id] || [];

  const handleEnrollAndStart = () => {
    enrollCourse(course.id);
    navigate(`/learn/${course.id}`);
  };

  return (
    <div className="space-y-8">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-teal-primary dark:text-slate-400 dark:hover:text-teal-secondary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Course Catalog
      </Link>

      {/* Hero Header */}
      <div className="overflow-hidden rounded-3xl bg-navy-dark text-white shadow-md">
        <div className="grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-teal-primary px-3 py-1 text-xs font-semibold text-white">
                {course.category}
              </span>
              <span className="rounded-full bg-navy-light px-3 py-1 text-xs font-semibold text-slate-200">
                {course.level}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-dark">
                {course.price === 0 ? 'Free' : `$${course.price}`}
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold sm:text-4xl">{course.title}</h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              {course.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-teal-secondary" />
                {course.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-teal-secondary" />
                {course.lessonsCount} Lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-teal-secondary text-teal-secondary" />
                {course.rating} Rating
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-teal-secondary" />
                {course.studentsCount.toLocaleString()} Learners
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full rounded-2xl border border-navy-light object-cover shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <Card>
            <h2 className="text-lg font-bold text-navy-dark dark:text-white">
              What you&apos;ll learn
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm text-navy-dark/85 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-primary dark:text-teal-secondary" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </Card>

          <div className="space-y-4">
            <h2 className="text-lg font-bold text-navy-dark dark:text-white">
              Course Curriculum
            </h2>
            <LessonList
              courseId={course.id}
              modules={course.modules}
              completedLessonIds={completedIds}
              isEnrolled={isEnrolled}
            />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <Card className="sticky top-24 space-y-5">
            <div className="flex items-center gap-3 border-b border-border-subtle pb-4 dark:border-navy-light">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-light text-sm font-bold text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
                {course.instructor.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-navy-dark dark:text-white">
                  {course.instructor.name}
                </p>
                <p className="text-xs text-text-muted dark:text-slate-400">
                  {course.instructor.role}
                </p>
              </div>
            </div>

            {isEnrolled ? (
              <>
                <ProgressBar value={progress.percentage} showLabel />

                <div className="space-y-2.5">
                  <Link to={`/learn/${course.id}`} className="block">
                    <Button className="w-full" size="lg">
                      <Play className="h-4 w-4" />
                      {progress.isCompleted ? 'Review Lessons' : 'Continue Learning'}
                    </Button>
                  </Link>

                  <Link to={`/quiz?course=${course.id}`} className="block">
                    <Button variant="outline" className="w-full">
                      <ClipboardCheck className="h-4 w-4" />
                      Take Course Quiz
                    </Button>
                  </Link>

                  {progress.isCompleted && (
                    <Link to="/certificates" className="block">
                      <Button variant="secondary" className="w-full">
                        <Award className="h-4 w-4 text-teal-primary dark:text-teal-secondary" />
                        View Certificate
                      </Button>
                    </Link>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/40"
                    onClick={() => unenrollCourse(course.id)}
                  >
                    Unenroll from Course
                  </Button>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="primary">
                    {course.price === 0 ? 'Free Enrollment' : `Course Price: $${course.price}`}
                  </Badge>
                  <span className="text-xs text-text-muted dark:text-slate-400">
                    Lifetime Access
                  </span>
                </div>
                <p className="text-xs text-text-muted dark:text-slate-400">
                  Full access to all {allLessons.length} video lessons, practice quiz, and completion certificate.
                </p>
                <Button className="w-full" size="lg" onClick={handleEnrollAndStart}>
                  Enroll &amp; Start Learning
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
