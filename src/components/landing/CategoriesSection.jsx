import { Link } from 'react-router-dom';
import {
  Briefcase,
  Code2,
  Cpu,
  Database,
  Palette,
  Terminal,
} from 'lucide-react';
import { COURSES } from '../../data/courses';
import { Card } from '../common/Card';

const CATEGORY_META = [
  { name: 'Web Development', icon: Code2 },
  { name: 'Programming Languages', icon: Terminal },
  { name: 'Data Structures & Algorithms', icon: Cpu },
  { name: 'UI/UX Design', icon: Palette },
  { name: 'Database & Backend', icon: Database },
  { name: 'Career Development', icon: Briefcase },
];

export function CategoriesSection() {
  return (
    <section
      id="categories"
      className="border-y border-border-subtle bg-white py-16 dark:border-navy-light dark:bg-navy-dark sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-teal-primary dark:text-teal-secondary">
            Browse by Discipline
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-navy-dark dark:text-white">
            Explore learning categories
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-text-muted dark:text-slate-300">
            Focused tracks designed to take you from core concepts to confident execution.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_META.map((cat) => {
            const Icon = cat.icon;
            const count = COURSES.filter((c) => c.category === cat.name).length;

            return (
              <Link key={cat.name} to={`/courses?category=${encodeURIComponent(cat.name)}`}>
                <Card hover className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-navy-dark dark:text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-text-muted dark:text-slate-400">
                      {count} {count === 1 ? 'Course' : 'Courses'} available
                    </p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
