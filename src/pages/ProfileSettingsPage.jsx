import { useState } from 'react';
import { Check, Moon, RotateCcw, Sun, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLearning } from '../context/LearningContext';
import { validateName } from '../utils/validators';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';

export function ProfileSettingsPage() {
  const { user, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const { enrolledCourses, completedLessons, quizHistory, certificates, resetProgress } =
    useLearning();

  const [name, setName] = useState(user?.name || '');
  const [role, setRole] = useState(user?.role || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [weeklyGoalHours, setWeeklyGoalHours] = useState(user?.weeklyGoalHours || 5);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const totalCompletedLessons = Object.values(completedLessons).reduce(
    (sum, list) => sum + (list?.length || 0),
    0
  );

  const handleSave = (e) => {
    e.preventDefault();
    const nameErr = validateName(name);
    if (nameErr) {
      setError(nameErr);
      return;
    }
    setError('');
    updateProfile({
      name: name.trim(),
      role: role.trim() || 'Learner',
      bio: bio.trim(),
      weeklyGoalHours: Number(weeklyGoalHours) || 5,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-navy-dark dark:text-white">
          Profile &amp; Settings
        </h1>
        <p className="mt-1 text-sm text-text-muted dark:text-slate-400">
          Manage your student profile, learning preferences, and appearance theme.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Edit Profile Form */}
        <Card className="lg:col-span-7">
          <div className="mb-5 flex items-center gap-3 border-b border-border-subtle pb-4 dark:border-navy-light">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-light text-teal-primary dark:bg-teal-primary/25 dark:text-teal-secondary">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-navy-dark dark:text-white">
                Student Profile
              </h2>
              <p className="text-xs text-text-muted dark:text-slate-400">
                This name appears on your SkillSphere certificates.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <Input
              id="profile-name"
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={error}
            />

            <Input
              id="profile-email"
              label="Email Address"
              value={user?.email || ''}
              disabled
              className="cursor-not-allowed opacity-70"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="profile-role"
                label="Title / Focus"
                placeholder="e.g. Frontend Developer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />

              <Input
                id="profile-goal"
                type="number"
                min={1}
                max={40}
                label="Weekly Study Goal (hours)"
                value={weeklyGoalHours}
                onChange={(e) => setWeeklyGoalHours(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-bio"
                className="block text-sm font-medium text-navy-dark dark:text-slate-200"
              >
                Bio
              </label>
              <textarea
                id="profile-bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy-dark focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-teal-primary/20 dark:border-navy-light dark:bg-navy-deep dark:text-white"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit">Save Changes</Button>
              {savedNotice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-primary dark:text-teal-secondary">
                  <Check className="h-4 w-4" />
                  Profile updated
                </span>
              )}
            </div>
          </form>
        </Card>

        {/* Right Column: Stats & Theme */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <h2 className="text-base font-bold text-navy-dark dark:text-white">
              Learning Statistics
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-surface-soft p-3.5 dark:bg-navy-deep">
                <p className="text-xs text-text-muted dark:text-slate-400">Enrolled</p>
                <p className="mt-1 text-xl font-bold text-navy-dark dark:text-white">
                  {enrolledCourses.length}
                </p>
              </div>
              <div className="rounded-xl bg-surface-soft p-3.5 dark:bg-navy-deep">
                <p className="text-xs text-text-muted dark:text-slate-400">Lessons Done</p>
                <p className="mt-1 text-xl font-bold text-navy-dark dark:text-white">
                  {totalCompletedLessons}
                </p>
              </div>
              <div className="rounded-xl bg-surface-soft p-3.5 dark:bg-navy-deep">
                <p className="text-xs text-text-muted dark:text-slate-400">Quizzes Taken</p>
                <p className="mt-1 text-xl font-bold text-navy-dark dark:text-white">
                  {quizHistory.length}
                </p>
              </div>
              <div className="rounded-xl bg-surface-soft p-3.5 dark:bg-navy-deep">
                <p className="text-xs text-text-muted dark:text-slate-400">Certificates</p>
                <p className="mt-1 text-xl font-bold text-navy-dark dark:text-white">
                  {certificates.length}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-bold text-navy-dark dark:text-white">
              Theme Preferences
            </h2>
            <p className="mt-1 text-xs text-text-muted dark:text-slate-400">
              Choose how SkillSphere looks on your device.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                aria-pressed={theme === 'light'}
                onClick={() => setTheme('light')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-all duration-200 ${
                  theme === 'light'
                    ? 'border-teal-primary bg-teal-light text-teal-primary shadow-xs'
                    : 'border-border-subtle text-navy-dark hover:bg-surface-soft dark:border-navy-light dark:text-slate-300 dark:hover:bg-navy-light'
                }`}
              >
                <Sun className="h-[18px] w-[18px] shrink-0" />
                <span>Light Mode</span>
              </button>

              <button
                type="button"
                aria-pressed={theme === 'dark'}
                onClick={() => setTheme('dark')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-all duration-200 ${
                  theme === 'dark'
                    ? 'border-teal-secondary bg-teal-primary/25 text-teal-secondary shadow-xs'
                    : 'border-border-subtle text-navy-dark hover:bg-surface-soft dark:border-navy-light dark:text-slate-300 dark:hover:bg-navy-light'
                }`}
              >
                <Moon className="h-[18px] w-[18px] shrink-0" />
                <span>Dark Mode</span>
              </button>
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-bold text-navy-dark dark:text-white">
              Reset Learning Data
            </h2>
            <p className="mt-1 text-xs text-text-muted dark:text-slate-400">
              Restore your enrollments, quiz history, and certificates to the initial state.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
              onClick={resetProgress}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
