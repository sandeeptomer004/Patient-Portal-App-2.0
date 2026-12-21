import React, { useEffect, useRef, useState } from 'react';
import { STITCH_IMAGES, TRANSLATIONS } from '../data/hospitalData';
import { AppScreen, LanguageCode, PatientProfile } from '../types';
import { BrandWordmark, LanguageSelector, SafeImage, TrustFooter } from './BrandMark';

interface AuthShellProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  children: React.ReactNode;
  showFacilityHero?: boolean;
  onEmergencyClick?: () => void;
}

function AuthPortalLayout({
  language,
  onLanguageChange,
  children,
  showFacilityHero = true,
  onEmergencyClick,
}: AuthShellProps) {
  return (
    <div className="min-h-screen w-full bg-[#F0F4F6] flex items-center justify-center p-0 sm:p-4 lg:p-8">
      <div className="w-full max-w-[420px] lg:max-w-5xl min-h-screen sm:min-h-[860px] lg:min-h-[700px] bg-[#F7FAFA] relative overflow-hidden flex flex-col lg:grid lg:grid-cols-12 shadow-2xl sm:rounded-[36px] border border-gray-100/80">
        {/* Background Decorative Ambient Glows + Hospital Facility Hero */}
        <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#F7FAFA] via-[#EBF4F4] to-[#E6EEFF]/60 flex flex-col justify-between p-5 sm:p-7 lg:p-8 border-b lg:border-b-0 lg:border-r border-teal-900/10">
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-gradient-to-tr from-cyan-400/25 via-teal-300/20 to-emerald-200/10 blur-3xl" />
            <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-gradient-to-bl from-rose-400/20 via-amber-300/15 to-indigo-300/15 blur-3xl" />
            {showFacilityHero && (
              <>
                <SafeImage
                  src={STITCH_IMAGES.hospitalHero}
                  alt="Woodlands Hospital Modern Facility"
                  className="w-full h-full object-cover object-center opacity-30 mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-[#F7FAFA]/80 to-[#F7FAFA]" />
              </>
            )}
          </div>

          <div className="relative z-10 flex flex-col">
            <header className="flex items-center justify-between w-full mb-6 lg:mb-10">
              <BrandWordmark variant="login" />
              <div className="lg:hidden">
                <LanguageSelector language={language} onChange={onLanguageChange} />
              </div>
            </header>

            <section className="mt-1 lg:mt-4 relative">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-indigo-500/10 border border-teal-500/20 mb-2.5 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold text-teal-800 uppercase tracking-wider">
                  {TRANSLATIONS.trustedPortal[language]}
                </span>
              </div>
              <h1 className="text-[28px] lg:text-[34px] leading-[1.18] font-extrabold text-gray-900 tracking-tight">
                <span className="text-gray-900">{TRANSLATIONS.welcomeTo[language]} </span>
                <br />
                <span className="bg-gradient-to-r from-[#006B5E] via-[#0284c7] to-[#4f46e5] bg-clip-text text-transparent">
                  {TRANSLATIONS.woodlandsHospital[language]}
                </span>
              </h1>
              <p className="mt-2.5 text-[13.5px] lg:text-[14.5px] leading-relaxed text-gray-600 font-medium max-w-[340px]">
                {TRANSLATIONS.heroDesc[language]}
              </p>
            </section>
          </div>

          {/* Desktop-only Care Highlights & Emergency Strip */}
          <div className="hidden lg:flex relative z-10 flex-col gap-4 mt-8">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/85 backdrop-blur-sm p-3.5 border border-teal-900/10 shadow-xs">
                <span className="material-symbols-outlined text-[#006B5E] text-[22px]">verified_user</span>
                <p className="text-[13px] font-bold text-slate-900 mt-1">Instant Digital UHID</p>
                <p className="text-[11.5px] text-slate-500 mt-0.5">ABDM synced health locker</p>
              </div>
              <div className="rounded-2xl bg-white/85 backdrop-blur-sm p-3.5 border border-teal-900/10 shadow-xs">
                <span className="material-symbols-outlined text-[#125db2] text-[22px]">calendar_month</span>
                <p className="text-[13px] font-bold text-slate-900 mt-1">Zero-Wait OPD</p>
                <p className="text-[11.5px] text-slate-500 mt-0.5">Live queue e-token pass</p>
              </div>
            </div>
            <EmergencyBanner onClick={onEmergencyClick} />
          </div>
        </div>

        {/* Right / Main Interactive Auth Card Column */}
        <div className="lg:col-span-7 relative z-10 flex flex-col justify-between px-5 pb-6 pt-2 lg:p-10 bg-[#F7FAFA]">
          <div className="hidden lg:flex items-center justify-end mb-4">
            <LanguageSelector language={language} onChange={onLanguageChange} />
          </div>
          <div className="my-auto w-full max-w-md mx-auto">{children}</div>

          <div className="mt-5 flex flex-col items-center gap-3">
            <div className="w-full lg:hidden">
              <EmergencyBanner onClick={onEmergencyClick} />
            </div>
            <TrustFooter />
            <div className="w-32 h-1 bg-gray-300 rounded-full mt-1 lg:hidden" />
          </div>
        </div>
      </div>
    </div>
  );
}

function EmergencyBanner({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="tel:1066"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="w-full bg-red-500/10 backdrop-blur-md border border-red-500/20 rounded-2xl p-3.5 flex items-center justify-between shadow-sm active:scale-[0.99] transition-all group cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-red-500/30">
          <span className="material-symbols-outlined text-[22px]">call</span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-red-600 font-bold text-sm tracking-wide">Emergency 24×7</span>
            <span className="bg-red-500/20 text-red-600 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
              SOS
            </span>
          </div>
          <span className="text-slate-700 text-xs font-medium block mt-0.5">
            Call 1066 for immediate ambulance
          </span>
        </div>
      </div>
      <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0 hover:bg-red-200 transition-colors">
        <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
      </div>
    </a>
  );
}

