import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { COURSES } from '../data/courses';
import { CourseCard } from '../components/courses/CourseCard';
import { CourseFilters } from '../components/courses/CourseFilters';
import { EmptyState } from '../components/common/EmptyState';
import { Button } from '../components/common/Button';

export function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [level, setLevel] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    if (nextCat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: nextCat }, { replace: true });
    }
  };

  const handleReset = () => {
    setSearch('');
    setCategory('All');
    setLevel('All');
    setPriceFilter('All');
    setSortBy('default');
    setSearchParams({}, { replace: true });
  };

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = COURSES.filter((course) => {
      const matchesCategory = category === 'All' || course.category === category;
      const matchesLevel = level === 'All' || course.level === level;
      const matchesPrice =
        priceFilter === 'All' ||
        (priceFilter === 'Free' && course.price === 0) ||
        (priceFilter === 'Paid' && course.price > 0);
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.instructor.name.toLowerCase().includes(q);
      return matchesCategory && matchesLevel && matchesPrice && matchesQuery;
    });

    if (sortBy === 'rating-desc') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'duration-asc') {
      return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    if (sortBy === 'duration-desc') {
      return [...list].sort((a, b) => b.durationMinutes - a.durationMinutes);
    }
    return list;
  }, [search, category, level, priceFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-navy-dark dark:text-white">Course Catalog</h1>
          <p className="mt-1 text-sm text-text-muted dark:text-slate-400">
            Browse {COURSES.length} structured courses across 6 core disciplines.
          </p>
        </div>
        <p className="text-xs font-semibold text-teal-primary dark:text-teal-secondary">
          Showing {filteredCourses.length} of {COURSES.length} courses
        </p>
      </div>

      <CourseFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={handleCategoryChange}
        level={level}
        onLevelChange={setLevel}
        priceFilter={priceFilter}
        onPriceFilterChange={setPriceFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={handleReset}
      />

      {filteredCourses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No courses match your filters"
          description="Try clearing your search query or selecting a different category, level, or price filter."
          action={<Button onClick={handleReset}>Reset Filters</Button>}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
