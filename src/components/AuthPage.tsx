import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Eye, EyeOff } from 'lucide-react';
import { CITIES } from '../data/events';

export type AuthScreenMode = 'login' | 'signup' | 'organizer' | 'forgot';

interface AuthPageProps {
  mode: AuthScreenMode;
  defaultCityId: string;
  onChangeMode: (mode: AuthScreenMode) => void;
  onBackHome: () => void;
  onOpenOrganizerDashboard: () => void;
}

type FieldErrors = Record<string, string>;

const ORG_TYPES = [
  'College Tech Club',
  'Student Community',
  'Academic Society',
  'Independent Student Collective',
  'Non-Profit Educational Group',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ConfirmationState {
  title: string;
  statusLabel: string;
  message: string;
  detailLine?: string;
  showOrganizerPreviewLink?: boolean;
}

export function AuthPage({
  mode,
  defaultCityId,
  onChangeMode,
  onBackHome,
  onOpenOrganizerDashboard,
}: AuthPageProps) {
  // Shared
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);

  // Login & Forgot Password
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [resetEmail, setResetEmail] = useState('');

  // Student Sign Up
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [studentCityId, setStudentCityId] = useState(defaultCityId);

  // Organizer Registration
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState(ORG_TYPES[0]);
  const [orgEmail, setOrgEmail] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [orgCityId, setOrgCityId] = useState(defaultCityId);
  const [orgPassword, setOrgPassword] = useState('');

  useEffect(() => {
    setErrors({});
    setConfirmation(null);
    setShowPassword(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [mode]);

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const getCityName = (id: string) => CITIES.find((c) => c.id === id)?.name ?? id;

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: FieldErrors = {};
    if (!loginEmail.trim()) {
      next.loginEmail = 'Enter your email address.';
    } else if (!EMAIL_RE.test(loginEmail.trim())) {
      next.loginEmail = 'Enter a valid email address.';
    }
    if (!loginPassword) {
      next.loginPassword = 'Enter your password.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setConfirmation({
      title: 'Demo sign-in validated',
      statusLabel: 'FRONTEND PREVIEW',
      message:
        'Your credentials passed client-side checks. No session was created because live authentication will be connected with Supabase in the backend stage.',
      detailLine: `Email entered: ${loginEmail.trim()}`,
    });
  };

  const handleForgotSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: FieldErrors = {};
    if (!resetEmail.trim()) {
      next.resetEmail = 'Enter the email associated with your account.';
    } else if (!EMAIL_RE.test(resetEmail.trim())) {
      next.resetEmail = 'Enter a valid email address.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setConfirmation({
      title: 'Password reset preview',
      statusLabel: 'NO EMAIL SENT',
      message:
        'In production, Supabase will send a password reset link if an account exists for this address. No email is sent in this frontend preview.',
      detailLine: `Address checked: ${resetEmail.trim()}`,
    });
  };

  const handleStudentSignUp = (e: FormEvent) => {
    e.preventDefault();
    const next: FieldErrors = {};
    if (!studentName.trim()) {
      next.studentName = 'Enter your full name.';
    }
    if (!studentEmail.trim()) {
      next.studentEmail = 'Enter your email address.';
    } else if (!EMAIL_RE.test(studentEmail.trim())) {
      next.studentEmail = 'Enter a valid email address.';
    }
    if (!studentPassword) {
      next.studentPassword = 'Create a password.';
    } else if (studentPassword.length < 8) {
      next.studentPassword = 'Use at least 8 characters.';
    }
    if (!studentCityId) {
      next.studentCityId = 'Select your city.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setConfirmation({
      title: 'Student account preview ready',
      statusLabel: 'FRONTEND PREVIEW',
      message:
        'Your registration details are valid for demo purposes. Real account creation and email verification will be implemented with Supabase.',
      detailLine: `${studentName.trim()} · ${getCityName(studentCityId)}${
        collegeName.trim() ? ` · ${collegeName.trim()}` : ''
      }`,
    });
  };

  const handleOrganizerRegister = (e: FormEvent) => {
    e.preventDefault();
    const next: FieldErrors = {};
    if (!orgName.trim()) {
      next.orgName = 'Enter your organization or club name.';
    }
    if (!orgType) {
      next.orgType = 'Select an organization type.';
    }
    if (!orgEmail.trim()) {
      next.orgEmail = 'Enter an official organization email.';
    } else if (!EMAIL_RE.test(orgEmail.trim())) {
      next.orgEmail = 'Enter a valid email address.';
    }
    if (!contactName.trim()) {
      next.contactName = 'Enter a primary contact name.';
    }
    if (!contactPhone.trim()) {
      next.contactPhone = 'Enter a contact phone number.';
    } else if (contactPhone.replace(/\D/g, '').length < 10) {
      next.contactPhone = 'Enter a valid phone number (at least 10 digits).';
    }
    if (!orgCityId) {
      next.orgCityId = 'Select your primary city.';
    }
    if (!orgPassword) {
      next.orgPassword = 'Create a password.';
    } else if (orgPassword.length < 8) {
      next.orgPassword = 'Use at least 8 characters.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setConfirmation({
      title: 'Application submitted for review',
      statusLabel: 'PENDING VERIFICATION',
      message:
        'Organizer accounts remain pending until verified by a platform administrator. This preview does not store your application or grant publishing access — Supabase auth and server-side verification will be connected later.',
      detailLine: `${orgName.trim()} · ${orgType} · ${getCityName(orgCityId)}`,
      showOrganizerPreviewLink: true,
    });
  };

  const inputClass = (hasError?: boolean) =>
    `mt-1.5 w-full border ${
      hasError ? 'border-[#E08B7A]' : 'border-[#39464C]'
    } bg-[#151F27] px-3.5 py-2.5 text-sm text-[#F1F2EC] placeholder:text-[#A4B2B6]/55 focus:border-[#B8D96A] focus:outline-none transition-colors`;

  const labelClass = 'block text-xs font-medium text-[#F1F2EC]';
  const errorClass = 'mt-1.5 text-xs text-[#E08B7A]';

  const isRegistrationMode = mode === 'signup' || mode === 'organizer';

  return (
    <div className="min-h-screen bg-[#151F27] text-[#F1F2EC] flex flex-col">
      {/* Minimal Header */}
      <header className="border-b border-[#39464C] bg-[#151F27]">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm text-[#A4B2B6] transition-colors hover:text-[#F1F2EC] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D96A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="text-sm font-semibold tracking-[-0.02em] text-[#F1F2EC] cursor-pointer"
          >
            What&apos;s Happening?
          </button>
        </div>
      </header>

      {/* Main Centered Form Surface */}
      <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col justify-center px-5 sm:px-8 py-12 sm:py-16">
        <motion.div
          key={confirmation ? `${mode}-done` : mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {confirmation ? (
            <div className="border border-[#39464C] bg-[#293941] p-6 sm:p-8 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#B8D96A]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{confirmation.statusLabel}</span>
              </div>

              <div>
                <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#F1F2EC]">
                  {confirmation.title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#A4B2B6]">
                  {confirmation.message}
                </p>
                {confirmation.detailLine && (
                  <p className="mt-4 border-t border-[#39464C] pt-4 text-xs text-[#F1F2EC]/85">
                    {confirmation.detailLine}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex h-10 items-center bg-[#B8D96A] px-5 text-xs font-semibold text-[#151F27] hover:bg-[#a9ca5c] transition-colors cursor-pointer"
                >
                  Return to home
                </button>
                {confirmation.showOrganizerPreviewLink && (
                  <button
                    type="button"
                    onClick={onOpenOrganizerDashboard}
                    className="inline-flex h-10 items-center border border-[#39464C] bg-[#151F27] px-4 text-xs font-medium text-[#F1F2EC] hover:border-[#B8D96A] transition-colors cursor-pointer"
                  >
                    Preview Organizer Dashboard
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onChangeMode('login')}
                  className="text-xs text-[#A4B2B6] hover:text-[#F1F2EC] transition-colors cursor-pointer"
                >
                  Back to sign in
                </button>
              </div>
            </div>
          ) : (
            <div className="border border-[#39464C] bg-[#293941] p-6 sm:p-8">
              {/* Top Mode Heading */}
              <div className="border-b border-[#39464C] pb-6">
                <p className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]">
                  {mode === 'login' && 'SIGN IN'}
                  {mode === 'forgot' && 'PASSWORD RECOVERY'}
                  {mode === 'signup' && 'STUDENT ACCOUNT'}
                  {mode === 'organizer' && 'ORGANIZER APPLICATION'}
                </p>

                <h1 className="mt-2 text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[#F1F2EC]">
                  {mode === 'login' && 'Welcome back'}
                  {mode === 'forgot' && 'Reset your password'}
                  {mode === 'signup' && 'Create a student account'}
                  {mode === 'organizer' && 'Register as an Organizer'}
                </h1>

                <p className="mt-2 text-xs leading-relaxed text-[#A4B2B6]">
                  {mode === 'login' && 'Sign in with your email and password to continue.'}
                  {mode === 'forgot' &&
                    'Enter the email linked to your account to preview password recovery.'}
                  {mode === 'signup' &&
                    'Save your city and keep track of student events happening around you.'}
                  {mode === 'organizer' &&
                    'Apply as a verified college club or community. Applications remain pending until admin verification.'}
                </p>
              </div>

              {/* Role Selection Toggle (Student | Organizer only — no Admin option) */}
              {isRegistrationMode && (
                <div className="mt-6">
                  <span className="block text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6] mb-2">
                    ACCOUNT ROLE
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Account role"
                    className="grid grid-cols-2 border border-[#39464C] divide-x divide-[#39464C]"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={mode === 'signup'}
                      onClick={() => onChangeMode('signup')}
                      className={`h-10 text-xs font-medium transition-colors cursor-pointer ${
                        mode === 'signup'
                          ? 'bg-[#B8D96A] text-[#151F27] font-semibold'
                          : 'bg-[#151F27] text-[#A4B2B6] hover:text-[#F1F2EC]'
                      }`}
                    >
                      Student
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={mode === 'organizer'}
                      onClick={() => onChangeMode('organizer')}
                      className={`h-10 text-xs font-medium transition-colors cursor-pointer ${
                        mode === 'organizer'
                          ? 'bg-[#B8D96A] text-[#151F27] font-semibold'
                          : 'bg-[#151F27] text-[#A4B2B6] hover:text-[#F1F2EC]'
                      }`}
                    >
                      Organizer
                    </button>
                  </div>
                </div>
              )}

              {/* LOGIN FORM */}
              {mode === 'login' && (
                <form onSubmit={handleLoginSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="login-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={loginEmail}
                      onChange={(e) => {
                        setLoginEmail(e.target.value);
                        clearError('loginEmail');
                      }}
                      aria-invalid={Boolean(errors.loginEmail)}
                      placeholder="you@college.edu"
                      className={inputClass(Boolean(errors.loginEmail))}
                    />
                    {errors.loginEmail && <p className={errorClass}>{errors.loginEmail}</p>}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="login-password" className={labelClass}>
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => onChangeMode('forgot')}
                        className="text-[11px] text-[#A4B2B6] hover:text-[#B8D96A] transition-colors cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={loginPassword}
                        onChange={(e) => {
                          setLoginPassword(e.target.value);
                          clearError('loginPassword');
                        }}
                        aria-invalid={Boolean(errors.loginPassword)}
                        placeholder="Enter your password"
                        className={`${inputClass(Boolean(errors.loginPassword))} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 mt-[3px] -translate-y-1/2 text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {errors.loginPassword && (
                      <p className={errorClass}>{errors.loginPassword}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center bg-[#B8D96A] px-5 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8D96A]"
                  >
                    Sign in
                  </button>

                  <div className="border-t border-[#39464C] pt-5 space-y-3 text-xs">
                    <p className="text-[#A4B2B6]">
                      New here?{' '}
                      <button
                        type="button"
                        onClick={() => onChangeMode('signup')}
                        className="font-medium text-[#F1F2EC] underline underline-offset-4 decoration-[#39464C] hover:decoration-[#B8D96A] hover:text-[#B8D96A] transition-colors cursor-pointer"
                      >
                        Create an account
                      </button>
                    </p>
                    <p className="text-[#A4B2B6]">
                      Running a college club or community?{' '}
                      <button
                        type="button"
                        onClick={() => onChangeMode('organizer')}
                        className="font-medium text-[#B8D96A] hover:text-[#F1F2EC] transition-colors cursor-pointer"
                      >
                        Register as an Organizer
                      </button>
                    </p>
                  </div>
                </form>
              )}

              {/* FORGOT PASSWORD FORM */}
              {mode === 'forgot' && (
                <form onSubmit={handleForgotSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="reset-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="reset-email"
                      type="email"
                      autoComplete="email"
                      value={resetEmail}
                      onChange={(e) => {
                        setResetEmail(e.target.value);
                        clearError('resetEmail');
                      }}
                      aria-invalid={Boolean(errors.resetEmail)}
                      placeholder="you@college.edu"
                      className={inputClass(Boolean(errors.resetEmail))}
                    />
                    {errors.resetEmail && <p className={errorClass}>{errors.resetEmail}</p>}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center bg-[#B8D96A] px-5 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] cursor-pointer"
                  >
                    Send reset link
                  </button>

                  <div className="border-t border-[#39464C] pt-5 text-xs text-[#A4B2B6]">
                    Remember your password?{' '}
                    <button
                      type="button"
                      onClick={() => onChangeMode('login')}
                      className="font-medium text-[#F1F2EC] underline underline-offset-4 decoration-[#39464C] hover:decoration-[#B8D96A] hover:text-[#B8D96A] transition-colors cursor-pointer"
                    >
                      Back to sign in
                    </button>
                  </div>
                </form>
              )}

              {/* STUDENT SIGN UP FORM */}
              {mode === 'signup' && (
                <form onSubmit={handleStudentSignUp} noValidate className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="student-name" className={labelClass}>
                      Full name <span className="text-[#B8D96A]">*</span>
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      autoComplete="name"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        clearError('studentName');
                      }}
                      aria-invalid={Boolean(errors.studentName)}
                      placeholder="e.g. Aarav Kulkarni"
                      className={inputClass(Boolean(errors.studentName))}
                    />
                    {errors.studentName && <p className={errorClass}>{errors.studentName}</p>}
                  </div>

                  <div>
                    <label htmlFor="student-email" className={labelClass}>
                      Email <span className="text-[#B8D96A]">*</span>
                    </label>
                    <input
                      id="student-email"
                      type="email"
                      autoComplete="email"
                      value={studentEmail}
                      onChange={(e) => {
                        setStudentEmail(e.target.value);
                        clearError('studentEmail');
                      }}
                      aria-invalid={Boolean(errors.studentEmail)}
                      placeholder="you@college.edu"
                      className={inputClass(Boolean(errors.studentEmail))}
                    />
                    {errors.studentEmail && (
                      <p className={errorClass}>{errors.studentEmail}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="student-password" className={labelClass}>
                      Password <span className="text-[#B8D96A]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="student-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={studentPassword}
                        onChange={(e) => {
                          setStudentPassword(e.target.value);
                          clearError('studentPassword');
                        }}
                        aria-invalid={Boolean(errors.studentPassword)}
                        placeholder="At least 8 characters"
                        className={`${inputClass(Boolean(errors.studentPassword))} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 mt-[3px] -translate-y-1/2 text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {errors.studentPassword && (
                      <p className={errorClass}>{errors.studentPassword}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="student-college" className={labelClass}>
                      College name{' '}
                      <span className="font-normal text-[#A4B2B6]">(optional)</span>
                    </label>
                    <input
                      id="student-college"
                      type="text"
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      placeholder="e.g. VNIT Nagpur"
                      className={inputClass()}
                    />
                  </div>

                  <div>
                    <label htmlFor="student-city" className={labelClass}>
                      City <span className="text-[#B8D96A]">*</span>
                    </label>
                    <select
                      id="student-city"
                      value={studentCityId}
                      onChange={(e) => {
                        setStudentCityId(e.target.value);
                        clearError('studentCityId');
                      }}
                      aria-invalid={Boolean(errors.studentCityId)}
                      className={inputClass(Boolean(errors.studentCityId))}
                    >
                      {CITIES.map((city) => (
                        <option key={city.id} value={city.id} className="bg-[#151F27]">
                          {city.name}, {city.state}
                        </option>
                      ))}
                    </select>
                    {errors.studentCityId && (
                      <p className={errorClass}>{errors.studentCityId}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center bg-[#B8D96A] px-5 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] cursor-pointer"
                  >
                    Create student account
                  </button>

                  <div className="border-t border-[#39464C] pt-5 space-y-2.5 text-xs text-[#A4B2B6]">
                    <p>
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => onChangeMode('login')}
                        className="font-medium text-[#F1F2EC] underline underline-offset-4 decoration-[#39464C] hover:decoration-[#B8D96A] hover:text-[#B8D96A] transition-colors cursor-pointer"
                      >
                        Sign in
                      </button>
                    </p>
                  </div>
                </form>
              )}

              {/* ORGANIZER REGISTRATION FORM */}
              {mode === 'organizer' && (
                <form
                  onSubmit={handleOrganizerRegister}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div>
                    <label htmlFor="org-name" className={labelClass}>
                      Organization name <span className="text-[#B8D96A]">*</span>
                    </label>
                    <input
                      id="org-name"
                      type="text"
                      value={orgName}
                      onChange={(e) => {
                        setOrgName(e.target.value);
                        clearError('orgName');
                      }}
                      aria-invalid={Boolean(errors.orgName)}
                      placeholder="e.g. Nagpur Student Developers"
                      className={inputClass(Boolean(errors.orgName))}
                    />
                    {errors.orgName && <p className={errorClass}>{errors.orgName}</p>}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="org-type" className={labelClass}>
                        Organization type <span className="text-[#B8D96A]">*</span>
                      </label>
                      <select
                        id="org-type"
                        value={orgType}
                        onChange={(e) => {
                          setOrgType(e.target.value);
                          clearError('orgType');
                        }}
                        className={inputClass(Boolean(errors.orgType))}
                      >
                        {ORG_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#151F27]">
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.orgType && <p className={errorClass}>{errors.orgType}</p>}
                    </div>

                    <div>
                      <label htmlFor="org-city" className={labelClass}>
                        City <span className="text-[#B8D96A]">*</span>
                      </label>
                      <select
                        id="org-city"
                        value={orgCityId}
                        onChange={(e) => {
                          setOrgCityId(e.target.value);
                          clearError('orgCityId');
                        }}
                        className={inputClass(Boolean(errors.orgCityId))}
                      >
                        {CITIES.map((city) => (
                          <option key={city.id} value={city.id} className="bg-[#151F27]">
                            {city.name}, {city.state}
                          </option>
                        ))}
                      </select>
                      {errors.orgCityId && <p className={errorClass}>{errors.orgCityId}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="org-email" className={labelClass}>
                      Official email <span className="text-[#B8D96A]">*</span>
                    </label>
                    <input
                      id="org-email"
                      type="email"
                      autoComplete="email"
                      value={orgEmail}
                      onChange={(e) => {
                        setOrgEmail(e.target.value);
                        clearError('orgEmail');
                      }}
                      aria-invalid={Boolean(errors.orgEmail)}
                      placeholder="club@college.edu"
                      className={inputClass(Boolean(errors.orgEmail))}
                    />
                    {errors.orgEmail && <p className={errorClass}>{errors.orgEmail}</p>}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="org-contact-name" className={labelClass}>
                        Contact person <span className="text-[#B8D96A]">*</span>
                      </label>
                      <input
                        id="org-contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => {
                          setContactName(e.target.value);
                          clearError('contactName');
                        }}
                        aria-invalid={Boolean(errors.contactName)}
                        placeholder="Club lead name"
                        className={inputClass(Boolean(errors.contactName))}
                      />
                      {errors.contactName && (
                        <p className={errorClass}>{errors.contactName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="org-contact-phone" className={labelClass}>
                        Contact phone <span className="text-[#B8D96A]">*</span>
                      </label>
                      <input
                        id="org-contact-phone"
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => {
                          setContactPhone(e.target.value);
                          clearError('contactPhone');
                        }}
                        aria-invalid={Boolean(errors.contactPhone)}
                        placeholder="+91 98XXX XXXXX"
                        className={`${inputClass(Boolean(errors.contactPhone))} tabular-nums`}
                      />
                      {errors.contactPhone && (
                        <p className={errorClass}>{errors.contactPhone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="org-password" className={labelClass}>
                      Password <span className="text-[#B8D96A]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="org-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={orgPassword}
                        onChange={(e) => {
                          setOrgPassword(e.target.value);
                          clearError('orgPassword');
                        }}
                        aria-invalid={Boolean(errors.orgPassword)}
                        placeholder="At least 8 characters"
                        className={`${inputClass(Boolean(errors.orgPassword))} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 mt-[3px] -translate-y-1/2 text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {errors.orgPassword && (
                      <p className={errorClass}>{errors.orgPassword}</p>
                    )}
                  </div>

                  <p className="border-l-2 border-[#39464C] pl-3 text-[11px] leading-relaxed text-[#A4B2B6]">
                    Organizer applications remain pending until verified by a platform
                    administrator.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center bg-[#B8D96A] px-5 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] cursor-pointer"
                  >
                    Submit organizer application
                  </button>

                  <div className="border-t border-[#39464C] pt-5 text-xs text-[#A4B2B6]">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => onChangeMode('login')}
                      className="font-medium text-[#F1F2EC] underline underline-offset-4 decoration-[#39464C] hover:decoration-[#B8D96A] hover:text-[#B8D96A] transition-colors cursor-pointer"
                    >
                      Sign in
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          <p className="mt-5 text-center text-[11px] text-[#A4B2B6]">
            Demo UI only. Real authentication will be powered by Supabase.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