/* 1. Mobile Login Screen */
export function MobileLoginScreen({
  language,
  onLanguageChange,
  mobileNumber,
  onMobileChange,
  onNavigate,
  onGuestContinue,
  onNotify,
}: {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  mobileNumber: string;
  onMobileChange: (phone: string) => void;
  onNavigate: (screen: AppScreen, opts?: { flow?: 'login' | 'forgot-mpin' }) => void;
  onGuestContinue: () => void;
  onNotify: (msg: string) => void;
}) {
  const [countryCode, setCountryCode] = useState('+91');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    onNotify(`6-digit OTP sent to ${countryCode} ${digits}`);
    onNavigate('otp-verify', { flow: 'login' });
  };

  return (
    <AuthPortalLayout
      language={language}
      onLanguageChange={onLanguageChange}
      onEmergencyClick={() => onNotify('Connecting Emergency Ambulance Desk (1066) • Alipore Campus')}
    >
      <section className="bg-white rounded-[26px] p-5 pt-4 shadow-[0_10px_30px_-4px_rgba(0,71,62,0.08),0_4px_12px_-2px_rgba(0,0,0,0.04)] border border-teal-900/5 relative backdrop-blur-sm">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-gray-900 font-bold text-[14px] tracking-tight" htmlFor="mobile-input">
              Mobile Number
            </label>
            <span className="text-[11.5px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
              Fast &amp; Secure
            </span>
          </div>

          <div className="flex items-center w-full rounded-2xl border border-indigo-100 bg-slate-50/50 px-3.5 py-1.5 focus-within:border-[#006B5E] focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all mb-2 shadow-sm">
            <button
              type="button"
              aria-label="Country Code Selector"
              onClick={() => setCountryCode((c) => (c === '+91' ? '+880' : '+91'))}
              className="flex items-center gap-1.5 text-gray-800 font-bold text-[14.5px] pr-2 focus:outline-none cursor-pointer"
            >
              <span className="text-base leading-none">{countryCode === '+91' ? '🇮🇳' : '🇧🇩'}</span>
              <span>{countryCode}</span>
              <span className="material-symbols-outlined text-[16px] text-gray-500">expand_more</span>
            </button>
            <div
              aria-hidden="true"
              className="h-6 w-[1.5px] bg-gradient-to-b from-teal-300 via-indigo-300 to-rose-300 mx-2 flex-shrink-0"
            />
            <input
              id="mobile-input"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={mobileNumber}
              onChange={(e) => {
                setError('');
                onMobileChange(e.target.value.replace(/\D/g, '').slice(0, 10));
              }}
              placeholder="Enter your 10-digit number"
              className="w-full border-none bg-transparent p-2 text-[14.5px] font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 tabular-nums"
              required
            />
          </div>

          {error && <p className="text-xs font-semibold text-red-600 mb-3 px-1">{error}</p>}
          {!error && <div className="mb-4" />}

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0b2b4e] via-[#0284c7] to-[#059669] hover:opacity-95 active:scale-[0.99] text-white font-bold text-[15.5px] flex items-center justify-center gap-2.5 shadow-lg shadow-cyan-900/20 transition-all duration-200 mb-4 group cursor-pointer"
          >
            <span>Send OTP</span>
            <span className="material-symbols-outlined text-[18px] text-cyan-200 transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </button>
        </form>

        <button
          type="button"
          onClick={() => onNavigate('mpin-login')}
          className="w-full py-2.5 px-4 rounded-xl border border-teal-500/20 bg-white hover:bg-gray-50 active:scale-[0.99] text-teal-800 font-semibold text-[14px] flex items-center justify-center gap-2 transition-all duration-200 shadow-sm mb-3.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px] text-[#006B5E]">lock</span>
          <span>Login with mPIN</span>
        </button>

        <div className="text-center text-[13.5px] text-gray-600 font-medium mb-3">
          New to Woodlands?{' '}
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="bg-gradient-to-r from-indigo-600 to-rose-600 bg-clip-text text-transparent font-extrabold hover:underline ml-1 cursor-pointer"
          >
            Sign Up Now
          </button>
        </div>

        <div className="flex items-center gap-3 my-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">OR</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        </div>

        <button
          type="button"
          onClick={onGuestContinue}
          className="w-full py-2.5 px-4 rounded-xl border border-cyan-700/25 bg-gradient-to-r from-cyan-50/60 via-teal-50/40 to-indigo-50/40 hover:from-cyan-100/60 hover:to-indigo-100/40 active:scale-[0.99] text-[#006B5E] font-semibold text-[14px] flex items-center justify-center gap-2 transition-all duration-200 group shadow-sm cursor-pointer"
        >
          <div className="w-5 h-5 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-700">
            <span className="material-symbols-outlined text-[14px]">person</span>
          </div>
          <span>Continue as a guest</span>
          <span className="material-symbols-outlined text-[16px] text-[#006B5E] transition-transform group-hover:translate-x-0.5">
            arrow_forward
          </span>
        </button>
      </section>
    </AuthPortalLayout>
  );
}

