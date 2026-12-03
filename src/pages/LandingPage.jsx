import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/landing/HeroSection';
import { FeaturedCourses } from '../components/landing/FeaturedCourses';
import { CategoriesSection } from '../components/landing/CategoriesSection';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { useAuth } from '../context/AuthContext';

export function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-surface-soft text-navy-dark dark:bg-navy-deep dark:text-slate-100">
      <Navbar user={user} />
      <main>
        <HeroSection />
        <FeaturedCourses />
        <CategoriesSection />
        <BenefitsSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
