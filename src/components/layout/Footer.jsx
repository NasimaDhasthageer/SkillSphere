import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-navy-dark py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-primary text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white">SkillSphere</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-slate-300">
              Learn. Practice. Grow. A modern learning management platform built for focused
              skill mastery, interactive quizzes, and verified growth.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#featured" className="hover:text-teal-secondary">
                  Featured Courses
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-teal-secondary">
                  Categories
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-teal-secondary">
                  Why SkillSphere
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-teal-secondary">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Account</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/login" className="hover:text-teal-secondary">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-teal-secondary">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-teal-secondary">
                  Student Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-navy-light pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} SkillSphere Learning Management Platform.</p>
          <p>Learn. Practice. Grow.</p>
        </div>
      </div>
    </footer>
  );
}
