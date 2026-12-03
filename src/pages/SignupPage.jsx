import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validateName, validatePassword } from '../utils/validators';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';

export function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    const nextErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: confirmPassword !== password ? 'Passwords do not match.' : '',
    };
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;

    const result = signup({ name, email, password });
    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-soft px-4 py-12 dark:bg-navy-deep">
      <Link to="/" className="mb-8 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-primary text-white shadow-sm">
          <GraduationCap className="h-5 w-5" />
        </div>
        <span className="text-xl font-bold tracking-tight text-navy-dark dark:text-white">
          SkillSphere
        </span>
      </Link>

      <Card className="w-full max-w-md p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-dark dark:text-white">
            Create your account
          </h1>
          <p className="mt-1.5 text-sm text-text-muted dark:text-slate-400">
            Learn. Practice. Grow. Start tracking your skills today.
          </p>
        </div>

        {serverError && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <Input
            id="signup-name"
            type="text"
            label="Full name"
            placeholder="Alex Morgan"
            icon={User}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
          />

          <Input
            id="signup-email"
            type="email"
            label="Email address"
            placeholder="you@example.com"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <Input
            id="signup-password"
            type="password"
            label="Password"
            placeholder="Minimum 6 characters"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <Input
            id="signup-confirm"
            type="password"
            label="Confirm password"
            placeholder="Repeat your password"
            icon={Lock}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
          />

          <Button type="submit" className="w-full" size="lg">
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted dark:text-slate-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-teal-primary hover:underline dark:text-teal-secondary"
          >
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
