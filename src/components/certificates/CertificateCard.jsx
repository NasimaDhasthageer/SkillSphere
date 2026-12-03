import { Award, Download, GraduationCap, Printer } from 'lucide-react';
import { Button } from '../common/Button';

export function CertificateCard({ certificate, studentName }) {
  const formattedDate = new Date(certificate.issuedAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // White Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer Navy & Inner Teal border
    ctx.strokeStyle = '#102A43';
    ctx.lineWidth = 14;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.strokeStyle = '#0F766E';
    ctx.lineWidth = 4;
    ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

    // Brand header
    ctx.fillStyle = '#0F766E';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SKILLSPHERE LEARNING PLATFORM', canvas.width / 2, 150);

    ctx.fillStyle = '#64748B';
    ctx.font = '20px sans-serif';
    ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 200);

    ctx.fillStyle = '#102A43';
    ctx.font = '24px sans-serif';
    ctx.fillText('This certifies that', canvas.width / 2, 310);

    // Student Name
    ctx.fillStyle = '#102A43';
    ctx.font = 'bold 62px sans-serif';
    ctx.fillText(studentName, canvas.width / 2, 400);

    ctx.fillStyle = '#64748B';
    ctx.font = '24px sans-serif';
    ctx.fillText('has successfully completed the course', canvas.width / 2, 480);

    // Course Name
    ctx.fillStyle = '#0F766E';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText(certificate.courseTitle, canvas.width / 2, 565);

    // Footer metadata
    ctx.fillStyle = '#102A43';
    ctx.font = '22px sans-serif';
    ctx.fillText(`Issued on ${formattedDate}`, canvas.width / 2, 710);

    ctx.fillStyle = '#64748B';
    ctx.font = '18px monospace';
    ctx.fillText(`Credential ID: ${certificate.id}`, canvas.width / 2, 760);

    ctx.fillStyle = '#102A43';
    ctx.font = 'italic 20px sans-serif';
    ctx.fillText(`Instructor: ${certificate.instructorName || 'SkillSphere Faculty'}`, canvas.width / 2, 830);

    const link = document.createElement('a');
    link.download = `SkillSphere-${certificate.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="rounded-3xl border-2 border-navy-dark/20 bg-white p-6 shadow-md dark:border-navy-light dark:bg-navy-dark sm:p-10">
      <div className="rounded-2xl border border-teal-primary/30 bg-teal-light/30 p-6 text-center dark:border-navy-light dark:bg-navy-deep sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-dark text-white shadow-sm dark:bg-teal-primary">
          <GraduationCap className="h-7 w-7 text-teal-secondary dark:text-white" />
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-teal-primary dark:text-teal-secondary">
          SkillSphere Certificate of Completion
        </p>

        <p className="mt-6 text-sm text-text-muted dark:text-slate-400">
          This proudly certifies that
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-navy-dark dark:text-white sm:text-4xl">
          {studentName}
        </h2>

        <p className="mt-4 text-sm text-text-muted dark:text-slate-400">
          has successfully completed all lessons in
        </p>

        <h3 className="mt-2 text-lg font-bold text-teal-primary dark:text-teal-secondary sm:text-2xl">
          {certificate.courseTitle}
        </h3>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 border-t border-border-subtle pt-6 text-xs text-text-muted dark:border-navy-light dark:text-slate-400 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-1.5">
            <Award className="h-4 w-4 text-teal-primary dark:text-teal-secondary" />
            <span>Instructor: {certificate.instructorName}</span>
          </div>
          <span>Issued: {formattedDate}</span>
          <span className="font-mono text-[11px]">{certificate.id}</span>
        </div>
      </div>

      <div className="no-print mt-5 flex flex-wrap justify-end gap-3">
        <Button variant="outline" size="sm" onClick={handlePrint}>
          <Printer className="h-4 w-4" />
          Print Certificate
        </Button>
        <Button size="sm" onClick={handleDownload}>
          <Download className="h-4 w-4" />
          Download PNG
        </Button>
      </div>
    </div>
  );
}
