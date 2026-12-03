import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, Moon, Search, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Sidebar } from './Sidebar';

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const initials = (user?.name || 'S')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-screen bg-surface-soft text-navy-dark dark:bg-navy-deep dark:text-slate-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border-subtle bg-white px-4 dark:border-navy-light dark:bg-navy-dark sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2 text-navy-dark hover:bg-teal-light dark:text-slate-200 dark:hover:bg-navy-light lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              to="/courses"
              className="hidden items-center gap-2 rounded-xl border border-border-subtle bg-surface-soft px-3.5 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-teal-primary hover:text-navy-dark dark:border-navy-light dark:bg-navy-deep dark:text-slate-300 sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5 text-teal-primary dark:text-teal-secondary" />
              Search courses...
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              className="rounded-xl p-2 text-navy-dark transition-colors duration-200 hover:bg-teal-light hover:text-teal-primary dark:text-slate-200 dark:hover:bg-navy-light"
              aria-label={theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            >
              {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>

            <Link
              to="/settings"
              className="flex items-center gap-2.5 rounded-xl px-2 py-1 transition-colors hover:bg-teal-light dark:hover:bg-navy-light"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-primary text-xs font-bold text-white">
                {initials}
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-navy-dark dark:text-white">
                  {user?.name}
                </p>
                <p className="text-[11px] text-text-muted dark:text-slate-400">
                  {user?.role || 'Student'}
                </p>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
