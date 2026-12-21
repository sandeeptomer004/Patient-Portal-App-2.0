import React, { useMemo, useState } from 'react';
import { HEALTH_PACKAGES } from '../data/hospitalData';
import {
  AppScreen,
  AppointmentRecord,
  LabBookingRecord,
  LabItemCategory,
  LabReportItem,
  PatientProfile,
  PrescriptionItem,
  VitalEntry,
  WalletTransaction,
} from '../types';
import { BrandWordmark, SafeImage } from './BrandMark';

function SubViewHeader({
  title,
  onBack,
  onOpenDrawer,
  patient,
}: {
  title: string;
  onBack: () => void;
  onOpenDrawer: () => void;
  patient: PatientProfile;
}) {
  return (
    <header className="sticky top-0 inset-x-0 z-40 bg-[#f9f9ff]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(11,43,78,0.04)]">
      <div className="max-w-6xl mx-auto h-16 px-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            aria-label="Go back"
            onClick={onBack}
            className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center text-[#001630] hover:bg-[#EBF3FC] active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19.5px]">arrow_back</span>
          </button>
          <h1 className="text-[14.5px] font-bold text-[#001630] truncate">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open menu"
            onClick={onOpenDrawer}
            className="w-9 h-9 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#001630] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17.5px]">menu</span>
          </button>
          <SafeImage
            src={patient.avatarUrl}
            alt={patient.name}
            className="w-8 h-8 rounded-full object-cover ring-1 ring-[#D8E3EF]"
          />
        </div>
      </div>
    </header>
  );
}

/* 1. Bookings Hub */
type BookingFilterTab = 'all' | 'doctor' | LabItemCategory;

export function BookingsHubView({
  patient,
  appointments,
  labBookings,
  onBack,
  onOpenDrawer,
  onViewPass,
  onViewLabPass,
  onCancelAppointment,
  onCancelLabBooking,
  onBookNew,
  onBookLab,
}: {
  patient: PatientProfile;
  appointments: AppointmentRecord[];
  labBookings: LabBookingRecord[];
  onBack: () => void;
  onOpenDrawer: () => void;
  onViewPass: (apt: AppointmentRecord) => void;
  onViewLabPass: (booking: LabBookingRecord) => void;
  onCancelAppointment: (id: string) => void;
  onCancelLabBooking: (id: string) => void;
  onBookNew: () => void;
  onBookLab: () => void;
}) {
  const [statusTab, setStatusTab] = useState<'upcoming' | 'past'>('upcoming');
  const [categoryTab, setCategoryTab] = useState<BookingFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visitFilter, setVisitFilter] = useState<'all' | 'home' | 'hospital'>('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const q = searchQuery.trim().toLowerCase();

  const filteredAppointments = useMemo(() => {
    if (categoryTab !== 'all' && categoryTab !== 'doctor') return [];
    if (visitFilter === 'home') return [];
    return appointments.filter((a) => {
      const statusOk =
        statusTab === 'upcoming' ? a.status === 'Confirmed' : a.status !== 'Confirmed';
      if (!statusOk) return false;
      if (!q) return true;
      return (
        a.doctor.name.toLowerCase().includes(q) ||
        a.doctor.specialty.toLowerCase().includes(q) ||
        a.patient.name.toLowerCase().includes(q) ||
        a.ref.toLowerCase().includes(q)
      );
    });
  }, [appointments, categoryTab, q, statusTab, visitFilter]);

  const filteredLabBookings = useMemo(() => {
    if (categoryTab === 'doctor') return [];
    return labBookings.filter((b) => {
      const statusOk =
        statusTab === 'upcoming' ? b.status === 'Scheduled' : b.status !== 'Scheduled';
      if (!statusOk) return false;
      if (visitFilter !== 'all' && b.collectionType !== visitFilter) return false;
      if (
        categoryTab !== 'all' &&
        b.primaryCategory !== categoryTab &&
        !b.items.some((item) => item.category === categoryTab)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.ref.toLowerCase().includes(q) ||
        b.locationLabel.toLowerCase().includes(q) ||
        b.patient.name.toLowerCase().includes(q) ||
        b.items.some((item) => item.title.toLowerCase().includes(q))
      );
    });
  }, [categoryTab, labBookings, q, statusTab, visitFilter]);

  const totalUpcomingCount =
    appointments.filter((a) => a.status === 'Confirmed').length +
    labBookings.filter((b) => b.status === 'Scheduled').length;
  const totalPastCount =
    appointments.filter((a) => a.status !== 'Confirmed').length +
    labBookings.filter((b) => b.status !== 'Scheduled').length;

  const totalShown = filteredAppointments.length + filteredLabBookings.length;

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0D1B2A] flex flex-col pb-28">
      <SubViewHeader
        title="My Bookings"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />

      <div className="w-full max-w-4xl mx-auto">
        {/* Search & Filter Input matching Book Test & Packages */}
        <div className="px-4 pt-4 pb-3 space-y-3">
          <div className="relative">
            <div className="flex items-center h-12 rounded-2xl bg-white border border-[#94A3B8]/60 focus-within:border-[#057A55] focus-within:ring-2 focus-within:ring-[#057A55]/15 px-3.5 gap-2.5 shadow-xs transition-all">
              <span className="material-symbols-outlined text-[17.5px] text-[#334155]">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search doctors, tests, profiles, packages..."
                className="flex-1 bg-transparent text-[12.5px] font-medium text-[#0D1B2A] placeholder:text-[#64748B] focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="text-[#64748B] hover:text-[#0D1B2A] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]">close</span>
                </button>
              )}
              <button
                type="button"
                aria-label="Filter bookings"
                onClick={() => setShowFilterMenu((v) => !v)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  visitFilter !== 'all'
                    ? 'bg-[#1D63B8] text-white'
                    : 'bg-[#EAF3FF] text-[#1D63B8] hover:bg-[#dcebfa]'
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">tune</span>
              </button>
            </div>

            {showFilterMenu && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setShowFilterMenu(false)} />
                <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] py-1.5 z-30">
                  {[
                    { id: 'all' as const, label: 'All Visit Types' },
                    { id: 'home' as const, label: 'Home Sample Visit Only' },
                    { id: 'hospital' as const, label: 'Hospital / Lab Visit Only' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setVisitFilter(opt.id);
                        setShowFilterMenu(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-[12.5px] font-semibold flex items-center justify-between hover:bg-[#F5F8FC] cursor-pointer ${
                        visitFilter === opt.id ? 'text-[#125db2] bg-[#EBF3FC]' : 'text-[#001630]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {visitFilter === opt.id && (
                        <span className="material-symbols-outlined text-[14px]">check</span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Category Tabs Bar */}
        <div className="px-4 pt-2 bg-gradient-to-r from-[#EEF4FB] via-[#F1F3FC] to-[#FCEEEB] border-b border-[#D8E3EF]/60">
          <div className="grid grid-cols-5 gap-1">
            {[
              { id: 'all' as BookingFilterTab, label: 'All', icon: 'biotech' },
              { id: 'doctor' as BookingFilterTab, label: 'Doctor', icon: 'medical_services' },
              { id: 'test' as BookingFilterTab, label: 'Test', icon: 'science' },
              { id: 'profile' as BookingFilterTab, label: 'Profile', icon: 'monitor_heart' },
              { id: 'packages' as BookingFilterTab, label: 'Packs', icon: 'inventory_2' },
            ].map((item) => {
              const active = categoryTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategoryTab(item.id)}
                  className={`relative min-w-0 pt-2 pb-1.5 px-0.5 flex flex-col items-center justify-center gap-1 rounded-t-xl transition-all cursor-pointer ${
                    active
                      ? 'bg-white shadow-[0_-2px_8px_rgba(11,43,78,0.04)]'
                      : 'bg-transparent hover:bg-white/50'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[17.5px] ${
                      active ? 'text-[#125db2]' : 'text-[#546882]'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`text-[12.5px] leading-tight whitespace-nowrap truncate max-w-full ${
                      active ? 'font-bold text-[#001630]' : 'font-medium text-[#546882]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`h-[2.5px] w-6 rounded-full mt-0.5 transition-opacity ${
                      active ? 'bg-[#125db2] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <main className="px-4 pt-4 space-y-4">
          {/* Status Filter & Results Count Row */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="text-[12.5px] font-medium text-[#475569]">
              Showing {totalShown} {totalShown === 1 ? 'Booking' : 'Bookings'}
            </p>
            <div className="inline-flex p-1 bg-white border border-[#E5ECF4] rounded-xl shadow-xs">
              <button
                type="button"
                onClick={() => setStatusTab('upcoming')}
                className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-all cursor-pointer ${
                  statusTab === 'upcoming'
                    ? 'bg-[#125db2] text-white shadow-xs'
                    : 'text-[#546882] hover:text-[#001630]'
                }`}
              >
                Upcoming ({totalUpcomingCount})
              </button>
              <button
                type="button"
                onClick={() => setStatusTab('past')}
                className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-all cursor-pointer ${
                  statusTab === 'past'
                    ? 'bg-[#125db2] text-white shadow-xs'
                    : 'text-[#546882] hover:text-[#001630]'
                }`}
              >
                Past / Cancelled ({totalPastCount})
              </button>
            </div>
          </div>

          {totalShown > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Doctor Appointment Cards */}
              {filteredAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <SafeImage
                        src={apt.doctor.photoUrl}
                        alt={apt.doctor.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#EAF3FF] text-[#125db2] text-[12.5px] font-bold uppercase tracking-wide mb-0.5">
                          Doctor Appointment
                        </span>
                        <h3 className="text-[13px] font-bold text-[#001630] truncate">
                          {apt.doctor.name}
                        </h3>
                        <p className="text-[12.5px] text-[#546882] truncate">
                          {apt.doctor.specialty} • {apt.mode === 'opd' ? 'OPD Visit' : 'Video Consult'}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[12.5px] font-bold shrink-0 ${
                        apt.status === 'Confirmed'
                          ? 'bg-[#127A48]/10 text-[#127A48]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-[#F5F8FC] rounded-xl p-3 text-[12.5px]">
                    <div>
                      <span className="text-[#546882] block">Date &amp; Time</span>
                      <span className="font-bold text-[#001630]">
                        {apt.dateLabel}, {apt.timeSlot}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#546882] block">Token / Ref</span>
                      <span className="font-bold text-[#125db2] font-mono">
                        {apt.tokenNumber} • {apt.ref}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[12.5px] text-[#546882]">
                    <span>Patient: {apt.patient.name}</span>
                    <span className="font-bold text-[#001630] tabular-nums">
                      ₹{apt.feePaid.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {apt.status === 'Confirmed' && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onCancelAppointment(apt.id)}
                        className="h-9 rounded-xl bg-red-50 hover:bg-red-100 text-[#C5221F] text-[12.5px] font-semibold cursor-pointer"
                      >
                        Cancel Slot
                      </button>
                      <button
                        type="button"
                        onClick={() => onViewPass(apt)}
                        className="h-9 rounded-xl bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px]">qr_code_2</span>
                        <span>View E-Pass</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {/* Lab Test / Full Profile / Package Booking Cards */}
              {filteredLabBookings.map((booking) => {
                const totalParams = booking.items.reduce((sum, i) => sum + i.parametersCount, 0);
                const categoryMeta =
                  booking.primaryCategory === 'packages'
                    ? {
                        label: 'PACKAGE',
                        icon: 'inventory_2',
                        box: 'bg-[#FFF7E6] border-[#FDE68A]/80 text-[#D97706]',
                        tag: 'bg-[#FEF3C7] text-[#B45309]',
                      }
                    : booking.primaryCategory === 'profile'
                      ? {
                          label: 'FULL PROFILE',
                          icon: 'monitor_heart',
                          box: 'bg-[#EEF0FF] border-[#DCE1FF] text-[#4F46E5]',
                          tag: 'bg-[#EEF0FF] text-[#4F46E5]',
                        }
                      : {
                          label: 'LAB TEST',
                          icon: 'science',
                          box: 'bg-[#EAF3FF] border-[#D3E6FF] text-[#1D63B8]',
                          tag: 'bg-[#EAF3FF] text-[#1D63B8]',
                        };

                return (
                  <div
                    key={booking.id}
                    className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${categoryMeta.box}`}
                        >
                          <span className="material-symbols-outlined text-[19.5px]">
                            {categoryMeta.icon}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center flex-wrap gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[12.5px] font-bold uppercase tracking-wide ${categoryMeta.tag}`}
                            >
                              {categoryMeta.label}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#EEF2F7] text-[#475569] text-[12.5px] font-semibold">
                              {totalParams} Parameters
                            </span>
                          </div>
                          <h3 className="text-[13px] font-bold text-[#0D1B2A] leading-snug mt-1">
                            {booking.title}
                          </h3>
                          {booking.items.length > 1 && (
                            <p className="text-[12.5px] text-[#64748B] truncate mt-0.5">
                              {booking.items.map((i) => i.title).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[12.5px] font-bold shrink-0 ${
                          booking.status === 'Scheduled'
                            ? 'bg-[#E3F6F0] text-[#046C4E]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="flex items-center flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F7EF] text-[#046C4E] text-[12.5px] font-semibold">
                        <span className="material-symbols-outlined text-[11px]">
                          {booking.collectionType === 'home' ? 'home_health' : 'domain'}
                        </span>
                        <span>{booking.locationLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF3FF] text-[#1D63B8] text-[12.5px] font-semibold">
                        <span className="material-symbols-outlined text-[11px]">schedule</span>
                        <span>{booking.items[0]?.reportTime ?? 'Same-day Report'}</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-[#F4F8FB] rounded-xl p-3 text-[12.5px]">
                      <div>
                        <span className="text-[#64748B] block">Collection Slot</span>
                        <span className="font-bold text-[#0D1B2A]">
                          {booking.dateLabel}, {booking.timeSlot}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#64748B] block">Booking Ref</span>
                        <span className="font-bold text-[#046C4E] font-mono">{booking.ref}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[12.5px] text-[#546882]">
                      <span>Patient: {booking.patient.name}</span>
                      <span className="font-extrabold text-[#005A52] text-[12.5px] tabular-nums">
                        ₹{booking.totalPaid.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {booking.status === 'Scheduled' && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onCancelLabBooking(booking.id)}
                          className="h-9 rounded-xl bg-red-50 hover:bg-red-100 text-[#C5221F] text-[12.5px] font-semibold cursor-pointer"
                        >
                          Cancel Slot
                        </button>
                        <button
                          type="button"
                          onClick={() => onViewLabPass(booking)}
                          className="h-9 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[14px]">qr_code_2</span>
                          <span>View E-Pass</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {totalShown === 0 && (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-[#E5ECF4]">
              <span className="material-symbols-outlined text-[31px] text-[#00695C]">
                event_busy
              </span>
              <p className="text-[13px] font-bold text-[#0D1B2A] mt-2">
                No {statusTab} bookings found
              </p>
              <p className="text-[12.5px] text-[#64748B] mt-1">
                Book a doctor consultation or schedule a NABL lab test, profile, or health package.
              </p>
              <div className="flex items-center justify-center gap-2.5 mt-4 flex-wrap">
                <button
                  type="button"
                  onClick={onBookNew}
                  className="px-4 py-2.5 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[12.5px] font-semibold cursor-pointer"
                >
                  Book Doctor
                </button>
                <button
                  type="button"
                  onClick={onBookLab}
                  className="px-4 py-2.5 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[12.5px] font-semibold cursor-pointer"
                >
                  Book Test / Package
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

/* 2. Clinical Records (Lab Reports & Prescriptions) */
export function ClinicalRecordsView({
  patient,
  reports,
  prescriptions,
  onBack,
  onOpenDrawer,
  onMarkReportRead,
  onRequestRefill,
}: {
  patient: PatientProfile;
  reports: LabReportItem[];
  prescriptions: PrescriptionItem[];
  onBack: () => void;
  onOpenDrawer: () => void;
  onMarkReportRead: (id: string) => void;
  onRequestRefill: (id: string) => void;
}) {
  const [selectedReport, setSelectedReport] = useState<LabReportItem | null>(null);

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="Lab Reports & Records"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 pt-4 space-y-6">
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-bold text-[#001630]">Diagnostic Lab Reports</h2>
            <span className="text-[12.5px] font-semibold text-[#127A48]">
              {reports.filter((r) => r.status === 'New').length} Unread
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#E8F5E9] text-[#127A48] flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[19.5px]">biotech</span>
                      </div>
                      <div>
                        <h3 className="text-[12.5px] font-bold text-[#001630] leading-snug">
                          {rep.title}
                        </h3>
                        <p className="text-[12.5px] text-[#546882]">{rep.category}</p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[12.5px] font-bold ${
                        rep.status === 'New'
                          ? 'bg-[#127A48] text-white'
                          : 'bg-[#eff3ff] text-[#546882]'
                      }`}
                    >
                      {rep.status}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#43474e] mt-2.5 leading-relaxed">{rep.summary}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#D8E3EF]/60">
                  <span className="text-[12.5px] text-[#546882]">{rep.date}</span>
                  <button
                    type="button"
                    onClick={() => {
                      onMarkReportRead(rep.id);
                      setSelectedReport(rep);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#EBF3FC] hover:bg-[#dcebfa] text-[#125db2] text-[12.5px] font-semibold cursor-pointer"
                  >
                    View Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Active Prescriptions */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-bold text-[#001630]">Active Prescriptions</h2>
          {prescriptions.map((rx) => (
            <div
              key={rx.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 space-y-3"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-[13px] font-bold text-[#001630]">
                    {rx.doctorName} • {rx.specialty}
                  </h3>
                  <p className="text-[12.5px] text-[#546882]">Prescribed on {rx.date}</p>
                </div>
                {rx.refillDue ? (
                  <button
                    type="button"
                    onClick={() => onRequestRefill(rx.id)}
                    className="px-3 py-1.5 rounded-lg bg-[#9C27B0] hover:bg-[#7b1fa2] text-white text-[12.5px] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]">local_pharmacy</span>
                    <span>Order Pharmacy Refill</span>
                  </button>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-[#127A48]/10 text-[#127A48] text-[12.5px] font-bold">
                    Refill Ordered
                  </span>
                )}
              </div>

              <div className="divide-y divide-[#D8E3EF]/60 bg-[#F5F8FC] rounded-xl px-3">
                {rx.medications.map((med) => (
                  <div key={med.name} className="py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[12.5px] font-bold text-[#001630]">{med.name}</p>
                      <p className="text-[12.5px] text-[#546882]">{med.dosage}</p>
                    </div>
                    <span className="text-[12.5px] font-semibold text-[#125db2]">{med.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      {selectedReport && (
        <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/50 backdrop-blur-sm p-0 sm:p-4">
          <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
            <div className="flex items-start justify-between pb-3 border-b border-[#D8E3EF]">
              <div>
                <h3 className="text-[14px] font-bold text-[#001630]">{selectedReport.title}</h3>
                <p className="text-[12.5px] text-[#546882]">
                  Ordered by {selectedReport.orderedBy} • {selectedReport.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">close</span>
              </button>
            </div>
            <div className="py-4 space-y-2.5">
              {selectedReport.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F5F8FC]"
                >
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#001630]">{m.label}</p>
                    <p className="text-[12.5px] text-[#546882]">Ref Range: {m.range}</p>
                  </div>
                  <span
                    className={`text-[12.5px] font-bold tabular-nums ${
                      m.flag === 'high' ? 'text-[#B45309]' : 'text-[#127A48]'
                    }`}
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSelectedReport(null)}
              className="w-full h-11 rounded-xl bg-[#001630] text-white text-[12.5px] font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 3. Billing & My WalleTree */
export function BillingWalletView({
  patient,
  walletBalance,
  transactions,
  onBack,
  onOpenDrawer,
  onOpenTopUp,
}: {
  patient: PatientProfile;
  walletBalance: number;
  transactions: WalletTransaction[];
  onBack: () => void;
  onOpenDrawer: () => void;
  onOpenTopUp: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="My WalleTree & Bills"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-5 pt-4 space-y-5">
        <div className="rounded-2xl bg-gradient-to-br from-[#001630] via-[#0b2b4e] to-[#125db2] text-white p-5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[12.5px] uppercase tracking-wider font-bold text-white/75">
              Woodlands WalleTree Privilege Balance
            </span>
            <p className="text-[26px] font-bold mt-1 tabular-nums">
              ₹{' '}
              {new Intl.NumberFormat('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }).format(walletBalance)}
            </p>
            <p className="text-[12.5px] text-white/80 mt-1">
              UHID: {patient.uhid} • Instant 1-Tap OPD &amp; Lab Payments
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenTopUp}
            className="h-11 px-5 rounded-xl bg-white text-[#001630] font-bold text-[12.5px] flex items-center justify-center gap-1.5 shadow-sm hover:bg-[#eff3ff] active:scale-95 transition-all cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[15px]">add</span>
            <span>Top Up</span>
          </button>
        </div>

        <section className="space-y-3">
          <h2 className="text-[14px] font-bold text-[#001630]">Recent Transactions</h2>
          <div className="bg-white rounded-2xl border border-[#D8E3EF]/80 divide-y divide-[#D8E3EF]/60 shadow-sm">
            {transactions.map((tx) => (
              <div key={tx.id} className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      tx.type === 'credit'
                        ? 'bg-[#127A48]/10 text-[#127A48]'
                        : 'bg-[#eff3ff] text-[#125db2]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[17.5px]">
                      {tx.type === 'credit' ? 'arrow_downward' : 'receipt_long'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#001630] truncate">{tx.title}</p>
                    <p className="text-[12.5px] text-[#546882] truncate">
                      {tx.subtitle} • {tx.date}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[12.5px] font-bold shrink-0 tabular-nums ${
                    tx.type === 'credit' ? 'text-[#127A48]' : 'text-[#001630]'
                  }`}
                >
                  {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

/* 4. Vital Tracker */
export function VitalTrackerView({
  patient,
  vitals,
  onAddVital,
  onBack,
  onOpenDrawer,
  onNotify,
}: {
  patient: PatientProfile;
  vitals: VitalEntry[];
  onAddVital: (v: VitalEntry) => void;
  onBack: () => void;
  onOpenDrawer: () => void;
  onNotify: (msg: string) => void;
}) {
  const [sys, setSys] = useState('124');
  const [dia, setDia] = useState('78');
  const [sugar, setSugar] = useState('98');
  const [pulse, setPulse] = useState('72');

  const latest = vitals[0];

  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: VitalEntry = {
      id: `v-${Date.now()}`,
      recordedAt: 'Just now',
      bpSystolic: Number(sys) || 120,
      bpDiastolic: Number(dia) || 80,
      sugarFasting: Number(sugar) || 98,
      pulse: Number(pulse) || 72,
      spo2: 99,
    };
    onAddVital(entry);
    onNotify('New vitals reading saved to your health log');
  };

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="Health Vitals & Trackers"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-5 pt-4 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80">
            <span className="text-[12.5px] font-bold text-[#546882] uppercase">Blood Pressure</span>
            <p className="text-[19px] font-bold text-[#001630] mt-1 tabular-nums">
              {latest.bpSystolic}/{latest.bpDiastolic}
            </p>
            <span className="text-[12.5px] text-[#127A48] font-semibold">mmHg • Normal</span>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80">
            <span className="text-[12.5px] font-bold text-[#546882] uppercase">Fasting Sugar</span>
            <p className="text-[19px] font-bold text-[#001630] mt-1 tabular-nums">
              {latest.sugarFasting}
            </p>
            <span className="text-[12.5px] text-[#127A48] font-semibold">mg/dL • Optimal</span>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80">
            <span className="text-[12.5px] font-bold text-[#546882] uppercase">Heart Rate</span>
            <p className="text-[19px] font-bold text-[#001630] mt-1 tabular-nums">{latest.pulse}</p>
            <span className="text-[12.5px] text-[#125db2] font-semibold">BPM • Resting</span>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80">
            <span className="text-[12.5px] font-bold text-[#546882] uppercase">SpO2 Oxygen</span>
            <p className="text-[19px] font-bold text-[#001630] mt-1 tabular-nums">{latest.spo2}%</p>
            <span className="text-[12.5px] text-[#127A48] font-semibold">Healthy</span>
          </div>
        </div>

        <form
          onSubmit={handleLog}
          className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 space-y-3"
        >
          <h2 className="text-[13px] font-bold text-[#001630]">Log Today&apos;s Reading</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="text-[12.5px] font-semibold text-[#546882]">
              Systolic BP
              <input
                type="number"
                value={sys}
                onChange={(e) => setSys(e.target.value)}
                className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[#001630] font-bold tabular-nums"
              />
            </label>
            <label className="text-[12.5px] font-semibold text-[#546882]">
              Diastolic BP
              <input
                type="number"
                value={dia}
                onChange={(e) => setDia(e.target.value)}
                className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[#001630] font-bold tabular-nums"
              />
            </label>
            <label className="text-[12.5px] font-semibold text-[#546882]">
              Sugar (mg/dL)
              <input
                type="number"
                value={sugar}
                onChange={(e) => setSugar(e.target.value)}
                className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[#001630] font-bold tabular-nums"
              />
            </label>
            <label className="text-[12.5px] font-semibold text-[#546882]">
              Pulse (BPM)
              <input
                type="number"
                value={pulse}
                onChange={(e) => setPulse(e.target.value)}
                className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[#001630] font-bold tabular-nums"
              />
            </label>
          </div>
          <button
            type="submit"
            className="h-10 px-5 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Save Vital Reading
          </button>
        </form>

        <section className="space-y-2.5">
          <h3 className="text-[13px] font-bold text-[#001630]">History</h3>
          {vitals.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-xl p-3.5 border border-[#D8E3EF]/80 flex items-center justify-between text-[12.5px]"
            >
              <span className="font-semibold text-[#546882]">{v.recordedAt}</span>
              <span className="font-bold text-[#001630] tabular-nums">
                BP {v.bpSystolic}/{v.bpDiastolic} · Sugar {v.sugarFasting} · Pulse {v.pulse}
              </span>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

/* 5. Health Packages / Diagnostics */
export function HealthPackagesView({
  patient,
  onBookPackage,
  onBack,
  onOpenDrawer,
}: {
  patient: PatientProfile;
  onBookPackage: (title: string, price: number) => void;
  onBack: () => void;
  onOpenDrawer: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="Health Checkups & Tests"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />
      <main className="flex-1 w-full max-w-4xl mx-auto px-5 pt-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HEALTH_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 flex flex-col justify-between gap-3"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#127A48]/10 text-[#127A48] text-[12.5px] font-bold uppercase">
                  {pkg.badge}
                </span>
                <h3 className="text-[14px] font-bold text-[#001630] mt-2">{pkg.title}</h3>
                <p className="text-[12.5px] text-[#546882] mt-1">{pkg.subtitle}</p>
                <p className="text-[12.5px] font-semibold text-[#125db2] mt-2">
                  {pkg.testsCount} Parameters • {pkg.fastingRequired ? '8–10 hrs Fasting' : 'No Fasting'}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#D8E3EF]/60">
                <div>
                  <span className="text-[12.5px] text-[#546882] line-through mr-2 tabular-nums">
                    ₹{pkg.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[15.5px] font-bold text-[#001630] tabular-nums">
                    ₹{pkg.offerPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onBookPackage(pkg.title, pkg.offerPrice)}
                  className="h-9 px-4 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[12.5px] font-semibold cursor-pointer"
                >
                  Book via WalleTree
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

/* 6. In-Patient (IP Care) */
export function IpCareView({
  patient,
  onBack,
  onOpenDrawer,
  onNotify,
}: {
  patient: PatientProfile;
  onBack: () => void;
  onOpenDrawer: () => void;
  onNotify: (msg: string) => void;
}) {
  const [admissionId, setAdmissionId] = useState('IPD-2024-4410');
  const [checked, setChecked] = useState(true);

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="In-Patient (IP Care)"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />
      <main className="flex-1 w-full max-w-3xl mx-auto px-5 pt-4 space-y-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 space-y-3">
          <h2 className="text-[13px] font-bold text-[#001630]">Track Admitted Patient Status</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={admissionId}
              onChange={(e) => setAdmissionId(e.target.value)}
              placeholder="Enter IPD Admission ID"
              className="flex-1 h-11 rounded-xl border border-[#D8E3EF] px-3.5 text-[12.5px] font-semibold"
            />
            <button
              type="button"
              onClick={() => {
                setChecked(true);
                onNotify(`Refreshed live status for ${admissionId}`);
              }}
              className="h-11 px-4 rounded-xl bg-[#001630] text-white text-[12.5px] font-semibold cursor-pointer"
            >
              Check Status
            </button>
          </div>

          {checked && (
            <div className="rounded-xl bg-[#EBF3FC] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-bold text-[#001630]">
                  Ward: Tower B • Suite 408 (Cardiac Recovery)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#127A48] text-white text-[12.5px] font-bold">
                  Stable
                </span>
              </div>
              <p className="text-[12.5px] text-[#43474e]">
                Attending Physician: Dr. Atul Kumar Singh • Next Ward Round: 06:00 PM
              </p>
              <p className="text-[12.5px] text-[#546882]">
                Visiting Hours: 11:00 AM – 01:00 PM &amp; 05:00 PM – 07:00 PM
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

/* 7. Family Members */
export function FamilyMembersView({
  activePatient,
  allPatients,
  onSwitchPatient,
  onAddFamilyMember,
  onRemoveFamilyMember,
  onBack,
  onOpenDrawer,
  onNotify,
}: {
  activePatient: PatientProfile;
  allPatients: PatientProfile[];
  onSwitchPatient: (id: string) => void;
  onAddFamilyMember: (member: PatientProfile) => void;
  onRemoveFamilyMember: (id: string) => void;
  onBack: () => void;
  onOpenDrawer: () => void;
  onNotify: (msg: string) => void;
}) {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Mother');
  const [age, setAge] = useState('52');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Female');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const title = gender === 'Male' ? 'Mr.' : gender === 'Female' ? 'Mrs.' : 'Mx.';
    const member: PatientProfile = {
      id: `p-${Date.now()}`,
      title,
      name: name.trim(),
      relation,
      uhid: `WDL-2025-${Math.floor(100000 + Math.random() * 899999)}`,
      age: Number(age) || 45,
      gender,
      phone: activePatient.phone,
      dob: '1974-01-10',
      pincode: '700027',
      cityState: 'Kolkata, WB',
      abhaId: 'Pending Link',
      address: activePatient.address,
      avatarUrl: activePatient.avatarUrl,
      bloodGroup: 'O+',
    };
    onAddFamilyMember(member);
    setName('');
    onNotify(`${member.name} linked with UHID ${member.uhid}`);
  };

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="Family Members"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={activePatient}
      />
      <main className="flex-1 w-full max-w-4xl mx-auto px-5 pt-4 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {allPatients.map((p) => {
            const active = p.id === activePatient.id;
            const canRemove = p.relation !== 'Self' && allPatients.length > 1;
            return (
              <div
                key={p.id}
                className={`bg-white rounded-2xl p-4 border shadow-sm flex items-center justify-between gap-3 ${
                  active ? 'border-[#125db2] ring-1 ring-[#125db2]' : 'border-[#D8E3EF]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SafeImage
                    src={p.avatarUrl}
                    alt={p.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold text-[#001630] truncate">{p.name}</p>
                    <p className="text-[12.5px] text-[#546882] font-mono">
                      {p.relation} • {p.uhid}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSwitchPatient(p.id);
                      onNotify(`Active profile set to ${p.name}`);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold cursor-pointer ${
                      active ? 'bg-[#125db2] text-white' : 'bg-[#eff3ff] text-[#125db2]'
                    }`}
                  >
                    {active ? 'Active' : 'Select'}
                  </button>
                  {canRemove && (
                    <button
                      type="button"
                      aria-label={`Remove ${p.name}`}
                      title={`Remove ${p.name}`}
                      onClick={() => {
                        onRemoveFamilyMember(p.id);
                        onNotify(`${p.name} removed from family members`);
                      }}
                      className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-[#C5221F] flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[15px]">delete</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleAdd}
          className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 space-y-3"
        >
          <h3 className="text-[13px] font-bold text-[#001630]">Link New Family Member</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px]"
            />
            <select
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              className="h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px]"
            >
              <option value="Mother">Mother</option>
              <option value="Father">Father</option>
              <option value="Spouse">Spouse</option>
              <option value="Child">Child</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="number"
              min={1}
              max={120}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Age"
              className="h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px]"
            />
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
              className="h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px]"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <button
            type="submit"
            className="h-10 px-5 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Generate UHID &amp; Link
          </button>
        </form>
      </main>
    </div>
  );
}

/* 8. Settings & Security + Help & Support */
export function SettingsSecurityView({
  patient,
  biometricsEnabled,
  onToggleBiometrics,
  onNavigate,
  onBack,
  onOpenDrawer,
}: {
  patient: PatientProfile;
  biometricsEnabled: boolean;
  onToggleBiometrics: () => void;
  onNavigate: (s: AppScreen) => void;
  onBack: () => void;
  onOpenDrawer: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="Settings & Security"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 pt-4 space-y-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 flex items-center justify-between">
          <div>
            <p className="text-[12.5px] font-bold text-[#001630]">Biometric Face ID / Fingerprint</p>
            <p className="text-[12.5px] text-[#546882]">Unlock Woodlands Portal instantly</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={biometricsEnabled}
            onClick={onToggleBiometrics}
            className={`w-12 h-7 rounded-full p-0.5 transition-colors relative flex items-center cursor-pointer ${
              biometricsEnabled ? 'bg-[#127A48]' : 'bg-[#c4c6cf]'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full bg-white shadow transform transition-transform ${
                biometricsEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('set-mpin')}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80 flex items-center justify-between hover:bg-[#eff3ff] transition-colors cursor-pointer"
        >
          <div className="text-left">
            <p className="text-[12.5px] font-bold text-[#001630]">Update 4-Digit mPIN</p>
            <p className="text-[12.5px] text-[#546882]">Change your personal security PIN</p>
          </div>
          <span className="material-symbols-outlined text-[#125db2]">chevron_right</span>
        </button>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#D8E3EF]/80">
          <BrandWordmark variant="dashboard" />
          <p className="text-[12.5px] text-[#546882] mt-2 leading-relaxed">
            Your medical data is encrypted under the DPDP Act and synchronized with ABDM Health Locker.
          </p>
        </div>
      </main>
    </div>
  );
}

export function HelpSupportView({
  patient,
  onBack,
  onOpenDrawer,
  onNotify,
}: {
  patient: PatientProfile;
  onBack: () => void;
  onOpenDrawer: () => void;
  onNotify: (msg: string) => void;
}) {
  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-28">
      <SubViewHeader
        title="24×7 Help & Support"
        onBack={onBack}
        onOpenDrawer={onOpenDrawer}
        patient={patient}
      />
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 pt-4 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#D8E3EF]/80 space-y-3">
          <h2 className="text-[14px] font-bold text-[#001630]">
            Woodlands Multispeciality Hospital
          </h2>
          <p className="text-[12.5px] text-[#546882]">
            8/5 Alipore Road, Kolkata – 700027, West Bengal
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNotify('Calling OPD Helpdesk (+91 33 2456 7000)')}
              className="p-3.5 rounded-xl bg-[#EBF3FC] text-left cursor-pointer"
            >
              <p className="text-[12.5px] font-bold text-[#001630]">OPD Desk</p>
              <p className="text-[12.5px] text-[#125db2] font-semibold">+91 33 2456 7000</p>
            </button>
            <button
              type="button"
              onClick={() => onNotify('Calling 24×7 Trauma & Emergency (1066)')}
              className="p-3.5 rounded-xl bg-[#FFF5F3] text-left cursor-pointer"
            >
              <p className="text-[12.5px] font-bold text-[#C5221F]">Emergency 24×7</p>
              <p className="text-[12.5px] text-[#C5221F] font-semibold">Dial 1066</p>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
