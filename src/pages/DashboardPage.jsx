import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Play,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { ProgressBar } from '../components/common/ProgressBar';

export function DashboardPage() {
  const { user } = useAuth();
  const {
    enrolledCourses,
    completedLessons,
    quizHistory,
    certificates,
    activities,
    getCourseProgress,
    lastLessonByCourse,
  } = useLearning();

  const totalLessonsCompleted = Object.values(completedLessons).reduce(
    (sum, list) => sum + (list?.length || 0),
    0
  );

  const avgQuizScore =
    quizHistory.length > 0
      ? Math.round(
          quizHistory.reduce((sum, q) => sum + q.score, 0) / quizHistory.length
        )
      : 0;

  const progressChartData = enrolledCourses.map((course) => ({
    name: course.title.length > 18 ? `${course.title.slice(0, 18)}…` : course.title,
    progress: getCourseProgress(course.id).percentage,
  }));

  const stats = [
    {
      label: 'Enrolled Courses',
      value: enrolledCourses.length,
      icon: BookOpen,
    },
    {
      label: 'Lessons Completed',
      value: totalLessonsCompleted,
      icon: CheckCircle2,
    },
    {
      label: 'Avg. Quiz Score',
      value: quizHistory.length > 0 ? `${avgQuizScore}%` : '—',
      icon: ClipboardCheck,
    },
    {
      label: 'Certificates',
      value: certificates.length,
      icon: Award,
    },
  ];

  const firstActiveCourse =
    enrolledCourses.find((c) => !getCourseProgress(c.id).isCompleted) ||
    enrolledCourses[0];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-navy-dark p-6 text-white shadow-md sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-secondary">
            Student Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
            Welcome back, {user?.name?.split(' ')[0] || 'Learner'}!
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-300">
            {enrolledCourses.length > 0
              ? `You are enrolled in ${enrolledCourses.length} ${
                  enrolledCourses.length === 1 ? 'course' : 'courses'
                }. Keep up your learning momentum.`
              : 'Explore the course catalog to enroll in your first learning path.'}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          {firstActiveCourse ? (
            <Link
              to={`/learn/${firstActiveCourse.id}?lesson=${
                lastLessonByCourse[firstActiveCourse.id] || ''
              }`}
            >
              <Button>
                <Play className="h-4 w-4" />
                Continue Learning
              </Button>
            </Link>
          ) : (
            <Link to="/courses">
              <Button>Browse Courses</Button>
            </Link>
          )}
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted dark:text-slate-400">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-2xl font-bold text-navy-dark dark:text-white">
                  {stat.value}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Enrolled Courses & Progress */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-navy-dark dark:text-white">
            Enrolled Courses
          </h2>
          <Link
            to="/courses"
            className="text-sm font-semibold text-teal-primary hover:underline dark:text-teal-secondary"
          >
            Explore Catalog &rarr;
          </Link>
        </div>

        {enrolledCourses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No courses enrolled yet"
            description="Browse our catalog of hands-on courses and start tracking your progress."
            action={
              <Link to="/courses">
                <Button>Browse Courses</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {enrolledCourses.map((course) => {
              const progress = getCourseProgress(course.id);
              return (
                <Card key={course.id} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-teal-primary dark:text-teal-secondary">
                        {course.category}
                      </span>
                      <span className="text-xs text-text-muted dark:text-slate-400">
                        {progress.completedCount}/{progress.totalCount} lessons
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-navy-dark dark:text-white">
                      {course.title}
                    </h3>
                    <div className="mt-4">
                      <ProgressBar value={progress.percentage} showLabel />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-subtle pt-4 dark:border-navy-light">
                    <Link
                      to={`/courses/${course.id}`}
                      className="text-xs font-medium text-text-muted hover:text-navy-dark dark:text-slate-400 dark:hover:text-white"
                    >
                      Course Details
                    </Link>
                    <Link to={`/learn/${course.id}`}>
                      <Button size="sm">
                        <Play className="h-3.5 w-3.5" />
                        {progress.isCompleted ? 'Review Course' : 'Continue'}
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Learning Statistics & Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-navy-dark dark:text-white">
                Course Completion Statistics
              </h2>
              <p className="text-xs text-text-muted dark:text-slate-400">
                Progress percentage across your enrolled courses
              </p>
            </div>
            <TrendingUp className="h-5 w-5 text-teal-primary dark:text-teal-secondary" />
          </div>

          {progressChartData.length === 0 ? (
            <div className="flex h-56 items-center justify-center text-sm text-text-muted">
              Enroll in a course to see your progress chart.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={progressChartData}
                  margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.6} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} unit="%" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                      color: '#102A43',
                    }}
                  />
                  <Bar dataKey="progress" fill="#0F766E" radius={[8, 8, 0, 0]} maxBarSize={52} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card className="lg:col-span-5">
          <h2 className="text-base font-bold text-navy-dark dark:text-white">
            Recent Activity
          </h2>
          <p className="text-xs text-text-muted dark:text-slate-400">
            Your latest lessons, quizzes, and milestones
          </p>

          {activities.length === 0 ? (
            <p className="mt-8 text-center text-sm text-text-muted">
              No recent activity yet. Start a lesson or quiz!
            </p>
          ) : (
            <ul className="mt-5 space-y-4">
              {activities.slice(0, 6).map((act) => (
                <li key={act.id} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
                    <Clock className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-navy-dark dark:text-slate-200">{act.message}</p>
                    <p className="mt-0.5 text-[11px] text-text-muted dark:text-slate-400">
                      {new Date(act.timestamp).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
