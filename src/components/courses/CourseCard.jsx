import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock, Play, Star } from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';

export function CourseCard({ course }) {
  const { enrolledCourseIds, enrollCourse, getCourseProgress } = useLearning();
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const progress = getCourseProgress(course.id);

  return (
    <Card hover className="flex flex-col overflow-hidden p-0">
      <div className="relative h-36 w-full overflow-hidden border-b border-border-subtle dark:border-navy-light">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-bold text-navy-dark shadow-xs">
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <Badge variant="primary">{course.category}</Badge>
            <Badge variant="default">{course.level}</Badge>
          </div>

          <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug text-navy-dark dark:text-white">
            {course.title}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm text-text-muted dark:text-slate-300">
            {course.subtitle}
          </p>

          <p className="mt-2.5 text-xs font-medium text-navy-dark/80 dark:text-slate-300">
            Instructor: {course.instructor.name}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-text-muted dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-teal-primary dark:text-teal-secondary" />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5 text-teal-primary dark:text-teal-secondary" />
              {course.lessonsCount} lessons
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-teal-secondary text-teal-secondary" />
              {course.rating}
            </span>
          </div>

          {isEnrolled && (
            <div className="mt-4">
              <ProgressBar value={progress.percentage} showLabel size="sm" />
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-border-subtle pt-4 dark:border-navy-light">
          <Link to={`/courses/${course.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </Link>

          {isEnrolled ? (
            <Link to={`/learn/${course.id}`} className="flex-1">
              <Button size="sm" className="w-full">
                {progress.isCompleted ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Review
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Continue
                  </>
                )}
              </Button>
            </Link>
          ) : (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => enrollCourse(course.id)}
            >
              Enroll Now
            </Button>
          )}
        </div>

        {isEnrolled && progress.isCompleted && (
          <div className="mt-2.5 flex justify-center">
            <Badge variant="success">Course Completed</Badge>
          </div>
        )}
      </div>
    </Card>
  );
}
