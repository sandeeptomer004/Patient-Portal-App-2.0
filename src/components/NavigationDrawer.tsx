import React from 'react';
import { APP_THEMES } from '../data/themes';
import { AppScreen, AppThemeId, PatientProfile } from '../types';
import { BrandWordmark, SafeImage } from './BrandMark';

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  isGuest?: boolean;
  activePatient: PatientProfile;
  walletBalance: number;
  upcomingCount: number;
  newReportsCount: number;
  familyCount: number;
  theme: AppThemeId;
  onThemeChange: (theme: AppThemeId) => void;
  onNavigate: (screen: AppScreen) => void;
  onOpenQrPass: () => void;
  onOpenEditProfile: () => void;
  onSignIn: () => void;
  onLogout: () => void;
  onNotify: (msg: string) => void;
}

export function NavigationDrawer({
  open,
  onClose,
  isGuest = false,
  activePatient,
  walletBalance,
  upcomingCount,
  newReportsCount,
  familyCount,
  theme,
  onThemeChange,
  onNavigate,
  onOpenQrPass,
  onOpenEditProfile,
  onSignIn,
  onLogout,
  onNotify,
}: NavigationDrawerProps) {
  const formattedWallet = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(walletBalance);

  const go = (screen: AppScreen) => {
    onClose();
    onNavigate(screen);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[70] transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Navigation Drawer"
        className={`fixed top-0 bottom-0 left-0 w-[86%] max-w-[340px] bg-white z-[80] shadow-[8px_0_30px_rgba(11,43,78,0.22)] transform transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header Section */}
        <div className="shrink-0 bg-gradient-to-b from-[#eff3ff] via-white to-white border-b border-[#D8E3EF]/80 px-4 pb-4">
          <div className="flex items-center justify-between pt-3.5 pb-2.5">
            <BrandWordmark variant="dashboard" />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#dde9ff]/60 hover:bg-[#d4e3ff] flex items-center justify-center text-[#43474e] hover:text-[#001630] transition-colors active:scale-90 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>

          {/* Patient Profile Mini-Card */}
          {isGuest ? (
            <div className="mt-2 p-3.5 rounded-2xl bg-gradient-to-br from-[#F0F5FD] via-white to-[#EBF3FC]/40 border border-[#D8E3EF] shadow-xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF3FC] text-[#125db2] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[21px]">person_outline</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[12px] font-bold text-[#001630]">Guest Visitor</h3>
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[11.5px] font-bold uppercase">
                      Guest
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#546882] mt-0.5">
                    Sign in to link UHID, records &amp; WalleTree
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSignIn();
                }}
                className="w-full h-9 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[13px]">login</span>
                <span>Sign In / Register</span>
              </button>
            </div>
          ) : (
            <div className="mt-2 p-3.5 rounded-2xl bg-gradient-to-br from-[#F0F5FD] via-white to-[#EBF3FC]/40 border border-[#D8E3EF] shadow-xs relative overflow-hidden">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <SafeImage
                    src={activePatient.avatarUrl}
                    alt={activePatient.name}
                    className="w-16 h-16 rounded-2xl object-cover shadow-sm border border-white ring-2 ring-[#D8E3EF]/80"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#127A48] ring-2 ring-white" />
                </div>

                <div className="flex flex-col min-w-0 flex-1 justify-center">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-[12px] font-bold text-[#001630] truncate leading-tight">
                      {activePatient.name}
                    </h3>
                    <span className="px-1.5 py-0.5 rounded-md bg-[#125db2]/10 text-[#125db2] text-[11.5px] font-bold tracking-tight shrink-0">
                      {activePatient.relation === 'Self' ? 'Self / Primary' : activePatient.relation}
                    </span>
                    <button
                      type="button"
                      aria-label="Edit Profile"
                      onClick={() => {
                        onClose();
                        onOpenEditProfile();
                      }}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EBF3FC] hover:bg-[#125db2]/10 text-[#125db2] border border-[#125db2]/20 transition-all text-[11.5px] font-semibold active:scale-95 shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[10px]">edit</span>
                      <span>Edit</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-[11.5px] text-[#546882] font-medium leading-none">UHID:</span>
                    <span className="text-[11.5px] font-semibold text-[#001630] font-mono tracking-wide leading-none">
                      {activePatient.uhid}
                    </span>
                    <button
                      type="button"
                      aria-label="Copy UHID"
                      title="Copy UHID"
                      onClick={() => {
                        navigator.clipboard?.writeText(activePatient.uhid).catch(() => {});
                        onNotify(`UHID ${activePatient.uhid} copied to clipboard`);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50/80 hover:bg-blue-100 text-[#0b2b4e] border border-blue-100/80 transition-colors text-[11.5px] font-medium active:scale-95 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[10px] leading-none text-slate-500">
                        content_copy
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Digital QR Pass Card */}
              <div className="mt-3 pt-2.5 flex items-center gap-3 bg-white/95 rounded-xl p-2.5 border border-[#D8E3EF] shadow-xs">
                <div className="w-14 h-14 rounded-xl bg-white p-1.5 border border-[#D8E3EF] shadow-xs flex items-center justify-center shrink-0">
                  <svg className="w-11 h-11 text-[#0b2b4e]" viewBox="0 0 33 33" fill="currentColor">
                    <rect x="0" y="0" width="10" height="10" fill="#0b2b4e" rx="1.5" />
                    <rect x="2" y="2" width="6" height="6" fill="#ffffff" rx="0.5" />
                    <rect x="3.5" y="3.5" width="3" height="3" fill="#0b2b4e" rx="0.5" />
                    <rect x="23" y="0" width="10" height="10" fill="#0b2b4e" rx="1.5" />
                    <rect x="25" y="2" width="6" height="6" fill="#ffffff" rx="0.5" />
                    <rect x="26.5" y="3.5" width="3" height="3" fill="#0b2b4e" rx="0.5" />
                    <rect x="0" y="23" width="10" height="10" fill="#0b2b4e" rx="1.5" />
                    <rect x="2" y="25" width="6" height="6" fill="#ffffff" rx="0.5" />
                    <rect x="3.5" y="26.5" width="3" height="3" fill="#0b2b4e" rx="0.5" />
                    <rect x="13" y="2" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="18" y="2" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="13" y="6" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="16" y="8" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="2" y="13" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="6" y="14" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="13" y="13" width="3" height="3" fill="#125db2" rx="0.5" />
                    <rect x="18" y="13" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="24" y="13" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="28" y="15" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="13" y="18" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="17" y="17" width="3" height="3" fill="#125db2" rx="0.5" />
                    <rect x="2" y="18" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="7" y="18" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="13" y="24" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="17" y="23" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="24" y="24" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="28" y="27" width="2.5" height="2.5" fill="#0b2b4e" rx="0.3" />
                    <rect x="14" y="28" width="3" height="3" fill="#0b2b4e" rx="0.5" />
                  </svg>
                </div>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-[11.5px] font-bold text-[#001630] leading-tight truncate">
                    Digital Hospital QR Pass
                  </span>
                  <p className="text-[11.5px] text-[#546882] leading-tight mt-0.5 truncate">
                    Scan at OPD &amp; Billing Kiosks
                  </p>
                  <div className="flex items-center justify-between mt-1.5 pt-1 border-t border-[#D8E3EF]/60">
                    <span className="text-[11.5px] font-bold text-[#127A48] tracking-wide uppercase flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#127A48]" /> Active ABHA
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenQrPass();
                      }}
                      className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#125db2] hover:text-[#001630] transition-colors cursor-pointer"
                    >
                      <span>View Pass</span>
                      <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {/* Group 1: Care & Consultations */}
          <div className="mb-3">
            <div className="px-2 py-1">
              <span className="text-[11.5px] font-bold text-[#546882]/80 uppercase tracking-wider">
                Care &amp; Consultations
              </span>
            </div>
            <div className="space-y-1 mt-1">
              <button
                type="button"
                onClick={() => go('bookings-hub')}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#125db2]/10 text-[#125db2] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                      event_available
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Appointments &amp; Consult
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight">
                      Doctor visits &amp; teleconsult
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {!isGuest && upcomingCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#125db2] text-white text-[11.5px] font-bold leading-none shadow-xs">
                      {upcomingCount} Upcoming
                    </span>
                  )}
                  <span className="material-symbols-outlined text-[14px] text-[#546882]/60">
                    chevron_right
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => go('vital-tracker')}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#C5221F]/10 text-[#C5221F] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                      monitoring
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Health Vitals &amp; Trackers
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight">BP, Sugar &amp; Pulse</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[14px] text-[#546882]/60 shrink-0">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => go('select-specialty')}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#001630]/10 text-[#001630] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                      apartment
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Hospital Services
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight">Departments &amp; doctors</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[14px] text-[#546882]/60 shrink-0">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <div className="my-2 border-t border-[#D8E3EF]/60" />

          {/* Group 2: Records & Billing */}
          <div className="mb-3">
            <div className="px-2 py-1">
              <span className="text-[11.5px] font-bold text-[#546882]/80 uppercase tracking-wider">
                Records &amp; Billing
              </span>
            </div>
            <div className="space-y-1 mt-1">
              <button
                type="button"
                onClick={() => go('clinical-records')}
                className="w-full text-left flex items-center justify-between gap-2 p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#127A48]/10 text-[#127A48] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                      clinical_notes
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Lab Reports &amp; Diagnostics
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight truncate">
                      Blood tests, X-rays &amp; MRI
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!isGuest && newReportsCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#127A48] text-white text-[11.5px] font-bold leading-none whitespace-nowrap shadow-xs">
                      {newReportsCount} New
                    </span>
                  )}
                  <span className="material-symbols-outlined text-[14px] text-[#546882]/60">
                    chevron_right
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => go('clinical-records')}
                className="w-full text-left flex items-center justify-between gap-2 p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#9C27B0]/10 text-[#9C27B0] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                      medication
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Prescriptions &amp; Refill
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight truncate">
                      Active dosages &amp; pharmacy
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!isGuest && (
                    <span className="px-1.5 py-0.5 rounded-md bg-[#9C27B0]/10 text-[#9C27B0] text-[11.5px] font-bold leading-none whitespace-nowrap">
                      Refill due
                    </span>
                  )}
                  <span className="material-symbols-outlined text-[14px] text-[#546882]/60">
                    chevron_right
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => go('billing-wallet')}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF4E5] text-[#B45309] flex items-center justify-center shrink-0 border border-[#B45309]/20 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                      account_balance_wallet
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      My WalleTree
                    </span>
                    <span className="text-[11.5px] font-bold text-[#B45309] leading-tight tabular-nums">
                      {isGuest ? 'Sign in to view' : `₹ ${formattedWallet}`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!isGuest && (
                    <span className="px-1.5 py-0.5 rounded bg-[#B45309]/10 text-[#B45309] text-[11.5px] font-bold">
                      Active
                    </span>
                  )}
                  <span className="material-symbols-outlined text-[14px] text-[#546882]/60">
                    chevron_right
                  </span>
                </div>
              </button>
            </div>
          </div>

          <div className="my-2 border-t border-[#D8E3EF]/60" />

          {/* Group 3: Account & Support */}
          <div className="mb-1">
            <div className="px-2 py-1">
              <span className="text-[11.5px] font-bold text-[#546882]/80 uppercase tracking-wider">
                Account &amp; Support
              </span>
            </div>
            <div className="space-y-1 mt-1">
              <button
                type="button"
                onClick={() => go('family-members')}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#EBF3FC] text-[#125db2] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[16px]">groups</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Family Members
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight">
                      {isGuest ? 'Sign in to link family' : `${familyCount} Members linked`}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[14px] text-[#546882]/60 shrink-0">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => go('settings-security')}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#e6eeff] text-[#546882] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[16px]">tune</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Settings &amp; Security
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight">mPIN, biometrics</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[14px] text-[#546882]/60 shrink-0">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => go('help-support')}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#127A48]/10 text-[#127A48] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[16px]">help_center</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11.5px] font-semibold text-[#001630] truncate leading-snug">
                      Help &amp; Support
                    </span>
                    <span className="text-[11.5px] text-[#546882] leading-tight">24×7 assistance</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[14px] text-[#546882]/60 shrink-0">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          {!isGuest && (
            <>
              <div className="my-2 border-t border-[#D8E3EF]/60" />

              {/* Group 4: App Theme Switcher */}
              <div className="mb-1 px-2 py-1.5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[13px] text-[#125db2]">
                      palette
                    </span>
                    <span className="text-[11.5px] font-bold text-[#546882]/90 uppercase tracking-wider">
                      App Theme
                    </span>
                  </div>
                  <span className="text-[11.5px] font-semibold text-[#125db2]">
                    {APP_THEMES.find((t) => t.id === theme)?.label}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-0.5">
                  {APP_THEMES.map((option) => {
                    const active = option.id === theme;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        title={option.label}
                        aria-label={`Set theme to ${option.label}`}
                        aria-pressed={active}
                        onClick={() => onThemeChange(option.id)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer ${
                          active
                            ? 'ring-2 ring-offset-2 shadow-sm scale-105'
                            : 'ring-1 ring-[#D8E3EF] hover:scale-105 opacity-90 hover:opacity-100'
                        }`}
                        style={{
                          backgroundColor: option.accent,
                          ...(active ? { boxShadow: `0 0 0 2px #fff, 0 0 0 4px ${option.accent}` } : {}),
                        }}
                      >
                        {active && (
                          <span className="material-symbols-outlined text-[15px] text-white font-bold">
                            check
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="shrink-0 p-4 border-t border-[#D8E3EF]/80 bg-white">
          {isGuest ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onSignIn();
              }}
              className="w-full h-10 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[11.5px] font-semibold flex items-center justify-center gap-2 transition-colors active:scale-98 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">login</span>
              <span>Sign In / Create Account</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="w-full h-10 rounded-xl bg-red-50 hover:bg-red-100 text-[#C5221F] text-[11.5px] font-semibold flex items-center justify-center gap-2 transition-colors active:scale-98 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">logout</span>
              <span>Log Out</span>
            </button>
          )}
          <div className="mt-3 flex flex-col items-center justify-center text-center gap-1">
            <div className="flex items-center gap-2 text-[#546882] text-[11.5px] font-medium">
              <span className="flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[10px] text-[#127A48]">verified</span> NABH
              </span>
              <span>•</span>
              <span className="flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[10px] text-[#125db2]">verified_user</span> ABDM
              </span>
              <span>•</span>
              <span>v2.4.1</span>
            </div>
            <p className="text-[11.5px] text-[#546882]/80">Powered by Triotree Technologies Pvt. Ltd.</p>
          </div>
        </div>
      </aside>
    </>
  );
}
