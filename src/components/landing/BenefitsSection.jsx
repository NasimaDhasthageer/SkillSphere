import { Layers, CheckCircle2, BarChart3, Award } from 'lucide-react';
import { LANDING_BENEFITS } from '../../data/landingData';
import { Card } from '../common/Card';

const ICON_MAP = {
  Layers,
  CheckCircle2,
  BarChart3,
  Award,
};

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-surface-soft py-16 dark:bg-navy-deep sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-teal-primary dark:text-teal-secondary">
            Built for Outcomes
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-navy-dark dark:text-white">
            Why learners choose SkillSphere
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LANDING_BENEFITS.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon] || Layers;
            return (
              <Card key={benefit.id} className="flex flex-col">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-navy-dark dark:text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted dark:text-slate-300">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
