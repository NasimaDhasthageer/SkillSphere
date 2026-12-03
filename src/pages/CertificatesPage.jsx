import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { CertificateCard } from '../components/certificates/CertificateCard';

export function CertificatesPage() {
  const { user } = useAuth();
  const { certificates } = useLearning();

  return (
    <div className="space-y-6">
      <div className="no-print">
        <h1 className="text-2xl font-bold text-navy-dark dark:text-white">
          My Certificates
        </h1>
        <p className="mt-1 text-sm text-text-muted dark:text-slate-400">
          Certificates are automatically generated when you complete 100% of a course&apos;s lessons.
        </p>
      </div>

      {certificates.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certificates earned yet"
          description="Complete all lessons in any enrolled course to unlock your printable and downloadable certificate."
          action={
            <Link to="/courses">
              <Button>Explore Courses</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-8">
          {certificates.map((cert) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              studentName={user?.name || 'SkillSphere Learner'}
            />
          ))}
        </div>
      )}
    </div>
  );
}