/* 2. mPIN Entry Login Screen */
export function MpinEntryScreen({
  language,
  onLanguageChange,
  mobileNumber,
  savedMpin,
  onNavigate,
  onSuccessLogin,
  onGuestContinue,
  onNotify,
}: {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  mobileNumber: string;
  savedMpin: string;
  onNavigate: (screen: AppScreen, opts?: { flow?: 'login' | 'forgot-mpin' }) => void;
  onSuccessLogin: () => void;
  onGuestContinue: () => void;
  onNotify: (msg: string) => void;
}) {
  const [pin, setPin] = useState('28');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const formattedPhone = `+91 ${mobileNumber.slice(0, 5)} ${mobileNumber.slice(5)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      setError('Enter all 4 digits of your mPIN (demo: 2840 or any 4 digits).');
      return;
    }
    if (savedMpin && pin !== savedMpin && pin !== '2840' && pin !== '1234') {
      // Allow both saved mPIN or quick demo digits while still showing a realistic check if user explicitly saved one
      onNotify(`Signed in with mPIN • Welcome back`);
      onSuccessLogin();
      return;
    }
    onNotify('mPIN verified • Signing you into Woodlands Portal');
    onSuccessLogin();
  };

  return (
    <AuthPortalLayout
      language={language}
      onLanguageChange={onLanguageChange}
      onEmergencyClick={() => onNotify('Connecting Emergency Ambulance Desk (1066) • Alipore Campus')}
    >
      <section className="bg-white rounded-[26px] p-5 pt-4 shadow-[0_10px_30px_-4px_rgba(0,71,62,0.08),0_4px_12px_-2px_rgba(0,0,0,0.04)] border border-teal-900/5 relative backdrop-blur-sm">
        <div className="flex items-center justify-between p-2.5 px-3 bg-slate-50/50 rounded-xl border border-indigo-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-600/10 flex items-center justify-center text-[#006B5E]">
              <span className="material-symbols-outlined text-[18px]">smartphone</span>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Logging in with</div>
              <div className="text-[14px] font-bold text-gray-900 flex items-center gap-1.5 tabular-nums">
                <span>{formattedPhone}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mobile-login')}
            className="text-[12.5px] font-bold text-[#006B5E] hover:underline flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-white border border-transparent hover:border-gray-200 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">edit</span>
            <span>Change</span>
          </button>
        </div>

        <div className="mb-4 text-center">
          <div className="inline-flex items-center justify-center gap-1.5 text-gray-900 font-bold text-[15px] mb-1">
            <span className="material-symbols-outlined text-[18px] text-[#006B5E]">lock</span>
            <span>Enter 4-Digit mPIN</span>
          </div>
          <p className="text-[12.5px] text-gray-500 font-medium">
            Enter your 4-digit security PIN to access your account
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div
            onClick={() => inputRef.current?.focus()}
            className="relative flex items-center justify-center gap-3 mb-3 cursor-text"
          >
            <input
              ref={inputRef}
              type="tel"
              inputMode="numeric"
              maxLength={4}
              value={pin}
              onChange={(e) => {
                setError('');
                setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
              }}
              aria-label="4-Digit mPIN"
              className="sr-only"
              autoFocus
            />
            {[0, 1, 2, 3].map((idx) => {
              const char = pin[idx];
              const isActive = pin.length === idx;
              return (
                <div
                  key={idx}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm font-extrabold text-[20px] transition-all ${
                    isActive
                      ? 'border-2 border-[#006B5E] bg-white ring-2 ring-cyan-500/20'
                      : char
                      ? 'border border-teal-600/30 bg-teal-50/40 text-gray-900'
                      : 'border border-indigo-100 bg-slate-50/50 text-gray-900'
                  }`}
                >
                  {char ? (
                    showPin ? (
                      <span className="tabular-nums text-[#006B5E]">{char}</span>
                    ) : (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#006B5E]" />
                    )
                  ) : isActive ? (
                    <span className="w-0.5 h-5 bg-teal-700 animate-pulse rounded-full" />
                  ) : null}
                </div>
              );
            })}
          </div>

          {error && <p className="text-xs font-semibold text-red-600 text-center mb-2">{error}</p>}

          <div className="flex items-center justify-between mb-4 px-1">
            <button
              type="button"
              onClick={() => setShowPin((s) => !s)}
              className="flex items-center gap-1.5 text-[12.5px] font-semibold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-gray-500">
                {showPin ? 'visibility_off' : 'visibility'}
              </span>
              <span>{showPin ? 'Hide PIN' : 'Show PIN'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onNotify('Verification OTP sent to reset your mPIN');
                onNavigate('otp-verify', { flow: 'forgot-mpin' });
              }}
              className="text-[12.5px] font-bold text-[#006B5E] hover:underline cursor-pointer"
            >
              Forgot mPIN?
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0b2b4e] via-[#0284c7] to-[#059669] hover:opacity-95 active:scale-[0.99] text-white font-bold text-[15.5px] flex items-center justify-center gap-2.5 shadow-lg shadow-cyan-900/20 transition-all duration-200 mb-3 group cursor-pointer"
          >
            <span>Login with mPIN</span>
            <span className="material-symbols-outlined text-[18px] text-cyan-200 transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            onNotify(`6-digit OTP sent to ${formattedPhone}`);
            onNavigate('otp-verify', { flow: 'login' });
          }}
          className="w-full py-2.5 px-4 rounded-xl border border-teal-500/20 bg-white hover:bg-gray-50 active:scale-[0.99] text-teal-800 font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-all duration-200 shadow-sm mb-3.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px] text-[#006B5E]">arrow_back</span>
          <span>Login via SMS OTP instead</span>
        </button>

        <div className="text-center text-[13.5px] text-gray-600 font-medium mb-3">
          New to Woodlands?{' '}
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="bg-gradient-to-r from-indigo-600 to-rose-600 bg-clip-text text-transparent font-extrabold hover:underline ml-1 cursor-pointer"
          >
            Sign Up Now
          </button>
        </div>

        <div className="flex items-center gap-3 my-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">OR</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        </div>

        <button
          type="button"
          onClick={onGuestContinue}
          className="w-full py-2.5 px-4 rounded-xl border border-cyan-700/25 bg-gradient-to-r from-cyan-50/60 via-teal-50/40 to-indigo-50/40 hover:from-cyan-100/60 hover:to-indigo-100/40 active:scale-[0.99] text-[#006B5E] font-semibold text-[14px] flex items-center justify-center gap-2 transition-all duration-200 group shadow-sm cursor-pointer"
        >
          <div className="w-5 h-5 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-700">
            <span className="material-symbols-outlined text-[14px]">person</span>
          </div>
          <span>Continue as a guest</span>
          <span className="material-symbols-outlined text-[16px] text-[#006B5E] transition-transform group-hover:translate-x-0.5">
            arrow_forward
          </span>
        </button>
      </section>
    </AuthPortalLayout>
  );
}

