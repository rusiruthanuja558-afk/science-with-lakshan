import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Info, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { parseFriendlyError } from '../lib/firebase';
import { BrandLogo } from '../components/BrandLogo';
import { ScienceBackground } from '../components/ScienceBackground';

type Mode = 'login' | 'register' | 'reset';

export function LoginPage() {
  const {
    user,
    isAdmin,
    settings,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    resetPassword,
  } = useAuth();
  const navigate = useNavigate();
  const studentLoginEnabled = Boolean(settings.studentLoginEnabled);

  const [mode, setMode] = useState<Mode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      navigate(isAdmin ? '/admin' : studentLoginEnabled ? '/student' : '/', { replace: true });
    }
  }, [user, isAdmin, studentLoginEnabled, navigate]);

  useEffect(() => {
    if (!studentLoginEnabled && mode !== 'login') {
      setMode('login');
    }
  }, [studentLoginEnabled, mode]);

  const handleGoogle = async () => {
    setError('');
    setInfo('');
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(parseFriendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'login') {
        if (!password) {
          setError('Please enter your password.');
          return;
        }
        await signInWithEmail(email, password);
      } else if (mode === 'register') {
        if (fullName.trim().length < 2) {
          setError('Please enter your full name.');
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters.');
          return;
        }
        await registerWithEmail(fullName, email, password);
        setInfo('Account created! Please verify your email address to unlock full account features.');
      } else {
        await resetPassword(email);
        setInfo('Password reset link sent. Please check your email inbox.');
      }
    } catch (err) {
      setError(parseFriendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid grid-cols-1 lg:grid-cols-12">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-gradient-to-br from-[#F0F9FF] via-[#E6F5FF] to-[#DDF2FF] text-[#183153] p-12 flex-col justify-between overflow-hidden border-r border-[#DDF2FF]">
        <ScienceBackground />
        <div className="relative space-y-6">
          <BrandLogo size="xl" />
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#183153]">
              Science with Lakshan
            </h1>
            <p className="text-[#2196D2] font-semibold font-sinhala text-base">
              {studentLoginEnabled
                ? 'සාමාන්‍ය පෙළ විද්‍යාව — සිංහල මාධ්‍ය ශිෂ්‍ය ද්වාරය'
                : 'සාමාන්‍ය පෙළ විද්‍යාව — පරිපාලක පිවිසුම'}
            </p>
          </div>
          <p className="text-sm text-[#64748B] leading-relaxed max-w-sm">
            {studentLoginEnabled
              ? 'Sign in securely to track your class registrations, check timetables, download approved PDF tutes, replay recorded lessons, and join protected Zoom sessions.'
              : 'The Student Login system is currently turned off. This sign-in screen is reserved for authorized administrator access to manage classes, Explore Science lessons, and site settings.'}
          </p>
        </div>

        <div className="relative text-xs text-[#64748B] space-y-1">
          <p className="flex items-center gap-2 text-[#183153] font-medium">
            <Lock className="w-3.5 h-3.5 text-[#2196D2]" />
            Protected by Firebase Authentication &amp; Role-Based Security
          </p>
          <p>
            {studentLoginEnabled
              ? 'Students cannot select administrator privileges during registration.'
              : 'Students can register for classes and browse Explore Science without logging in.'}
          </p>
        </div>
      </div>

      {/* Right auth card */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 bg-white">
        <div className="w-full max-w-md edu-card rounded-2xl p-7 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 lg:hidden">
            <BrandLogo size="md" />
            <div>
              <p className="text-base font-bold text-[#183153]">Science with Lakshan</p>
              <p className="text-xs text-[#64748B]">
                {studentLoginEnabled ? 'Student & Teacher Portal' : 'Administrator Portal'}
              </p>
            </div>
          </div>

          {!studentLoginEnabled && (
            <div className="rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] p-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#2196D2] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs sm:text-sm">
                  <p className="font-bold text-[#183153]">
                    Student Login is Currently Disabled
                  </p>
                  <p className="text-[#64748B] leading-relaxed">
                    You do not need an account to browse Explore Science, check class timetables, or submit a class registration.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pl-6">
                <Link
                  to="/register"
                  className="btn-blue-gradient inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold"
                >
                  Register for Classes
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/explore-science"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-[#DDF2FF] text-[#183153] hover:bg-[#DDF2FF]/50 text-xs font-semibold"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#2196D2]" />
                  Explore Science
                </Link>
              </div>
            </div>
          )}

          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-[#183153] tracking-tight">
              {!studentLoginEnabled && 'Administrator Sign-In'}
              {studentLoginEnabled && mode === 'login' && 'Sign in to your account'}
              {studentLoginEnabled && mode === 'register' && 'Create a student account'}
              {studentLoginEnabled && mode === 'reset' && 'Reset your password'}
            </h2>
            <p className="text-sm text-[#64748B]">
              {!studentLoginEnabled &&
                'Authorized teacher sign-in to manage the platform and settings.'}
              {studentLoginEnabled &&
                mode === 'login' &&
                'Use Google Sign-In or your registered email address.'}
              {studentLoginEnabled &&
                mode === 'register' &&
                'Individual accounts are created with Student access.'}
              {studentLoginEnabled &&
                mode === 'reset' &&
                'Enter your email to receive a password reset link.'}
            </p>
          </div>

          {/* Google Sign-In (Active by default) */}
          <button
            type="button"
            onClick={() => void handleGoogle()}
            disabled={busy}
            className="w-full py-2.5 px-4 rounded-xl border border-[#DDF2FF] bg-white hover:bg-[#F0F9FF] disabled:opacity-60 text-sm font-semibold text-[#183153] flex items-center justify-center gap-2.5 transition-colors shadow-[0_4px_12px_-6px_rgba(33,150,210,0.2)]"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <div className="relative flex items-center">
            <div className="flex-1 border-t border-[#DDF2FF]" />
            <span className="px-3 text-xs text-[#64748B]">or with email</span>
            <div className="flex-1 border-t border-[#DDF2FF]" />
          </div>

          {/* Mode Tabs (hidden when student login is turned off) */}
          {studentLoginEnabled && (
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#F0F9FF] border border-[#DDF2FF] rounded-xl text-xs font-semibold">
              {(['login', 'register', 'reset'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    setError('');
                    setInfo('');
                  }}
                  className={`py-2 rounded-lg capitalize transition-colors ${
                    mode === m
                      ? 'bg-white text-[#2196D2] shadow-[0_2px_8px_-2px_rgba(33,150,210,0.22)]'
                      : 'text-[#64748B] hover:text-[#183153]'
                  }`}
                >
                  {m === 'reset' ? 'Reset' : m}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={(e) => void handleEmailSubmit(e)} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-name" className="block text-sm font-medium text-[#183153] mb-1">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Student full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-sm font-medium text-[#183153] mb-1">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <label htmlFor="auth-password" className="block text-sm font-medium text-[#183153] mb-1">
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
                />
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 leading-relaxed">
                {error}
              </div>
            )}

            {info && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 flex items-start gap-2 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{info}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="btn-blue-gradient w-full py-2.5 rounded-xl disabled:opacity-60 text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              {busy
                ? 'Please wait...'
                : mode === 'login'
                ? 'Sign In'
                : mode === 'register'
                ? 'Create Student Account'
                : 'Send Password Reset Email'}
            </button>
          </form>

          <p className="text-xs text-[#64748B] text-center">
            Looking to register for a class batch?{' '}
            <Link to="/register" className="text-[#2196D2] font-semibold hover:underline">
              Open Class Registration
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
