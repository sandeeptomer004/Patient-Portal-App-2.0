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

interface DrawerRowProps {
  icon: string;
  label: string;
  subtitle: string;
  badge?: string;
  badgeTone?: 'theme' | 'success' | 'amber';
  subtitleTone?: 'muted' | 'amber';
  filled?: boolean;
  onClick: () => void;
}

function DrawerRow({
  icon,
  label,
  subtitle,
  badge,
  badgeTone = 'theme',
  subtitleTone = 'muted',
  filled = false,
  onClick,
}: DrawerRowProps) {
  const badgeClasses =
    badgeTone === 'success'
      ? 'bg-[#127A48]/12 text-[#127A48]'
      : badgeTone === 'amber'
        ? 'bg-[#B45309]/12 text-[#B45309]'
        : 'bg-[#125db2]/12 text-[#125db2]';

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-[#eff3ff] active:bg-[#e6eeff] transition-colors group cursor-pointer"
    >
      <div className="w-8 h-8 rounded-xl bg-[#EBF3FC] text-[#125db2] flex items-center justify-center shrink-0 border border-[#D8E3EF]/60">
        <span
          className={`material-symbols-outlined text-[16px] ${
            filled ? 'material-symbols-filled' : ''
          }`}
        >
          {icon}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-[#001630] truncate leading-snug">
          {label}
        </span>
        <span
          className={`block text-[12.5px] truncate leading-tight tabular-nums ${
            subtitleTone === 'amber' ? 'font-semibold text-[#B45309]' : 'text-[#546882]'
          }`}
        >
          {subtitle}
        </span>
      </div>
      {badge && (
        <span
          className={`px-2 py-0.5 rounded-full text-[12.5px] font-bold leading-none whitespace-nowrap shrink-0 ${badgeClasses}`}
        >
          {badge}
        </span>
      )}
      <span className="w-4 h-4 flex items-center justify-center shrink-0 text-[#546882]/60 group-hover:text-[#125db2] transition-colors">
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
      </span>
    </button>
  );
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
        className={`fixed top-0 bottom-0 left-0 w-[86%] max-w-[336px] bg-white z-[80] shadow-[8px_0_30px_rgba(11,43,78,0.22)] transform transition-transform duration-300 ease-in-out flex flex-col overflow-hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header Section */}
        <div className="shrink-0 bg-gradient-to-b from-[#eff3ff] via-white to-white border-b border-[#D8E3EF]/80 px-3.5 pb-2.5">
          <div className="flex items-center justify-between pt-2.5 pb-2">
            <BrandWordmark variant="dashboard" />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#EBF3FC] hover:bg-[#d4e3ff] flex items-center justify-center text-[#001630] transition-colors active:scale-90 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[17.5px]">close</span>
            </button>
          </div>

          {/* Patient Profile Card */}
          {isGuest ? (
            <div className="p-3 rounded-2xl bg-[#F5F8FC] border border-[#D8E3EF] space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#EBF3FC] text-[#125db2] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[21.5px]">person_outline</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[13.5px] font-bold text-[#001630]">Guest Visitor</h3>
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[12.5px] font-bold uppercase leading-none">
                      Guest
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#546882] mt-0.5 truncate">
                    Sign in to link UHID &amp; WalleTree
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSignIn();
                }}
                className="w-full h-9 rounded-xl bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">login</span>
                <span>Sign In / Register</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="p-2.5 rounded-2xl bg-[#F5F8FC] border border-[#D8E3EF]/90 flex items-center gap-3">
                <div className="relative shrink-0">
                  <SafeImage
                    src={activePatient.avatarUrl}
                    alt={activePatient.name}
                    className="w-12 h-12 rounded-xl object-cover shadow-xs border border-white ring-1 ring-[#D8E3EF]"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#127A48] ring-2 ring-white" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[14px] font-bold text-[#001630] truncate leading-tight">
                      {activePatient.name}
                    </h3>
                    <button
                      type="button"
                      aria-label="Edit Profile"
                      onClick={() => {
                        onClose();
                        onOpenEditProfile();
                      }}
                      className="w-7 h-7 rounded-lg bg-white hover:bg-[#EBF3FC] text-[#125db2] border border-[#D8E3EF]/80 flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[14px]">edit</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 mt-1 min-w-0">
                    <span className="text-[12.5px] text-[#546882] font-medium shrink-0">
                      {activePatient.relation} •
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#001630] font-mono truncate">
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
                      className="w-6 h-6 rounded-md bg-white hover:bg-[#EBF3FC] text-[#546882] hover:text-[#125db2] border border-[#D8E3EF]/70 flex items-center justify-center shrink-0 active:scale-95 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[13px]">content_copy</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Compact Digital QR Pass Strip */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenQrPass();
                }}
                className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#D8E3EF] hover:bg-[#eff3ff] flex items-center gap-2.5 transition-colors active:scale-[0.99] cursor-pointer text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-[#EBF3FC] text-[#125db2] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[19.5px]">qr_code_2</span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-[#001630] leading-tight truncate">
                    Digital Hospital QR Pass
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#127A48] leading-tight mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#127A48]" />
                    <span>ABHA Active • View Pass</span>
                  </span>
                </div>
                <span className="w-4 h-4 flex items-center justify-center shrink-0 text-[#125db2]">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
          {/* Group 1: Care & Consultations */}
          <div>
            <p className="px-2 pb-0.5 text-[11.5px] font-bold text-[#546882]/80 uppercase tracking-wider">
              Care &amp; Consultations
            </p>
            <div className="space-y-0.5">
              <DrawerRow
                icon="event_available"
                label="Appointments & Consult"
                subtitle="Doctor visits & teleconsult"
                badge={!isGuest && upcomingCount > 0 ? `${upcomingCount}` : undefined}
                badgeTone="theme"
                filled
                onClick={() => go('bookings-hub')}
              />
              <DrawerRow
                icon="monitoring"
                label="Health Vitals & Trackers"
                subtitle="BP, Sugar & Pulse"
                filled
                onClick={() => go('vital-tracker')}
              />
              <DrawerRow
                icon="apartment"
                label="Hospital Services"
                subtitle="Departments & doctors"
                filled
                onClick={() => go('select-specialty')}
              />
            </div>
          </div>

          <div className="border-t border-[#D8E3EF]/60" />

          {/* Group 2: Records & Billing */}
          <div>
            <p className="px-2 pb-0.5 text-[11.5px] font-bold text-[#546882]/80 uppercase tracking-wider">
              Records &amp; Billing
            </p>
            <div className="space-y-0.5">
              <DrawerRow
                icon="clinical_notes"
                label="Lab Reports & Diagnostics"
                subtitle="Blood tests, X-rays & MRI"
                badge={!isGuest && newReportsCount > 0 ? `${newReportsCount} New` : undefined}
                badgeTone="success"
                filled
                onClick={() => go('clinical-records')}
              />
              <DrawerRow
                icon="medication"
                label="Prescriptions & Refill"
                subtitle="Active dosages & pharmacy"
                badge={!isGuest ? 'Refill' : undefined}
                badgeTone="amber"
                filled
                onClick={() => go('clinical-records')}
              />
              <DrawerRow
                icon="account_balance_wallet"
                label="My WalleTree"
                subtitle={isGuest ? 'Sign in to view' : `₹ ${formattedWallet}`}
                subtitleTone={isGuest ? 'muted' : 'amber'}
                badge={!isGuest ? 'Active' : undefined}
                badgeTone="amber"
                filled
                onClick={() => go('billing-wallet')}
              />
            </div>
          </div>

          <div className="border-t border-[#D8E3EF]/60" />

          {/* Group 3: Account & Support */}
          <div>
            <p className="px-2 pb-0.5 text-[11.5px] font-bold text-[#546882]/80 uppercase tracking-wider">
              Account &amp; Support
            </p>
            <div className="space-y-0.5">
              <DrawerRow
                icon="groups"
                label="Family Members"
                subtitle={isGuest ? 'Sign in to link family' : `${familyCount} Members linked`}
                filled
                onClick={() => go('family-members')}
              />
              <DrawerRow
                icon="tune"
                label="Settings & Security"
                subtitle="mPIN, biometrics"
                onClick={() => go('settings-security')}
              />
              <DrawerRow
                icon="help_center"
                label="Help & Support"
                subtitle="24×7 assistance"
                onClick={() => go('help-support')}
              />
            </div>
          </div>

          {!isGuest && (
            <>
              <div className="border-t border-[#D8E3EF]/60" />

              {/* Group 4: App Theme Switcher */}
              <div className="px-2 py-0.5">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-[#125db2]">
                      palette
                    </span>
                    <span className="text-[11.5px] font-bold text-[#546882]/90 uppercase tracking-wider">
                      App Theme
                    </span>
                  </div>
                  <span className="text-[12px] font-semibold text-[#125db2]">
                    {APP_THEMES.find((t) => t.id === theme)?.label}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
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
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer ${
                          active
                            ? 'scale-105 shadow-sm'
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
        <div className="shrink-0 px-3.5 py-2.5 border-t border-[#D8E3EF]/80 bg-white">
          {isGuest ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onSignIn();
              }}
              className="w-full h-10 rounded-xl bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold flex items-center justify-center gap-2 transition-colors active:scale-[0.98] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">login</span>
              <span>Sign In / Create Account</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="w-full h-10 rounded-xl bg-red-50 hover:bg-red-100 text-[#C5221F] text-[12.5px] font-semibold flex items-center justify-center gap-2 transition-colors active:scale-[0.98] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">logout</span>
              <span>Log Out</span>
            </button>
          )}
          <div className="mt-2.5 flex items-center justify-center gap-2 text-[#546882] text-[12.5px] font-medium">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[13px] text-[#127A48]">verified</span>
              <span>NABH</span>
            </span>
            <span className="text-[#CBD5E1]">•</span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[13px] text-[#125db2]">
                verified_user
              </span>
              <span>ABDM</span>
            </span>
            <span className="text-[#CBD5E1]">•</span>
            <span>v2.4.1</span>
          </div>
        </div>
      </aside>
    </>
  );
}
