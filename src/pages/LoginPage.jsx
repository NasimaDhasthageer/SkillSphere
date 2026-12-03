import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validators';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';

export function LoginPage() {
  const { login, loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    const nextErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) return;

    const result = login(email, password);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    navigate(from, { replace: true });
  };

  const handleDemoLogin = () => {
    loginAsDemo();
    navigate(from, { replace: true });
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
          <h1 className="text-2xl font-bold text-navy-dark dark:text-white">Welcome back</h1>
          <p className="mt-1.5 text-sm text-text-muted dark:text-slate-400">
            Sign in to continue your learning journey
          </p>
        </div>

        {serverError && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <Input
            id="login-email"
            type="email"
            label="Email address"
            placeholder="alex@skillsphere.io"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <Input
            id="login-password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <Button type="submit" className="w-full" size="lg">
            Sign In
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-border-subtle dark:bg-navy-light" />
          <span className="text-xs font-medium uppercase text-text-muted">or</span>
          <div className="h-px flex-1 bg-border-subtle dark:bg-navy-light" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleDemoLogin}
        >
          <Sparkles className="h-4 w-4 text-teal-primary dark:text-teal-secondary" />
          Continue with Demo Student Account
        </Button>

        <p className="mt-6 text-center text-sm text-text-muted dark:text-slate-400">
          Don&apos;t have an account?{' '}
          <Link
            to="/signup"
            className="font-semibold text-teal-primary hover:underline dark:text-teal-secondary"
          >
            Sign up free
          </Link>
        </p>
      </Card>
    </div>
  );
}
