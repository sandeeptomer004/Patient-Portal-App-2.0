import React, { useState } from 'react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/hospitalData';

export function LotusLogoIcon({
  variant = 'login',
  className = 'w-8 h-9',
}: {
  variant?: 'login' | 'dashboard' | 'small';
  className?: string;
}) {
  if (variant === 'dashboard') {
    return (
      <svg className={className} fill="none" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M32 6C32 6 20 18 20 30C20 37.18 25.82 43 33 43C40.18 43 46 37.18 46 30C46 18 32 6 32 6Z"
          fill="url(#dash_petal1)"
        />
        <path
          d="M26 22C26 22 14 31 14 41C14 47.075 18.925 52 25 52C31.075 52 36 47.075 36 41C36 31 26 22 26 22Z"
          fill="url(#dash_petal2)"
          opacity="0.9"
        />
        <path
          d="M38 22C38 22 48 31 48 41C48 47.075 43.075 52 37 52C30.925 52 26 47.075 26 41C26 31 38 22 38 22Z"
          fill="url(#dash_petal3)"
          opacity="0.85"
        />
        <path
          d="M32 30C32 30 24 38 24 45C24 49.42 27.58 53 32 53C36.42 53 40 49.42 40 45C40 38 32 30 32 30Z"
          fill="url(#dash_petal4)"
        />
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="dash_petal1" x1="20" x2="46" y1="6" y2="43">
            <stop stopColor="#E53935" />
            <stop offset="1" stopColor="#D32F2F" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="dash_petal2" x1="14" x2="36" y1="22" y2="52">
            <stop stopColor="#FB8C00" />
            <stop offset="1" stopColor="#E53935" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="dash_petal3" x1="26" x2="48" y1="22" y2="52">
            <stop stopColor="#FDD835" />
            <stop offset="1" stopColor="#FB8C00" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="dash_petal4" x1="24" x2="40" y1="30" y2="53">
            <stop stopColor="#FF6F00" />
            <stop offset="1" stopColor="#B71C1C" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg className={className} fill="none" viewBox="0 0 36 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 36C18 36 4 29 4 16C4 7 12 4 18 18" fill="#C41646" />
      <path d="M18 36C18 36 10 21 18 4C26 21 18 36 18 36Z" fill="#F4511E" />
      <path d="M18 36C18 36 32 29 32 16C32 7 24 4 18 18" fill="#FB8C00" />
      <path d="M18 36C18 36 14 26 18 12C22 26 18 36 18 36Z" fill="#FFB300" opacity="0.6" />
    </svg>
  );
}

export function BrandWordmark({
  variant = 'login',
}: {
  variant?: 'login' | 'dashboard' | 'reg';
}) {
  if (variant === 'dashboard') {
    return (
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-9 h-9 shrink-0 flex items-center justify-center">
          <LotusLogoIcon variant="dashboard" className="w-8 h-8" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-bold tracking-tight text-[14px] leading-none text-[#7A1528] uppercase whitespace-nowrap">
            WOODLANDS
          </span>
          <span className="text-[12.5px] font-bold tracking-[0.06em] text-[#00838F] uppercase leading-tight mt-0.5 whitespace-nowrap">
            HOSPITAL
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'reg') {
    return (
      <div className="flex items-center gap-2 min-w-0">
        <LotusLogoIcon variant="login" className="w-7 h-7 flex-shrink-0" />
        <div className="flex flex-col leading-none">
          <span className="text-[12.5px] font-bold tracking-wider text-[#991b1b] uppercase whitespace-nowrap">
            WOODLANDS
          </span>
          <span className="text-[12.5px] font-semibold text-emerald-800 tracking-normal uppercase whitespace-nowrap">
            HOSPITAL
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-9 relative flex-shrink-0">
        <LotusLogoIcon variant="login" className="w-full h-full drop-shadow-sm" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-extrabold text-[14.5px] tracking-wide text-[#BD1B40] leading-none whitespace-nowrap">
          WOODLANDS
        </span>
        <span className="font-bold text-[12.5px] tracking-[0.06em] text-[#BD1B40] mt-0.5 whitespace-nowrap">
          HOSPITAL
        </span>
      </div>
    </div>
  );
}

export function LanguageSelector({
  language,
  onChange,
}: {
  language: LanguageCode;
  onChange: (lang: LanguageCode) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Language Selector"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gray-300/80 bg-white/90 backdrop-blur-sm text-gray-700 shadow-sm hover:bg-gray-50 active:scale-95 transition-all text-[12.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
      >
        <svg
          className="w-4 h-4 text-gray-600"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" x2="22" y1="12" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span>{TRANSLATIONS.languageLabel[language]}</span>
        <svg
          className="w-3.5 h-3.5 text-gray-600 stroke-[2.5]"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-1.5 w-36 bg-white rounded-2xl shadow-xl border border-slate-200/80 py-1.5 z-50">
            {(['en', 'bn', 'hi'] as LanguageCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  onChange(code);
                  setOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 text-[12.5px] font-semibold flex items-center justify-between hover:bg-slate-50 transition-colors ${
                  language === code ? 'text-[#006B5E] bg-teal-50/50' : 'text-slate-700'
                }`}
              >
                <span>{TRANSLATIONS.languageLabel[code]}</span>
                {language === code && (
                  <span className="material-symbols-outlined text-[14px] text-[#006B5E]">check</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  className,
  fallbackText,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#EBF3FC] to-[#D4E3FF] text-[#0b2b4e] font-bold ${className || ''}`}
        aria-label={alt}
      >
        {fallbackText ? (
          <span className="text-[12.5px]">{fallbackText}</span>
        ) : (
          <span className="material-symbols-outlined text-[20.5px] text-[#125db2]">person</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

export function TrustFooter() {
  return (
    <div className="flex flex-col items-center justify-center text-center pt-2 pb-1 gap-1.5">
      <div className="flex items-center justify-center gap-x-1.5 gap-y-0.5 py-0.5 text-[12.5px] font-semibold text-slate-500 whitespace-nowrap flex-wrap">
        <div className="flex items-center gap-1 text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>ABDM Integrated</span>
        </div>
        <span className="text-slate-300">•</span>
        <div className="flex items-center gap-1 text-indigo-700">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          <span>NABH Accredited</span>
        </div>
        <span className="text-slate-300">•</span>
        <div className="flex items-center gap-1 text-cyan-700">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
          <span>256-Bit SSL</span>
        </div>
      </div>
      <div className="text-center text-[12.5px] font-medium text-slate-400 tracking-wide">
        Powered by <span className="font-semibold text-slate-500">Triotree Technologies Pvt. Ltd.</span>
      </div>
    </div>
  );
}
