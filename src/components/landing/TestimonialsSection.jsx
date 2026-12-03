import { Quote } from 'lucide-react';
import { LANDING_TESTIMONIALS } from '../../data/landingData';
import { Card } from '../common/Card';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-t border-border-subtle bg-white py-16 dark:border-navy-light dark:bg-navy-dark sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-teal-primary dark:text-teal-secondary">
            Student Stories
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-navy-dark dark:text-white">
            Trusted by ambitious learners
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {LANDING_TESTIMONIALS.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <div>
                <Quote className="h-6 w-6 text-teal-secondary" />
                <p className="mt-4 text-sm leading-relaxed text-navy-dark/85 dark:text-slate-300">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-4 dark:border-navy-light">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-dark text-xs font-bold text-white dark:bg-teal-primary">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-dark dark:text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-text-muted dark:text-slate-400">{item.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
