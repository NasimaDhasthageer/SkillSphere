import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';
import { LANDING_STATS } from '../../data/landingData';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 dark:bg-navy-deep sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-primary/20 bg-teal-light px-3.5 py-1 text-xs font-semibold text-teal-primary dark:border-teal-secondary/30 dark:bg-teal-primary/20 dark:text-teal-secondary">
              <Sparkles className="h-3.5 w-3.5" />
              Learn. Practice. Grow.
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-navy-dark dark:text-white sm:text-5xl lg:text-6xl">
              Master in-demand skills with{' '}
              <span className="text-teal-primary dark:text-teal-secondary">
                structured learning
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted dark:text-slate-300 sm:text-lg">
              SkillSphere brings together curated video courses, real-time lesson tracking,
              timed practice quizzes, and verified completion certificates in one distraction-free
              workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/signup">
                <Button size="lg">
                  Start Learning Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#featured">
                <Button variant="outline" size="lg">
                  <PlayCircle className="h-4 w-4 text-teal-primary dark:text-teal-secondary" />
                  Explore Courses
                </Button>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border-subtle pt-8 dark:border-navy-light sm:grid-cols-4">
              {LANDING_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-navy-dark dark:text-white">{stat.value}</p>
                  <p className="mt-0.5 text-xs font-medium text-text-muted dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border-subtle bg-white p-6 shadow-lg dark:border-navy-light dark:bg-navy-dark dark:shadow-none">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4 dark:border-navy-light">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-primary dark:text-teal-secondary">
                    Weekly Learning Snapshot
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-navy-dark dark:text-white">
                    Modern React &amp; Architecture
                  </h3>
                </div>
                <span className="rounded-full bg-teal-light px-2.5 py-1 text-xs font-semibold text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
                  75% Complete
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {[
                  { title: 'Thinking in Reusable Components', done: true, time: '12:40' },
                  { title: 'State & Custom Hooks Patterns', done: true, time: '18:15' },
                  { title: 'Context API at Scale', done: true, time: '15:50' },
                  { title: 'Protected Routes & Dashboard Shells', done: false, time: '14:20' },
                ].map((lesson) => (
                  <div
                    key={lesson.title}
                    className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface-soft/70 px-3.5 py-2.5 dark:border-navy-light dark:bg-navy-deep/60"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          lesson.done
                            ? 'text-teal-primary dark:text-teal-secondary'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                      <span className="text-sm font-medium text-navy-dark dark:text-slate-200">
                        {lesson.title}
                      </span>
                    </div>
                    <span className="text-xs text-text-muted dark:text-slate-400">{lesson.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-teal-light px-4 py-3 dark:bg-navy-light/70">
                <div>
                  <p className="text-xs font-medium text-teal-primary dark:text-teal-secondary">
                    Next Milestone
                  </p>
                  <p className="text-sm font-semibold text-navy-dark dark:text-white">
                    Complete Quiz to Earn Certificate
                  </p>
                </div>
                <Link to="/login">
                  <Button size="sm">Resume</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