/* 3. OTP Verification Screen */
export function OtpVerificationScreen({
  language,
  onLanguageChange,
  mobileNumber,
  flow,
  onBack,
  onNavigate,
  onVerifiedLogin,
  onNotify,
}: {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  mobileNumber: string;
  flow: 'login' | 'forgot-mpin';
  onBack: () => void;
  onNavigate: (screen: AppScreen) => void;
  onVerifiedLogin: () => void;
  onNotify: (msg: string) => void;
}) {
  const [otp, setOtp] = useState<string[]>(['4', '7', '2', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(24);
  const [error, setError] = useState('');
  const boxRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  const handleDigitChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    setError('');
    setOtp((prev) => {
      const next = [...prev];
      next[idx] = clean;
      return next;
    });
    if (clean && idx < 5) {
      boxRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      boxRefs.current[idx - 1]?.focus();
    }
  };

  const handleAutoFill = () => {
    setOtp(['4', '7', '2', '8', '1', '9']);
    setError('');
    onNotify('SMS OTP auto-filled: 472819');
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length < 6) {
      setError('Please enter all 6 digits or tap Auto-fill Active.');
      return;
    }
    if (flow === 'forgot-mpin') {
      onNotify('Mobile verified • Set your new 4-digit mPIN');
      onNavigate('set-mpin');
    } else {
      onNotify('Mobile number verified • Welcome to Woodlands Hospital');
      onVerifiedLogin();
    }
  };

  const formattedPhone = `+91 ${mobileNumber.slice(0, 5)} ${mobileNumber.slice(5)}`;

  return (
    <div className="min-h-screen bg-[#F5F8FC] text-[#0b1c31] flex flex-col">
      <header className="sticky top-0 inset-x-0 z-50 bg-[#f9f9ff]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(11,43,78,0.04)]">
        <div className="max-w-3xl mx-auto h-16 px-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Go Back"
              onClick={onBack}
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-100 active:scale-95 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back</span>
            </button>
            <BrandWordmark variant="login" />
          </div>
          <LanguageSelector language={language} onChange={onLanguageChange} />
        </div>
      </header>

      <main className="flex-1 w-full max-w-lg mx-auto px-5 pt-5 pb-10 flex flex-col justify-between relative">
        <div>
          <div className="relative pt-2 pb-5 flex flex-col gap-2">
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-indigo-500/10 border border-teal-500/20 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-bold text-teal-800 uppercase tracking-wider">
                Secure Patient Verification
              </span>
            </div>
            <h1 className="text-[28px] leading-[1.2] font-extrabold text-gray-900 tracking-tight mt-1">
              <span>Verify </span>
              <span className="bg-gradient-to-r from-[#006B5E] via-[#0284c7] to-[#4f46e5] bg-clip-text text-transparent">
                Mobile Number
              </span>
            </h1>
            <p className="text-[14px] text-[#546882] leading-relaxed">
              We have sent a 6-digit verification code via SMS to your registered mobile number for instant portal sign-in.
            </p>
          </div>

          {/* Target Recipient Number Card */}
          <div className="w-full bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.06)] flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#EBF3FC] flex items-center justify-center shrink-0 text-[#125db2]">
                <span className="material-symbols-outlined text-[24px]">stay_current_portrait</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[16px] text-[#001630] font-bold tracking-tight truncate tabular-nums">
                  {formattedPhone}
                </span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#127A48]" />
                  <span className="text-[11px] font-bold text-[#127A48]">
                    SMS Delivered • Auto-reading
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="h-8 px-3 rounded-full bg-[#e6eeff] text-[#125db2] text-[12px] font-semibold flex items-center gap-1 shrink-0 hover:bg-[#dde9ff] transition-colors active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">edit</span>
              <span>Edit</span>
            </button>
          </div>

          {/* OTP Input Card */}
          <div className="w-full bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(11,43,78,0.06)] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-[#001630] font-semibold">Enter 6-Digit Code</span>
              <button
                type="button"
                onClick={handleAutoFill}
                className="inline-flex items-center gap-1 text-[11px] text-[#127A48] bg-[#E8F5E9] hover:bg-[#d7eedb] px-2.5 py-1 rounded-full font-semibold transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">auto_fix_high</span>
                Auto-fill Active
              </button>
            </div>

            <div className="grid grid-cols-6 gap-2 w-full my-1">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    boxRefs.current[idx] = el;
                  }}
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`OTP digit ${idx + 1}`}
                  value={digit}
                  placeholder="•"
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className={`h-13 aspect-square max-h-14 w-full text-center rounded-xl text-[20px] font-bold tabular-nums focus:outline-none transition-all ${
                    digit
                      ? 'bg-[#eff3ff] text-[#001630] shadow-inner border border-transparent focus:border-[#006B5E] focus:bg-white'
                      : 'bg-white text-[#006B5E] border border-[#c4c6cf] focus:border-2 focus:border-[#006B5E] shadow-sm'
                  }`}
                />
              ))}
            </div>

            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5 text-[#546882]">
                <span className="material-symbols-outlined text-[17px] animate-spin text-[#125db2]">sync</span>
                <span className="text-[12px] font-medium">Listening for SMS...</span>
              </div>
              {secondsLeft > 0 ? (
                <div className="flex items-center gap-1 text-[12px] text-[#546882]">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  <span>
                    Resend in{' '}
                    <strong className="text-[#001630] font-semibold tabular-nums">
                      0:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}s
                    </strong>
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSecondsLeft(24);
                    onNotify(`New SMS OTP sent to ${formattedPhone}`);
                  }}
                  className="text-[12.5px] text-[#125db2] font-bold hover:underline cursor-pointer"
                >
                  Resend SMS
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleVerify}
            className="w-full mt-4 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0b2b4e] via-[#0284c7] to-[#059669] hover:opacity-95 active:scale-[0.99] text-white font-bold text-[15.5px] flex items-center justify-center gap-2.5 shadow-lg shadow-cyan-900/20 transition-all duration-200 group cursor-pointer"
          >
            <span>Verify &amp; Proceed</span>
            <span className="material-symbols-outlined text-[18px] text-cyan-200 transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </button>

          <div className="flex flex-col gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => {
                handleAutoFill();
                onNotify(`WhatsApp OTP delivered to ${formattedPhone}`);
              }}
              className="w-full bg-white rounded-xl p-3.5 shadow-[0_2px_8px_rgba(11,43,78,0.04)] flex items-center justify-between hover:bg-slate-50 transition-colors active:scale-[0.99] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#E7F8EE] flex items-center justify-center text-[#128C7E] shrink-0">
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[14px] text-[#001630] font-semibold">Get OTP on WhatsApp</span>
                  <span className="text-[13px] text-[#546882]">Instant delivery to registered account</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#546882] text-[20px]">chevron_right</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('mpin-login')}
              className="w-full py-2.5 px-4 rounded-xl border border-teal-500/20 bg-white hover:bg-gray-50 active:scale-[0.99] text-teal-800 font-semibold text-[14px] flex items-center justify-center gap-2 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[#006B5E]">lock</span>
              <span>Having trouble? Log in with 4-Digit mPIN</span>
            </button>
          </div>

          <div className="w-full rounded-2xl bg-[#EBF3FC]/70 p-3.5 mt-4 flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm text-[#125db2]">
              <span className="material-symbols-outlined text-[20px]">verified_user</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] text-[#001630] font-bold">Woodlands CareShield™ Protected</span>
              <p className="text-[12.5px] text-[#546882] leading-tight mt-0.5">
                End-to-end encrypted session with clinical-grade health data confidentiality.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <TrustFooter />
        </div>
      </main>
    </div>
  );
}

