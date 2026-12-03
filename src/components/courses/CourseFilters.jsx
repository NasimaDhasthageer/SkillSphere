import { Search, X } from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSE_LEVELS,
  PRICE_FILTERS,
  SORT_OPTIONS,
} from '../../data/courses';
import { Input } from '../common/Input';

export function CourseFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  level,
  onLevelChange,
  priceFilter,
  onPriceFilterChange,
  sortBy,
  onSortChange,
  onReset,
}) {
  const hasFilters =
    search || category !== 'All' || level !== 'All' || priceFilter !== 'All' || sortBy !== 'default';

  return (
    <div className="space-y-4 rounded-2xl border border-border-subtle bg-white p-4 shadow-sm dark:border-navy-light dark:bg-navy-dark sm:p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex-1">
          <Input
            id="course-search"
            type="text"
            placeholder="Search courses by title, topic, or instructor..."
            icon={Search}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={level}
            onChange={(e) => onLevelChange(e.target.value)}
            aria-label="Filter by difficulty level"
            className="rounded-xl border border-border-subtle bg-white px-3 py-2.5 text-sm text-navy-dark focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-teal-primary/20 dark:border-navy-light dark:bg-navy-deep dark:text-slate-100"
          >
            {COURSE_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl === 'All' ? 'All Levels' : lvl}
              </option>
            ))}
          </select>

          <select
            value={priceFilter}
            onChange={(e) => onPriceFilterChange(e.target.value)}
            aria-label="Filter by price"
            className="rounded-xl border border-border-subtle bg-white px-3 py-2.5 text-sm text-navy-dark focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-teal-primary/20 dark:border-navy-light dark:bg-navy-deep dark:text-slate-100"
          >
            {PRICE_FILTERS.map((pf) => (
              <option key={pf} value={pf}>
                {pf === 'All' ? 'All Prices' : pf}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort courses"
            className="rounded-xl border border-border-subtle bg-white px-3 py-2.5 text-sm text-navy-dark focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-teal-primary/20 dark:border-navy-light dark:bg-navy-deep dark:text-slate-100"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                Sort: {opt.label}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-navy-dark hover:bg-teal-light hover:text-teal-primary dark:text-slate-300 dark:hover:bg-navy-light"
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {COURSE_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-teal-primary text-white shadow-xs'
                  : 'bg-surface-soft text-navy-dark hover:bg-teal-light hover:text-teal-primary dark:bg-navy-deep dark:text-slate-300 dark:hover:bg-navy-light'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
