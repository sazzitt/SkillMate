import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const from = (location.state as any)?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      error('Please enter your registered email address');
      return;
    }

    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      error('Please enter a valid email address (e.g. student@gmail.com)');
      return;
    }

    if (!password) {
      error('Please enter your password');
      return;
    }

    setLoading(true);
    try {
      await login(cleanEmail, password);
      success('Welcome back to SkillMate!');
      navigate(from, { replace: true });
    } catch (err: any) {
      error(err.message || 'Invalid email or password. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0ebe1] text-[#111110] font-whatsapp flex flex-col lg:flex-row overflow-x-clip selection:bg-[#111110] selection:text-[#f0ebe1]">
      {/* ==================== LEFT: CINEMATIC VIDEO PANEL (DESKTOP) ==================== */}
      <aside className="relative hidden lg:flex lg:w-[52%] xl:w-[54%] min-h-screen flex-col justify-between overflow-hidden bg-[#151513] text-white p-10 xl:p-12">
        <video
          src="/videos/mumbai-dusk-2k.mp4"
          poster="/images/mumbai-dusk-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,12,11,0.52) 0%, rgba(12,12,11,0.18) 45%, rgba(12,12,11,0.78) 100%)',
          }}
        />

        {/* Top brand link */}
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <svg
              width="24"
              height="24"
              viewBox="0 0 28 28"
              fill="none"
              className="text-white/90 transition-transform duration-500 group-hover:rotate-45"
              aria-hidden="true"
            >
              <path d="M14 2L16.4 11.6L26 14L16.4 16.4L14 26L11.6 16.4L2 14L11.6 11.6L14 2Z" stroke="currentColor" strokeWidth="1.25" />
              <circle cx="14" cy="14" r="2.1" fill="currentColor" />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="text-[9px] uppercase tracking-[0.28em] text-white/75 mb-0.5">
                Mumbai · MMR
              </span>
              <span className="text-lg font-semibold tracking-[0.18em] uppercase">
                SkillMate
              </span>
            </div>
          </Link>
        </div>

        {/* Minimal bottom statement */}
        <div className="relative z-10 max-w-md space-y-4">
          <div className="h-px w-12 bg-white/40" aria-hidden="true" />
          <h2 className="text-3xl xl:text-4xl font-medium tracking-[-0.025em] leading-[1.12] text-white">
            Find the right peer across Mumbai.
          </h2>
          <p className="text-sm text-white/75 leading-relaxed">
            Verified students collaborating through paid tasks, zero-fee skill swaps, and campus study sprints across 20 MMR localities.
          </p>
        </div>
      </aside>

      {/* ==================== RIGHT: WARM CREAM AUTH CANVAS ==================== */}
      <main className="flex-1 flex flex-col justify-between min-h-screen px-5 sm:px-10 lg:px-14 xl:px-20 py-7 sm:py-9">
        {/* Top Navigation Row */}
        <header className="flex items-center justify-between gap-4 border-b border-[#111110]/15 pb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#3f3c37] hover:text-[#111110] transition whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </Link>

          <Link
            to="/"
            className="lg:hidden flex flex-col items-center leading-none whitespace-nowrap"
          >
            <span className="text-[8px] uppercase tracking-[0.26em] text-[#57534e] mb-0.5">
              Mumbai · MMR
            </span>
            <span className="text-[14px] font-semibold tracking-[0.16em] uppercase text-[#111110]">
              SkillMate
            </span>
          </Link>

          <Link
            to="/register"
            className="text-xs sm:text-[13px] font-medium text-[#111110] hover:opacity-70 transition whitespace-nowrap"
          >
            Create account
          </Link>
        </header>

        {/* Centered Login Form */}
        <div className="w-full max-w-md mx-auto py-12 sm:py-16">
          <div className="sm-auth-in space-y-3 mb-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#57534e]">
              Student Sign In
            </p>
            <h1 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#111110]">
              Welcome back
            </h1>
            <p className="text-sm sm:text-[15px] text-[#57534e] leading-relaxed">
              Enter your registered email and password to continue to your SkillMate account.
            </p>
          </div>

          <form className="space-y-7" onSubmit={handleSubmit}>
            <div className="sm-auth-in sm-auth-d1 space-y-2">
              <label
                htmlFor="login-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@gmail.com or college@tcetmumbai.in"
                autoComplete="email"
                className="w-full bg-transparent border-0 border-b border-[#111110]/30 focus:border-[#111110] py-3 text-sm sm:text-base text-[#111110] placeholder:text-[#111110]/35 focus:outline-none transition-colors"
              />
            </div>

            <div className="sm-auth-in sm-auth-d2 space-y-2">
              <label
                htmlFor="login-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full bg-transparent border-0 border-b border-[#111110]/30 focus:border-[#111110] py-3 pr-10 text-sm sm:text-base text-[#111110] placeholder:text-[#111110]/35 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-[#57534e] hover:text-[#111110] transition"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="sm-auth-in sm-auth-d3 pt-3 space-y-5">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#111110] hover:bg-[#2a2926] text-[#f0ebe1] font-medium text-sm tracking-wide disabled:opacity-50 transition-all duration-300 hover:scale-[1.01]"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-center text-sm text-[#57534e]">
                New to SkillMate?{' '}
                <Link
                  to="/register"
                  className="font-semibold text-[#111110] border-b border-[#111110]/40 hover:border-[#111110] pb-0.5 transition"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* Quiet Footer Strip */}
        <footer className="border-t border-[#111110]/15 pt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534e]">
          <span>SkillMate · Verified Student Network</span>
          <span>Mumbai Metropolitan Region</span>
        </footer>
      </main>
    </div>
  );
};
