import { Link } from 'react-router-dom';
import { BookOpen, Clock, Star, ArrowRight } from 'lucide-react';
import { COURSES } from '../../data/courses';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export function FeaturedCourses() {
  const featured = COURSES.filter((c) => c.featured);

  return (
    <section id="featured" className="bg-surface-soft py-16 dark:bg-navy-deep/70 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-teal-primary dark:text-teal-secondary">
              Featured Curriculum
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-navy-dark dark:text-white">
              Popular courses to start today
            </h2>
          </div>
          <Link to="/courses">
            <Button variant="outline" size="sm">
              View All {COURSES.length} Courses
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <Card key={course.id} hover className="flex flex-col overflow-hidden p-0">
              <div className="relative h-40 w-full overflow-hidden border-b border-border-subtle dark:border-navy-light">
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

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="primary">{course.category}</Badge>
                    <Badge variant="default">{course.level}</Badge>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug text-navy-dark dark:text-white">
                    {course.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm text-text-muted dark:text-slate-300">
                    {course.subtitle}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-text-muted dark:text-slate-400">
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
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 dark:border-navy-light">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-dark text-xs font-bold text-white dark:bg-teal-primary">
                      {course.instructor.initials}
                    </div>
                    <span className="text-xs font-medium text-navy-dark dark:text-slate-200">
                      {course.instructor.name}
                    </span>
                  </div>
                  <Link to={`/courses/${course.id}`}>
                    <Badge variant="primary" className="cursor-pointer hover:opacity-85">
                      Details &rarr;
                    </Badge>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
