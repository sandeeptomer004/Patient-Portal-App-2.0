import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { LotusLogoIcon } from './BrandMark';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="woodlands-splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={onComplete}
      role="status"
      aria-label="Loading Woodlands Hospital Patient Portal"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-between bg-gradient-to-br from-[#F7FAFA] via-[#EDF5F6] to-[#E6EEFF] px-6 py-10 overflow-hidden select-none cursor-pointer"
    >
      {/* Subtle Ambient Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-teal-400/20 via-cyan-300/15 to-transparent blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
          className="absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-gradient-to-tl from-rose-400/15 via-blue-400/15 to-transparent blur-3xl"
        />
      </div>

      {/* Top Spacer */}
      <div className="h-6" />

      {/* Center Brand Emblem & Wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center mb-6">
          {/* Soft Expanding Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 0.55, 0], scale: [0.85, 1.45, 1.65] }}
            transition={{ duration: 1.9, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.3 }}
            className="absolute w-24 h-24 rounded-[28px] border-2 border-[#006B5E]/25"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.35, 0], scale: [0.95, 1.28, 1.45] }}
            transition={{ duration: 1.9, ease: 'easeOut', delay: 0.25, repeat: Infinity, repeatDelay: 0.3 }}
            className="absolute w-24 h-24 rounded-[28px] border border-[#125db2]/25"
          />

          {/* Elevated Emblem Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-24 h-24 rounded-[28px] bg-white shadow-[0_20px_50px_-10px_rgba(0,22,48,0.16),0_4px_14px_-2px_rgba(0,107,94,0.08)] border border-white flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.85, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            >
              <LotusLogoIcon variant="login" className="w-12 h-14 drop-shadow-sm" />
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
          className="flex flex-col items-center"
        >
          <h1 className="text-[28px] sm:text-[32px] font-extrabold tracking-[0.12em] text-[#BD1B40] leading-none uppercase">
            WOODLANDS
          </h1>
          <span className="mt-1.5 text-[11px] sm:text-[12px] font-bold tracking-[0.28em] text-[#006B5E] uppercase">
            MULTISPECIALITY HOSPITAL
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.42 }}
          className="mt-3 text-[12.5px] font-medium text-[#546882] tracking-wide"
        >
          Patient Care Portal • Alipore, Kolkata
        </motion.p>

        {/* Smooth Progress Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.5 }}
          className="mt-7 w-44 h-1.5 rounded-full bg-[#D8E3EF]/80 overflow-hidden"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.85, ease: [0.25, 0.1, 0.25, 1], delay: 0.35 }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full w-full rounded-full bg-gradient-to-r from-[#0b2b4e] via-[#0284c7] to-[#059669]"
          />
        </motion.div>
      </div>

      {/* Bottom Trust Strip */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="relative z-10 flex flex-col items-center text-center gap-1.5"
      >
        <div className="flex items-center justify-center gap-2.5 text-[11px] font-semibold text-slate-500 flex-wrap">
          <span className="inline-flex items-center gap-1 text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            ABDM Integrated
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1 text-indigo-700">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            NABH Accredited
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1 text-cyan-700">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
            256-Bit SSL
          </span>
        </div>
        <p className="text-[11px] font-medium text-slate-400">
          Powered by <span className="font-semibold text-slate-500">Triotree Technologies Pvt. Ltd.</span>
        </p>
      </motion.div>
    </motion.div>
  );
}