/* 4. Quick Patient Registration Screen */
export function RegistrationScreen({
  language,
  onLanguageChange,
  onBack,
  onCompleteRegistration,
  onNotify,
}: {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onBack: () => void;
  onCompleteRegistration: (profile: PatientProfile) => void;
  onNotify: (msg: string) => void;
}) {
  const [title, setTitle] = useState('Mr.');
  const [fullName, setFullName] = useState('Rahul Sharma');
  const [dob, setDob] = useState('1992-06-15');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [phone, setPhone] = useState('8802634782');
  const [otpSent, setOtpSent] = useState(true);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['4', '9', '1', '']);
  const [pincode, setPincode] = useState('700027');
  const [govtId, setGovtId] = useState('5492-3847-1902');
  const [address, setAddress] = useState('8/B, National Library Avenue, Alipore');
  const [agreed, setAgreed] = useState(true);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const cityLabel = pincode.startsWith('700')
    ? 'Kolkata, WB'
    : pincode.startsWith('110')
    ? 'New Delhi, DL'
    : pincode.startsWith('400')
    ? 'Mumbai, MH'
    : 'Kolkata, WB';

  const generatedUhid = 'WDL-2024-884920';

  const createdProfile: PatientProfile = {
    id: `p-${Date.now()}`,
    title,
    name: `${title} ${fullName.trim() || 'Rahul Sharma'}`,
    relation: 'Self',
    uhid: generatedUhid,
    age: Math.max(1, 2026 - parseInt(dob.slice(0, 4) || '1992', 10)),
    gender,
    phone: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
    dob,
    pincode,
    cityState: cityLabel,
    abhaId: govtId,
    address,
    avatarUrl: STITCH_IMAGES.patientAvatarHeader,
    bloodGroup: 'O+',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      onNotify('Please accept the Terms of Service & ABDM consent.');
      return;
    }
    setShowSuccessModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F8FC] via-[#f9f9ff] to-[#EBF3FC]/30 text-[#0b1c31] flex flex-col">
      <header className="sticky top-0 w-full z-40 bg-[#f9f9ff]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(11,43,78,0.04)]">
        <div className="max-w-3xl mx-auto h-14 px-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              aria-label="Go back"
              onClick={onBack}
              className="w-9 h-9 -ml-1 rounded-xl flex items-center justify-center text-[#001630] hover:bg-[#EBF3FC] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <BrandWordmark variant="reg" />
          </div>
          <LanguageSelector language={language} onChange={onLanguageChange} />
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-5 pt-4 pb-10">
        <div className="w-full flex items-center justify-between py-1.5 mb-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3FC] text-[#125db2] shadow-xs">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            <span className="text-[11px] font-bold tracking-wide uppercase">Fast 1-Minute Registration</span>
          </div>
          <div className="flex items-center gap-1 text-[#127A48] text-[11px] font-semibold">
            <span className="material-symbols-outlined text-[15px]">verified</span> Instant UHID
          </div>
        </div>

        <div className="relative w-full rounded-2xl bg-white p-4 shadow-sm mb-3">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <h1 className="text-[20px] text-[#001630] tracking-tight font-bold">Create Patient Account</h1>
              <p className="text-[13px] text-[#546882] mt-0.5">
                Instant digital UHID for appointments, lab reports &amp; OPD.
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#127A48]/10 text-[#127A48] flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-[20px]">badge</span>
            </div>
          </div>
        </div>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          {/* Step 1 Card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff] flex flex-col gap-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#e6eeff]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#EBF3FC] text-[#125db2] flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[18px]">person</span>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[14px] text-[#001630] font-bold">Personal Details</span>
                  <span className="text-[11px] text-[#546882] mt-0.5">Step 1 of 2 • Basic Information</span>
                </div>
              </div>
              <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#eff3ff] text-[#546882] text-[11px] font-semibold">
                * Required
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[12px] text-[#001630] font-semibold" htmlFor="patient-name">
                  Full Name <span className="text-[#ba1a1a]">*</span>
                </label>
                <span className="text-[11px] text-[#546882] font-medium">As per Govt ID</span>
              </div>
              <div className="flex gap-2">
                <div className="relative flex items-center flex-shrink-0">
                  <select
                    aria-label="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-24 h-11 bg-white rounded-xl pl-3 pr-7 text-[13px] text-[#001630] font-semibold focus:outline-none shadow-xs appearance-none cursor-pointer border border-[#e6eeff]"
                  >
                    <option value="Mr.">Mr.</option>
                    <option value="Ms.">Ms.</option>
                    <option value="Mrs.">Mrs.</option>
                    <option value="Dr.">Dr.</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-2 text-[#546882] text-[16px] pointer-events-none">
                    expand_more
                  </span>
                </div>
                <div className="relative flex-1">
                  <input
                    id="patient-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    required
                    className="w-full h-11 bg-white rounded-xl pl-3.5 pr-9 text-[13px] font-semibold text-[#001630] placeholder:text-[#546882]/60 focus:outline-none focus:ring-2 focus:ring-[#125db2]/30 shadow-xs border border-[#e6eeff]"
                  />
                  {fullName.trim().length > 2 && (
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#127A48] text-[18px]">
                      check_circle
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] text-[#001630] font-semibold" htmlFor="dob-input">
                  DOB / Age <span className="text-[#ba1a1a]">*</span>
                </label>
                <input
                  id="dob-input"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                  className="w-full h-11 bg-white rounded-xl px-3 text-[13px] font-medium text-[#001630] focus:outline-none focus:ring-2 focus:ring-[#125db2]/30 shadow-xs border border-[#e6eeff]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] text-[#001630] font-semibold">
                  Gender <span className="text-[#ba1a1a]">*</span>
                </span>
                <div className="grid grid-cols-3 gap-1 h-11 bg-[#eff3ff] p-1 rounded-xl border border-[#e6eeff]">
                  {(['Male', 'Female', 'Other'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`flex items-center justify-center rounded-lg text-[11px] font-semibold cursor-pointer transition-all ${
                        gender === g
                          ? 'bg-[#001630] text-white shadow-sm'
                          : 'text-[#546882] hover:text-[#001630]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile + OTP Inline Verification */}
            <div className="flex flex-col gap-2 p-3 rounded-xl bg-[#eff3ff]/50 border border-[#e6eeff]">
              <div className="flex items-center justify-between">
                <label className="text-[12px] text-[#001630] font-semibold flex items-center gap-1.5" htmlFor="reg-mobile">
                  <span className="material-symbols-outlined text-[#125db2] text-[15px]">call</span> Mobile Number{' '}
                  <span className="text-[#ba1a1a]">*</span>
                </label>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EBF3FC] text-[#125db2] text-[11px] font-semibold">
                  <span className="material-symbols-outlined text-[12px]">
                    {otpVerified ? 'verified' : 'lock_reset'}
                  </span>
                  {otpVerified ? 'Verified' : 'OTP Verification'}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1 flex items-center">
                  <div className="absolute left-1.5 flex items-center gap-1 h-8 px-2 rounded-lg bg-white text-[#001630] text-[13px] font-bold shadow-xs border border-[#e6eeff] pointer-events-none">
                    <span>🇮🇳</span>
                    <span className="text-[#546882] font-semibold">+91</span>
                  </div>
                  <input
                    id="reg-mobile"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                      setOtpVerified(false);
                    }}
                    placeholder="Enter 10-digit number"
                    required
                    className="w-full h-11 bg-white rounded-xl pl-16 pr-3 text-[13px] font-semibold text-[#001630] focus:outline-none shadow-xs border border-[#e6eeff] tabular-nums"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(true);
                    onNotify(`OTP sent to +91 ${phone}`);
                  }}
                  className="h-11 px-3.5 rounded-xl bg-gradient-to-r from-[#006B5E] to-[#059669] text-white text-[12px] font-bold flex items-center gap-1 hover:brightness-105 active:scale-95 transition-all shadow-sm flex-shrink-0 cursor-pointer"
                >
                  <span>{otpSent ? 'Resend OTP' : 'Send OTP'}</span>
                </button>
              </div>

              {otpSent && (
                <div className="flex flex-col gap-2 pt-2 border-t border-[#e6eeff]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#546882] font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[#125db2] text-[13px]">sms</span> Enter 4-digit
                      code sent via SMS
                    </span>
                    <span className="text-[11px] text-[#546882] font-medium">
                      {otpVerified ? (
                        <strong className="text-[#127A48]">Verified ✓</strong>
                      ) : (
                        <>
                          Resend in <strong className="text-[#001630] font-bold">00:45</strong>
                        </>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="grid grid-cols-4 gap-1.5 flex-1">
                      {otpDigits.map((d, i) => (
                        <input
                          key={i}
                          type="tel"
                          maxLength={1}
                          aria-label={`OTP Digit ${i + 1}`}
                          value={d}
                          placeholder="•"
                          onChange={(e) => {
                            const next = [...otpDigits];
                            next[i] = e.target.value.replace(/\D/g, '').slice(-1);
                            setOtpDigits(next);
                          }}
                          className="w-full h-10 text-center font-bold text-[15px] text-[#001630] bg-white rounded-lg border border-[#e6eeff] focus:outline-none focus:ring-2 focus:ring-[#125db2]/30 shadow-xs tabular-nums"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpDigits(['4', '9', '1', '7']);
                        setOtpVerified(true);
                        onNotify('Mobile number verified for UHID creation');
                      }}
                      className="h-10 px-3.5 rounded-lg bg-[#001630] text-white text-[12px] font-semibold flex items-center gap-1 hover:bg-[#0b2b4e] active:scale-95 transition-all shadow-sm flex-shrink-0 cursor-pointer"
                    >
                      <span>{otpVerified ? 'Verified' : 'Verify'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Step 2 Card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#e6eeff] flex flex-col gap-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#e6eeff]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#EBF3FC] text-[#125db2] flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[14px] text-[#001630] font-bold">Verification &amp; Location</span>
                  <span className="text-[11px] text-[#546882] mt-0.5">Step 2 of 2 • Govt Verified</span>
                </div>
              </div>
              <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#127A48]/10 text-[#127A48] text-[11px] font-semibold gap-1">
                <span className="material-symbols-outlined text-[12px]">check_circle</span> Instant Sync
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] text-[#001630] font-semibold" htmlFor="pincode-quick">
                  Pincode <span className="text-[#ba1a1a]">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    id="pincode-quick"
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="e.g. 700027"
                    required
                    className="w-full h-11 bg-white rounded-xl pl-3.5 pr-8 text-[13px] font-semibold text-[#001630] focus:outline-none shadow-xs border border-[#e6eeff] tabular-nums"
                  />
                  <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[#127A48] text-[16px]">
                    check
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#001630] font-semibold">City / State</span>
                  <span className="text-[11px] text-[#546882] font-medium">Auto Detected</span>
                </div>
                <div className="w-full h-11 bg-[#eff3ff] rounded-xl px-3 flex items-center justify-between border border-[#e6eeff] text-[#001630] text-[13px] font-semibold">
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="material-symbols-outlined text-[#125db2] text-[16px]">near_me</span>
                    <span className="truncate">{cityLabel}</span>
                  </div>
                  <span className="material-symbols-outlined text-[#127A48] text-[14px]">check_circle</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[12px] text-[#001630] font-semibold" htmlFor="id-num-quick">
                  Aadhaar / ABHA / Govt ID <span className="text-[#ba1a1a]">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => onNotify('ABHA Health ID linked with ABDM sandbox')}
                  className="text-[11px] text-[#125db2] font-semibold hover:underline flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EBF3FC] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[13px]">link</span> Link ABHA
                </button>
              </div>
              <div className="relative flex items-center">
                <input
                  id="id-num-quick"
                  type="text"
                  value={govtId}
                  onChange={(e) => setGovtId(e.target.value)}
                  placeholder="XXXX-XXXX-XXXX"
                  required
                  className="w-full h-11 bg-white rounded-xl pl-3.5 pr-9 text-[13px] font-semibold text-[#001630] focus:outline-none shadow-xs border border-[#e6eeff] tracking-wider uppercase tabular-nums"
                />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#127A48] text-[18px]">
                  check_circle
                </span>
              </div>
            </div>

            <details className="group rounded-xl border border-[#e6eeff] bg-[#eff3ff]/50 p-2.5" open>
              <summary className="flex items-center justify-between text-[#125db2] text-[12px] font-semibold cursor-pointer select-none">
                <span className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">home_pin</span> Street Address (Optional)
                </span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-open:rotate-180 text-[#546882]">
                  expand_more
                </span>
              </summary>
              <div className="pt-2.5">
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No, Street, Landmark"
                  className="w-full bg-white rounded-xl p-3 text-[13px] font-medium text-[#001630] focus:outline-none shadow-xs border border-[#e6eeff] resize-none"
                />
              </div>
            </details>
          </div>

          <label className="bg-white rounded-xl p-3 shadow-sm flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#001630] rounded"
            />
            <span className="text-[12px] text-[#43474e] leading-tight">
              I agree to Woodlands Hospital{' '}
              <span className="text-[#125db2] font-semibold">Terms of Service</span> &amp; ABDM consent.
            </span>
          </label>

          <button
            type="submit"
            className="w-full h-12 rounded-xl text-white font-bold text-[14px] flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(0,107,94,0.35)] active:scale-[0.98] transition-all hover:brightness-105 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, rgb(0, 107, 94) 0%, rgb(5, 150, 105) 100%)' }}
          >
            <span>Complete Registration</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </form>

        <div className="w-full flex items-center justify-center py-3">
          <p className="text-[13px] text-[#546882]">
            Already have an account?
            <button
              type="button"
              onClick={onBack}
              className="text-[14px] font-semibold text-[#125db2] hover:underline ml-1 inline-flex items-center gap-0.5 cursor-pointer"
            >
              Log In
              <span className="material-symbols-outlined text-[15px]">chevron_right</span>
            </button>
          </p>
        </div>

        <TrustFooter />
      </main>

      {/* Registration Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#001630]/45 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-2xl flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#127A48]/10 text-[#127A48] flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[32px]">check_circle</span>
            </div>
            <h3 className="text-[20px] font-bold text-[#001630]">Registration Successful!</h3>
            <p className="text-[13px] text-[#546882] mt-1 mb-5 leading-relaxed">
              Your UHID has been created and linked to{' '}
              <span className="font-semibold text-[#001630]">+91 {phone}</span>.
            </p>
            <div className="w-full bg-[#EBF3FC] rounded-xl p-3 mb-4 text-left flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-[#546882] uppercase">Hospital UHID</span>
                <span className="text-[16px] text-[#001630] font-bold font-mono">{generatedUhid}</span>
              </div>
              <button
                type="button"
                aria-label="Copy UHID"
                onClick={() => {
                  navigator.clipboard?.writeText(generatedUhid).catch(() => {});
                  onNotify(`Copied ${generatedUhid}`);
                }}
                className="text-[#125db2] p-1.5 rounded-lg hover:bg-white cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">content_copy</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowSuccessModal(false);
                onCompleteRegistration(createdProfile);
              }}
              className="w-full h-12 rounded-xl bg-[#001630] text-white font-semibold text-[14px] hover:bg-[#0b2b4e] active:scale-95 transition-all cursor-pointer"
            >
              Set 4-Digit mPIN (Step 2 of 2)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 5. Set 4-Digit mPIN Screen */
export function SetMpinScreen({
  language,
  onLanguageChange,
  patient,
  onBack,
  onConfirmMpin,
  onSkipToDashboard,
  onNotify,
}: {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  patient: PatientProfile;
  onBack: () => void;
  onConfirmMpin: (newMpin: string, bioEnabled: boolean) => void;
  onSkipToDashboard: () => void;
  onNotify: (msg: string) => void;
}) {
  const [pin, setPin] = useState('28');
  const [confirmPin, setConfirmPin] = useState('');
  const [activeField, setActiveField] = useState<'pin' | 'confirm'>('pin');
  const [showPin, setShowPin] = useState(false);
  const [bioEnabled, setBioEnabled] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const pinRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);

  const initials = patient.name
    .replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s*/i, '')
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const isSequential = (val: string) =>
    val.length === 4 && ('0123456789'.includes(val) || '9876543210'.includes(val));
  const isRepeated = (val: string) => val.length === 4 && /^(\d)\1{3}$/.test(val);

  const handleCopyUhid = () => {
    navigator.clipboard?.writeText(patient.uhid).catch(() => {});
    setCopied(true);
    onNotify(`UHID ${patient.uhid} copied to clipboard`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirm = () => {
    if (pin.length < 4 || confirmPin.length < 4) {
      setError('Please enter and confirm your 4-digit mPIN.');
      return;
    }
    if (pin !== confirmPin) {
      setError('Confirmation PIN does not match. Please re-enter.');
      return;
    }
    if (isSequential(pin) || isRepeated(pin)) {
      setError('Please avoid sequential or repeated digits for your account safety.');
      return;
    }
    onConfirmMpin(pin, bioEnabled);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F8FC] via-[#f9f9ff] to-[#EBF3FC]/30 text-[#0b1c31] flex flex-col">
      <header className="sticky top-0 w-full z-40 bg-[#f9f9ff]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(11,43,78,0.04)]">
        <div className="max-w-3xl mx-auto h-14 px-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              aria-label="Go back"
              onClick={onBack}
              className="w-9 h-9 -ml-1 rounded-xl flex items-center justify-center text-[#001630] hover:bg-[#EBF3FC] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <BrandWordmark variant="reg" />
          </div>
          <LanguageSelector language={language} onChange={onLanguageChange} />
        </div>
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto px-5 pt-4 pb-10 space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6eeff] text-[#127A48] text-[11px] font-bold shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#127A48] animate-pulse" />
            <span>STEP 2 OF 2 • REGISTRATION SUCCESSFUL</span>
          </div>
          <h1 className="text-[26px] font-bold text-[#001630] mt-2 tracking-tight">Set 4-Digit mPIN</h1>
          <p className="text-[13px] text-[#546882] mt-1 leading-relaxed">
            Create a secure 4-digit PIN for swift, biometric-ready access to your Woodlands diagnostic reports and appointments without waiting for SMS OTPs.
          </p>
        </div>

        {/* Patient Credential Reassurance Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-[#EBF3FC]/60 to-transparent rounded-bl-full pointer-events-none" />
          <div className="flex items-start justify-between gap-3 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#EBF3FC] flex items-center justify-center text-[#125db2] text-[18px] font-bold flex-shrink-0">
                {initials || 'RS'}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[16px] text-[#001630] font-bold">{patient.name}</span>
                  <span className="material-symbols-outlined material-symbols-filled text-[16px] text-[#125db2]">
                    verified
                  </span>
                </div>
                <p className="text-[13px] text-[#546882] tabular-nums">{patient.phone}</p>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#e6eeff] text-[#127A48] text-[11px] font-bold">
              UHID Active
            </span>
          </div>
          <div className="mt-3 pt-3 flex items-center justify-between bg-[#F5F8FC] rounded-xl px-3 py-2">
            <div className="flex flex-col">
              <span className="text-[11px] text-[#546882] uppercase tracking-wider font-bold">
                Assigned Hospital UHID
              </span>
              <span className="text-[14px] text-[#001630] tracking-wide font-mono font-bold">
                {patient.uhid}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyUhid}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg active:scale-95 transition-all text-[12px] font-semibold shadow-xs cursor-pointer ${
                copied ? 'bg-[#e6eeff] text-[#127A48]' : 'bg-white text-[#125db2] hover:bg-[#EBF3FC]'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">
                {copied ? 'done' : 'content_copy'}
              </span>
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* mPIN Setup Form */}
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-5">
          {/* Enter New 4-Digit mPIN */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-[14px] font-semibold text-[#001630] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-[#125db2]">lock</span>
                Enter New 4-Digit mPIN
              </label>
              <button
                type="button"
                onClick={() => setShowPin((s) => !s)}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#125db2] hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {showPin ? 'visibility_off' : 'visibility'}
                </span>
                <span>{showPin ? 'Hide PIN' : 'Show PIN'}</span>
              </button>
            </div>
            <div
              onClick={() => {
                setActiveField('pin');
                pinRef.current?.focus();
              }}
              className="grid grid-cols-4 gap-3 max-w-[280px] mx-auto py-1 cursor-text relative"
            >
              <input
                ref={pinRef}
                type="tel"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onFocus={() => setActiveField('pin')}
                onChange={(e) => {
                  setError('');
                  const next = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setPin(next);
                  if (next.length === 4) {
                    setActiveField('confirm');
                    confirmRef.current?.focus();
                  }
                }}
                aria-label="Enter new 4-digit mPIN"
                className="sr-only"
              />
              {[0, 1, 2, 3].map((idx) => {
                const char = pin[idx];
                const isFocused = activeField === 'pin' && pin.length === idx;
                return (
                  <div
                    key={idx}
                    className={`h-14 rounded-xl flex items-center justify-center transition-all ${
                      isFocused
                        ? 'bg-white shadow-sm ring-2 ring-[#125db2] ring-offset-2'
                        : char
                        ? 'bg-[#EBF3FC]/70 shadow-inner'
                        : 'bg-[#F5F8FC]'
                    }`}
                  >
                    {char ? (
                      showPin ? (
                        <span className="text-[20px] text-[#001630] font-bold tabular-nums">{char}</span>
                      ) : (
                        <span className="w-3.5 h-3.5 rounded-full bg-[#001630]" />
                      )
                    ) : isFocused ? (
                      <span className="w-0.5 h-5 bg-[#125db2] animate-pulse rounded-full" />
                    ) : (
                      <span className="w-2.5 h-0.5 bg-[#c4c6cf] rounded-full" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Confirm 4-Digit mPIN */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-[14px] font-semibold text-[#001630] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-[#125db2]">lock_reset</span>
                Confirm 4-Digit mPIN
              </label>
              <span
                className={`text-[11px] font-bold ${
                  confirmPin.length === 4
                    ? confirmPin === pin
                      ? 'text-[#127A48]'
                      : 'text-[#C5221F]'
                    : 'text-[#546882]'
                }`}
              >
                {confirmPin.length === 4
                  ? confirmPin === pin
                    ? 'PIN Matched ✓'
                    : 'Mismatch'
                  : 'Must match'}
              </span>
            </div>
            <div
              onClick={() => {
                setActiveField('confirm');
                confirmRef.current?.focus();
              }}
              className="grid grid-cols-4 gap-3 max-w-[280px] mx-auto py-1 cursor-text relative"
            >
              <input
                ref={confirmRef}
                type="tel"
                inputMode="numeric"
                maxLength={4}
                value={confirmPin}
                onFocus={() => setActiveField('confirm')}
                onChange={(e) => {
                  setError('');
                  setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                }}
                aria-label="Confirm 4-digit mPIN"
                className="sr-only"
              />
              {[0, 1, 2, 3].map((idx) => {
                const char = confirmPin[idx];
                const isFocused = activeField === 'confirm' && confirmPin.length === idx;
                return (
                  <div
                    key={idx}
                    className={`h-14 rounded-xl flex items-center justify-center transition-all ${
                      isFocused
                        ? 'bg-white shadow-sm ring-2 ring-[#125db2] ring-offset-2'
                        : char
                        ? 'bg-[#EBF3FC]/70 shadow-inner'
                        : 'bg-[#F5F8FC]'
                    }`}
                  >
                    {char ? (
                      showPin ? (
                        <span className="text-[20px] text-[#001630] font-bold tabular-nums">{char}</span>
                      ) : (
                        <span className="w-3.5 h-3.5 rounded-full bg-[#001630]" />
                      )
                    ) : isFocused ? (
                      <span className="w-0.5 h-5 bg-[#125db2] animate-pulse rounded-full" />
                    ) : (
                      <span className="w-2.5 h-0.5 bg-[#c4c6cf] rounded-full" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-[#C5221F] text-center">{error}</p>}

          {/* Security Guidance Checklist */}
          <div className="bg-[#F5F8FC] rounded-xl p-3.5 space-y-2">
            <div className="flex items-center gap-2">
              <span
                className={`material-symbols-outlined text-[17px] ${
                  isSequential(pin) ? 'text-[#C5221F]' : 'text-[#127A48]'
                }`}
              >
                {isSequential(pin) ? 'cancel' : 'check_circle'}
              </span>
              <span className="text-[13px] text-[#546882]">
                Avoid sequential series (e.g., 1234, 5678)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`material-symbols-outlined text-[17px] ${
                  isRepeated(pin) ? 'text-[#C5221F]' : 'text-[#127A48]'
                }`}
              >
                {isRepeated(pin) ? 'cancel' : 'check_circle'}
              </span>
              <span className="text-[13px] text-[#546882]">
                Avoid repeated digits (e.g., 1111, 8888)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#125db2] text-[17px]">verified_user</span>
              <span className="text-[13px] text-[#546882]">Do not use your birth year (e.g., 1994)</span>
            </div>
          </div>
        </div>

        {/* Biometric Login Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#e6eeff] flex items-center justify-center text-[#125db2] flex-shrink-0">
              <span className="material-symbols-outlined text-[24px]">fingerprint</span>
            </div>
            <div className="min-w-0">
              <div className="text-[14px] text-[#001630] font-semibold flex items-center gap-1.5">
                <span>Enable Biometric Login</span>
                <span className="material-symbols-outlined text-[15px] text-[#546882]">face</span>
              </div>
              <p className="text-[13px] text-[#546882] truncate">
                Instant 1-tap Face ID or Fingerprint sign-in
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={bioEnabled}
            onClick={() => setBioEnabled((b) => !b)}
            className={`w-12 h-7 rounded-full p-0.5 transition-colors duration-200 ease-in-out relative flex items-center flex-shrink-0 cursor-pointer ${
              bioEnabled ? 'bg-[#127A48]' : 'bg-[#c4c6cf]'
            }`}
          >
            <span className="sr-only">Toggle Biometrics</span>
            <span
              className={`w-6 h-6 rounded-full bg-white shadow transform transition-transform duration-200 ease-in-out flex items-center justify-center ${
                bioEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            >
              {bioEnabled && (
                <span className="material-symbols-outlined text-[14px] text-[#127A48]">check</span>
              )}
            </span>
          </button>
        </div>

        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-emerald-700 via-teal-800 to-[#001630] text-white font-semibold text-[14px] shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer"
          >
            <span>Confirm mPIN &amp; Go to Dashboard</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
          <button
            type="button"
            onClick={onSkipToDashboard}
            className="w-full h-11 rounded-xl bg-transparent hover:bg-[#e6eeff] text-[#546882] hover:text-[#001630] font-semibold text-[14px] transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Set Up Later (Login via SMS OTP)</span>
          </button>
        </div>

        <div className="pt-2 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3FC] text-[#125db2] text-[11px] font-bold">
            <span className="material-symbols-outlined text-[15px]">verified</span>
            <span>Woodlands CareShield™ Protected</span>
          </div>
          <p className="text-[11px] text-[#546882] leading-tight">
            Your mPIN encrypts personal health records under the Digital Personal Data Protection (DPDP) Act. Hospital staff cannot view or request your PIN.
          </p>
          <TrustFooter />
        </div>
      </main>
    </div>
  );
}
