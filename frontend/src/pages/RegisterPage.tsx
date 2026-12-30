import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { collegesApi } from '../api/client';
import { College } from '../types';
import { SearchableCollegeSelect } from '../components/SearchableCollegeSelect';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [colleges, setColleges] = useState<College[]>([]);
  const [selectedCollegeId, setSelectedCollegeId] = useState('');
  const [idType, setIdType] = useState('College ID');
  const [enrollmentId, setEnrollmentId] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [loadingColleges, setLoadingColleges] = useState(true);
  const [collegesError, setCollegesError] = useState('');
  const [loading, setLoading] = useState(false);

  const loadColleges = React.useCallback(async () => {
    setLoadingColleges(true);
    setCollegesError('');
    const maxAttempts = 3;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const list = await collegesApi.list();
        if (Array.isArray(list) && list.length > 0) {
          setColleges(list);
          setCollegesError('');
          setLoadingColleges(false);
          return;
        }
        setColleges(list || []);
        if (attempt < maxAttempts) {
          await new Promise((res) => setTimeout(res, 1500 * attempt));
          continue;
        }
      } catch (err) {
        console.error(`Failed to load college directory (attempt ${attempt}/${maxAttempts})`, err);
        if (attempt < maxAttempts) {
          await new Promise((res) => setTimeout(res, 1500 * attempt));
          continue;
        }
        setCollegesError('Could not load the college directory. Server may be waking up.');
      }
    }
    setLoadingColleges(false);
  }, []);

  useEffect(() => {
    loadColleges();
  }, [loadColleges]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    if (val && !/^[A-Za-z\s]+$/.test(val)) {
      setNameError('Full name must contain alphabetic characters and spaces only');
    } else {
      setNameError('');
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
    if (digits && digits.length < 10) {
      setPhoneError('Phone number must be exactly 10 digits');
    } else {
      setPhoneError('');
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPassword(val);
    if (val && val.length < 8) {
      setPasswordError('Password must be at least 8 characters');
    } else {
      setPasswordError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      setNameError('Name is required');
      error('Full name is required');
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(trimmedName)) {
      setNameError('Full name must contain alphabetic characters and spaces only');
      error('Full name cannot contain numbers or special characters');
      return;
    }

    if (!trimmedEmail) {
      setEmailError('Email is required');
      error('Email address is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address');
      error('Please provide a valid email format (e.g. student@college.edu)');
      return;
    }

    if (!phone) {
      setPhoneError('Phone number is required');
      error('Phone number is required');
      return;
    }
    if (phone.length !== 10) {
      setPhoneError('Phone number must be exactly 10 digits');
      error('Phone number must be 10 digits');
      return;
    }

    if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      error('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      await register(trimmedName, trimmedEmail, phone, password, {
        collegeId: selectedCollegeId || undefined,
        idType: idType || undefined,
        enrollmentId: enrollmentId.trim() || undefined,
      });
      success('Registration successful! Welcome to SkillMate.');
      navigate('/verification');
    } catch (err: any) {
      error(err.message || 'Registration failed. Check your information.');
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = (hasError?: boolean) =>
    `w-full bg-transparent border-0 border-b py-3 text-sm sm:text-base text-[#111110] placeholder:text-[#111110]/35 focus:outline-none transition-colors ${
      hasError ? 'border-red-600 focus:border-red-700' : 'border-[#111110]/30 focus:border-[#111110]'
    }`;

  return (
    <div className="min-h-screen bg-[#f0ebe1] text-[#111110] font-whatsapp flex flex-col lg:flex-row overflow-x-clip selection:bg-[#111110] selection:text-[#f0ebe1]">
      {/* ==================== LEFT: STICKY CINEMATIC VIDEO PANEL (DESKTOP) ==================== */}
      <aside className="relative hidden lg:flex lg:w-[46%] xl:w-[48%] lg:sticky lg:top-0 lg:h-screen flex-col justify-between overflow-hidden bg-[#151513] text-white p-10 xl:p-12 shrink-0">
        <video
          src="/videos/students-project-2k.mp4"
          poster="/images/students-project-poster.jpg"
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
              'linear-gradient(180deg, rgba(12,12,11,0.52) 0%, rgba(12,12,11,0.18) 44%, rgba(12,12,11,0.8) 100%)',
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
            Build with verified peers across Mumbai.
          </h2>
          <p className="text-sm text-white/75 leading-relaxed">
            Confirm your college email or ID to unlock paid tasks, zero-fee skill swaps, and private 1:1 chat.
          </p>
        </div>
      </aside>

      {/* ==================== RIGHT: WARM CREAM REGISTRATION CANVAS ==================== */}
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
            to="/login"
            className="text-xs sm:text-[13px] font-medium text-[#111110] hover:opacity-70 transition whitespace-nowrap"
          >
            Sign in
          </Link>
        </header>

        {/* Centered Registration Form */}
        <div className="w-full max-w-lg mx-auto py-10 sm:py-12">
          <div className="sm-auth-in space-y-2.5 mb-9">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#57534e]">
              Create Account
            </p>
            <h1 className="text-3xl sm:text-[40px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#111110]">
              Join SkillMate
            </h1>
            <p className="text-sm sm:text-[15px] text-[#57534e] leading-relaxed">
              Create your verified student account to trade skills across colleges.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="sm-auth-in sm-auth-d1 space-y-1.5">
              <label
                htmlFor="reg-name"
                className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
              >
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={handleNameChange}
                placeholder="Aarav Sharma"
                autoComplete="name"
                className={fieldClass(Boolean(nameError))}
              />
              {nameError && <p className="text-xs text-red-700 font-medium">{nameError}</p>}
            </div>

            {/* Email & Phone 2-column row */}
            <div className="sm-auth-in sm-auth-d1 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
                >
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="aarav@somaiya.edu"
                  autoComplete="email"
                  className={fieldClass(Boolean(emailError))}
                />
                {emailError && <p className="text-xs text-red-700 font-medium">{emailError}</p>}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="reg-phone"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
                >
                  Phone (10 digits)
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="9876543210"
                  maxLength={10}
                  autoComplete="tel"
                  className={fieldClass(Boolean(phoneError))}
                />
                {phoneError && <p className="text-xs text-red-700 font-medium">{phoneError}</p>}
              </div>
            </div>

            {/* College / University Dropdown */}
            <div className="sm-auth-in sm-auth-d2 relative z-30 space-y-1.5">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]">
                College / University
              </label>
              <SearchableCollegeSelect
                variant="editorial"
                colleges={colleges}
                selectedCollegeId={selectedCollegeId}
                onChange={(id) => setSelectedCollegeId(id)}
                loading={loadingColleges}
                loadError={collegesError}
                onRetry={loadColleges}
                placeholder="Search & select your College / University..."
              />
            </div>

            {/* ID Type & Roll No */}
            <div className="sm-auth-in sm-auth-d2 relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-id-type"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
                >
                  ID Type
                </label>
                <select
                  id="reg-id-type"
                  value={idType}
                  onChange={(e) => setIdType(e.target.value)}
                  className={`${fieldClass(false)} bg-[#f0ebe1] cursor-pointer`}
                >
                  <option value="College ID">College ID</option>
                  <option value="Student ID">Student ID</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="reg-enrollment"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
                >
                  Roll No (Optional)
                </label>
                <input
                  id="reg-enrollment"
                  type="text"
                  value={enrollmentId}
                  onChange={(e) => setEnrollmentId(e.target.value)}
                  placeholder="e.g. TCET202301"
                  className={fieldClass(false)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="sm-auth-in sm-auth-d3 relative z-10 space-y-1.5">
              <label
                htmlFor="reg-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]"
              >
                Password (min 8 chars)
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={handlePasswordChange}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  className={`${fieldClass(Boolean(passwordError))} pr-10`}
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
              {passwordError && <p className="text-xs text-red-700 font-medium">{passwordError}</p>}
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
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Student Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-center text-sm text-[#57534e]">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-[#111110] border-b border-[#111110]/40 hover:border-[#111110] pb-0.5 transition"
                >
                  Sign in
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
