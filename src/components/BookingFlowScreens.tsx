import React, { useMemo, useState } from 'react';
import {
  DATE_OPTIONS,
  DOCTORS_LIST,
  SPECIALTIES_LIST,
  STITCH_IMAGES,
  SYMPTOM_PRESETS,
  TIME_SLOTS,
} from '../data/hospitalData';
import {
  AppScreen,
  AppointmentRecord,
  ConsultationMode,
  DoctorItem,
  PatientProfile,
} from '../types';
import { SafeImage } from './BrandMark';
import { SpecialtySvgIcon } from './SpecialtyIcons';

function BookingHeader({
  title,
  patient,
  onBack,
  showHospitalIcon = false,
  onHospitalInfo,
}: {
  title: string;
  patient: PatientProfile;
  onBack: () => void;
  showHospitalIcon?: boolean;
  onHospitalInfo?: () => void;
}) {
  return (
    <header className="sticky top-0 w-full z-40 bg-white/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-5xl mx-auto h-16 px-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Go Back"
            onClick={onBack}
            className="w-11 h-11 flex items-center justify-center text-[#031e2b] hover:text-[#125db2] active:scale-95 transition-transform -ml-2 rounded-full cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h1 className="text-[17px] font-semibold text-[#031e2b] truncate">{title}</h1>
        </div>
        <div className="flex items-center gap-1.5">
          {showHospitalIcon && (
            <button
              type="button"
              aria-label="Hospital Information"
              onClick={onHospitalInfo}
              className="w-10 h-10 flex items-center justify-center text-[#43474e] hover:text-[#125db2] rounded-full active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">local_hospital</span>
            </button>
          )}
          <SafeImage
            src={patient.avatarUrl}
            alt="Profile"
            className="w-8 h-8 rounded-full object-cover ring-1 ring-[#bec9c6]/40 ml-0.5"
          />
        </div>
      </div>
    </header>
  );
}

/* 1. Select Specialty Screen */
export function SelectSpecialtyScreen({
  patient,
  onBack,
  onSelectSpecialty,
  onNotify,
}: {
  patient: PatientProfile;
  onBack: () => void;
  onSelectSpecialty: (specialtyName: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState<'default' | 'alpha'>('default');

  const filteredSpecialties = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = SPECIALTIES_LIST.filter((s) => {
      if (!term) return true;
      return (
        s.name.toLowerCase().includes(term) ||
        s.shortName.toLowerCase().includes(term) ||
        s.keywords.some((k) => k.includes(term))
      );
    });
    if (sortMode === 'alpha') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...list].sort((a, b) => b.doctorsCount - a.doctorsCount);
  }, [search, sortMode]);

  return (
    <div className="min-h-screen bg-[#f5faff] text-[#031e2b] flex flex-col">
      <BookingHeader title="Appointment Details" patient={patient} onBack={onBack} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 pt-3 pb-12 space-y-4">
        <section className="flex flex-col gap-2">
          <h2 className="text-[20px] text-[#031e2b] font-semibold tracking-tight">Select Specialty</h2>
        </section>

        {/* Search Section */}
        <section className="flex flex-col space-y-2">
          <div className="relative flex items-center w-full">
            <div className="absolute left-3.5 flex items-center pointer-events-none text-[#546882]">
              <span className="material-symbols-outlined text-[22px]">search</span>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search specialty, doctor, or condition..."
              className="w-full h-[52px] pl-11 pr-24 rounded-2xl bg-white text-[#031e2b] text-[14px] placeholder:text-[#546882]/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#125db2]/40 transition-all"
            />
            <div className="absolute right-2.5 flex items-center gap-1">
              {search.length > 0 && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                  className="w-7 h-7 rounded-full bg-[#ddf1ff] text-[#546882] flex items-center justify-center hover:text-[#031e2b] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              )}
              <button
                type="button"
                aria-label="Voice search"
                onClick={() => {
                  setSearch('Cardiology');
                  onNotify('Voice query matched: "Cardiology"');
                }}
                className="w-8 h-8 rounded-full bg-[#EBF3FC] text-[#125db2] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">mic</span>
              </button>
            </div>
          </div>
        </section>

        {/* All Specialties Matrix */}
        <section className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-[18px] font-semibold text-[#031e2b]">All Specialties</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#ddf1ff] text-[#546882] text-[11px] font-medium">
                {filteredSpecialties.length > 0
                  ? `${filteredSpecialties.length} Available`
                  : '0 Matches'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = sortMode === 'default' ? 'alpha' : 'default';
                setSortMode(next);
                onNotify(
                  next === 'alpha'
                    ? 'Sorted: Alphabetical (A-Z)'
                    : 'Sorted: Highest Doctor Availability'
                );
              }}
              className="flex items-center gap-1 text-[#125db2] text-[13px] px-2.5 py-1 rounded-xl bg-[#EBF3FC] hover:bg-[#ddf1ff] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">swap_vert</span>
              <span className="font-semibold">{sortMode === 'alpha' ? 'Doctors' : 'A-Z'}</span>
            </button>
          </div>

          {filteredSpecialties.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {filteredSpecialties.map((spec) => (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => onSelectSpecialty(spec.name)}
                  className="group bg-white border border-slate-100/90 rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md active:scale-95 transition-all flex flex-col items-center text-center relative cursor-pointer"
                >
                  {spec.badge && (
                    <div
                      className={`absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full border ${
                        spec.badge.tone === 'hot'
                          ? 'bg-rose-50 border-rose-100/80 text-rose-600'
                          : spec.badge.tone === 'top'
                          ? 'bg-sky-50 border-sky-100/80 text-sky-600'
                          : 'bg-amber-50 border-amber-100/80 text-amber-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          spec.badge.tone === 'hot'
                            ? 'bg-rose-500 animate-pulse'
                            : spec.badge.tone === 'top'
                            ? 'bg-sky-500'
                            : 'bg-amber-500'
                        }`}
                      />
                      <span className="text-[9px] font-semibold leading-none">{spec.badge.label}</span>
                    </div>
                  )}

                  <div
                    className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${spec.iconBg} flex items-center justify-center p-2.5 mb-1 group-hover:scale-105 transition-transform shadow-xs`}
                  >
                    <SpecialtySvgIcon id={spec.id} />
                  </div>
                  <span className="font-semibold text-slate-800 text-[13px] sm:text-sm tracking-tight truncate w-full mt-1.5">
                    {spec.shortName}
                  </span>
                  <span className="text-[11px] font-medium text-blue-700 bg-blue-50/90 px-2 py-0.5 rounded-full mt-1 border border-blue-100/60 tabular-nums">
                    {spec.doctorsCount} Doctors
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center bg-white rounded-2xl p-6 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-[#EBF3FC] text-[#125db2] flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-[28px]">search_off</span>
              </div>
              <h4 className="text-[17px] font-semibold text-[#031e2b]">No specialty found</h4>
              <p className="text-[13px] text-[#546882] max-w-xs mt-1">
                We couldn&apos;t find a direct match. Try searching symptoms or reset your filter.
              </p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 px-4 py-2 rounded-xl bg-[#00524c] text-white text-[13px] font-semibold shadow-sm active:scale-95 transition-all cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

/* 2. Doctor Selection Screen */
export function DoctorSelectionScreen({
  patient,
  specialty,
  campus,
  onBack,
  onChangeSpecialty,
  onSelectDoctor,
}: {
  patient: PatientProfile;
  specialty: string;
  campus: string;
  onBack: () => void;
  onChangeSpecialty: () => void;
  onSelectDoctor: (doctor: DoctorItem, preferredMode?: ConsultationMode) => void;
}) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<
    'all' | 'opd' | 'today' | 'tele' | 'top'
  >('all');
  const [profileDoctor, setProfileDoctor] = useState<DoctorItem | null>(null);

  const doctorsForSpecialty = useMemo(() => {
    const exact = DOCTORS_LIST.filter(
      (d) =>
        d.specialty.toLowerCase() === specialty.toLowerCase() ||
        specialty.toLowerCase().includes(d.specialty.toLowerCase())
    );
    if (exact.length > 0) return exact;

    // Generate two realistic senior consultants for any of the 16 specialties
    const cleanSpec = specialty.replace(/\s*\(.*?\)/g, '');
    return [
      {
        id: `doc-${cleanSpec.toLowerCase()}-1`,
        name: `Dr. Subhojit Mukherjee`,
        specialty: cleanSpec,
        title: `Sr. Consultant, ${cleanSpec}`,
        experienceYears: 19,
        rating: 4.9,
        reviewCount: '310+',
        opdFee: 1100,
        teleFee: 900,
        nextSlotLabel: 'Today, 04:30 PM',
        availableToday: true,
        topRated: true,
        location: 'Room 212, Tower B',
        campus: 'Alipore',
        photoUrl: STITCH_IMAGES.drAtul,
        qualifications: `MD, DM / MCh (${cleanSpec})`,
        languages: ['English', 'Bengali', 'Hindi'],
        bio: `Lead specialist in ${cleanSpec} at Woodlands Multispeciality Hospital with over 19 years of clinical excellence.`,
        modes: ['opd', 'tele'] as ConsultationMode[],
      },
      {
        id: `doc-${cleanSpec.toLowerCase()}-2`,
        name: `Dr. Anindita Sen`,
        specialty: cleanSpec,
        title: `Consultant, ${cleanSpec}`,
        experienceYears: 14,
        rating: 4.8,
        reviewCount: '240+',
        opdFee: 950,
        teleFee: 800,
        nextSlotLabel: 'Tomorrow, 10:00 AM',
        availableToday: false,
        topRated: true,
        location: 'Room 106, Tower A',
        campus: 'Alipore',
        photoUrl: STITCH_IMAGES.drMeenakshi,
        qualifications: `MBBS, MS / DNB (${cleanSpec})`,
        languages: ['English', 'Bengali', 'Hindi'],
        bio: `Specializes in evidence-based outpatient and teleconsultation care in ${cleanSpec}.`,
        modes: ['opd', 'tele'] as ConsultationMode[],
      },
    ];
  }, [specialty]);

  const filteredDoctors = useMemo(() => {
    const term = search.trim().toLowerCase();
    return doctorsForSpecialty.filter((doc) => {
      if (
        term &&
        !doc.name.toLowerCase().includes(term) &&
        !doc.title.toLowerCase().includes(term) &&
        !doc.specialty.toLowerCase().includes(term)
      ) {
        return false;
      }
      if (activeFilter === 'today' && !doc.availableToday) return false;
      if (activeFilter === 'top' && doc.rating < 4.85) return false;
      if (activeFilter === 'opd' && !doc.modes.includes('opd')) return false;
      if (activeFilter === 'tele' && !doc.modes.includes('tele')) return false;
      return true;
    });
  }, [doctorsForSpecialty, search, activeFilter]);

  const filterChips = [
    { id: 'all', label: 'All Doctors', icon: 'medical_services', color: 'text-[#046C4E]' },
    { id: 'opd', label: 'OPD Visit', icon: 'domain', color: 'text-[#1D63B8]' },
    { id: 'today', label: 'Available Today', icon: 'ecg_heart', color: 'text-[#D93025]' },
    { id: 'tele', label: 'Teleconsult', icon: 'videocam', color: 'text-[#4F46E5]' },
    { id: 'top', label: 'Top Rated', icon: 'hotel_class', color: 'text-[#D97706]' },
  ] as const;

  return (
    <div className="min-h-screen bg-[#f5faff] text-[#031e2b] flex flex-col">
      <BookingHeader title="Appointment Details" patient={patient} onBack={onBack} />

      <main className="flex-1 w-full max-w-5xl mx-auto pb-10">
        <div className="px-5 pt-3 pb-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-semibold text-[#031e2b]">Select Doctor</span>
            <span className="text-[11px] font-semibold text-[#50625e] bg-[#e9f5ff] px-2.5 py-1 rounded-full">
              {campus.split(',')[0]}
            </span>
          </div>

          {/* Specialty Context Banner */}
          <div className="bg-white rounded-xl px-3 py-2 shadow-sm ring-1 ring-[#bec9c6]/30 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="relative flex items-center justify-center shrink-0">
                <div className="w-9 h-9 rounded-xl bg-[#EBF3FC] text-[#00524c] flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[20px] text-[#125db2]">cardiology</span>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-[#127A48] rounded-full ring-2 ring-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-[14px] text-[#031e2b] font-bold leading-tight truncate">
                  {specialty}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onChangeSpecialty}
              className="shrink-0 h-7 px-2.5 rounded-full bg-[#e9f5ff] hover:bg-[#EBF3FC] text-[#125db2] text-[11px] font-semibold flex items-center gap-1 active:scale-95 transition-all shadow-xs cursor-pointer"
            >
              <span>Change</span>
              <span className="material-symbols-outlined text-[14px]">sync_alt</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative flex items-center w-full mt-1">
            <span className="material-symbols-outlined absolute left-3.5 text-[#546882] pointer-events-none text-[20px]">
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by doctor name, specialty, symptom..."
              className="w-full h-[50px] bg-white rounded-xl pl-10 pr-12 text-[14px] text-[#031e2b] placeholder:text-[#546882] outline-none shadow-sm focus:ring-2 focus:ring-[#125db2]/25 transition-all"
            />
            <button
              type="button"
              aria-label="Reset filters"
              onClick={() => {
                setSearch('');
                setActiveFilter('all');
              }}
              className="absolute right-2.5 w-8 h-8 rounded-lg bg-[#e9f5ff] flex items-center justify-center text-[#031e2b] active:scale-90 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs Bar matching Book Test & Packages, Vital Tracker, Bills & Medical Records */}
        <div className="px-4 pt-2 bg-gradient-to-r from-[#EEF4FB] via-[#F1F3FC] to-[#FCEEEB]">
          <div className="flex items-stretch gap-1 overflow-x-auto no-scrollbar">
            {filterChips.map((chip) => {
              const active = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveFilter(chip.id)}
                  className={`relative flex-1 min-w-[78px] pt-2.5 pb-2 px-1.5 flex flex-col items-center justify-center gap-1 rounded-t-2xl transition-all cursor-pointer ${
                    active
                      ? 'bg-white shadow-[0_-2px_10px_rgba(11,43,78,0.04)]'
                      : 'bg-transparent hover:bg-white/40'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[20px] ${chip.color}`}>
                    {chip.icon}
                  </span>
                  <span
                    className={`text-[11px] leading-tight whitespace-nowrap text-center ${
                      active ? 'font-bold text-[#0D1B2A]' : 'font-medium text-[#475569]'
                    }`}
                  >
                    {chip.label}
                  </span>
                  <span
                    className={`h-[2.5px] w-5 rounded-full mt-0.5 transition-opacity ${
                      active ? 'bg-[#D93025] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Doctors List */}
        <div className="px-5 mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl p-4 shadow-[0_1px_8px_rgba(0,0,0,0.04)] ring-1 ring-[#bec9c6]/30 flex flex-col justify-between gap-3.5 transition-all hover:shadow-md"
            >
              <div className="flex items-start gap-3.5">
                <div className="relative shrink-0">
                  <SafeImage
                    src={doc.photoUrl}
                    alt={doc.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#d2ecfd]"
                  />
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#127A48] text-white rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
                    <span className="material-symbols-outlined text-[13px]">verified</span>
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-[16px] text-[#031e2b] font-bold truncate leading-tight">
                    {doc.name}
                  </h3>
                  <p className="text-[12px] text-[#546882] truncate mt-0.5">{doc.title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="inline-flex items-center text-[11px] text-[#125db2] bg-[#e9f5ff] px-2 py-0.5 rounded-full font-medium tabular-nums">
                      {doc.experienceYears}+ yrs exp
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[11px] text-amber-500 font-semibold tabular-nums">
                      <span className="material-symbols-outlined material-symbols-filled text-[13px]">
                        star
                      </span>
                      {doc.rating} ({doc.reviewCount})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 bg-[#e9f5ff] text-[#031e2b] ring-1 ring-[#bec9c6]/30 px-2.5 py-0.5 rounded-full text-[11px] font-medium shadow-xs">
                      <span className="material-symbols-outlined text-[13px] text-[#125db2]">domain</span>
                      OPD Visit
                    </span>
                    <span className="inline-flex items-center gap-1 bg-[#EBF3FC] text-[#00524c] ring-1 ring-[#bec9c6]/30 px-2.5 py-0.5 rounded-full text-[11px] font-medium shadow-xs">
                      <span className="material-symbols-outlined text-[13px] text-[#125db2]">videocam</span>
                      Video Consult
                    </span>
                  </div>
                </div>
              </div>

              {/* Slot & Fee Bar */}
              <div className="bg-[#e9f5ff]/70 rounded-xl p-2.5 flex items-center justify-between gap-2 ring-1 ring-[#bec9c6]/30">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-xs shrink-0 ${
                      doc.availableToday ? 'text-[#127A48]' : 'text-[#125db2]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {doc.availableToday ? 'event_available' : 'schedule'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12px] text-[#031e2b] font-bold truncate">
                        {doc.nextSlotLabel}
                      </span>
                      {doc.availableToday && (
                        <span className="text-[10px] bg-[#127A48] text-white px-1.5 py-0.5 rounded-full leading-none font-semibold">
                          Earliest
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#546882] truncate mt-0.5">
                      {doc.location} • {doc.campus}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0 pl-2">
                  <span className="text-[10px] text-[#546882] uppercase tracking-wider block">
                    Consultation
                  </span>
                  <span className="text-[16px] text-[#00524c] font-bold leading-none tabular-nums">
                    ₹{doc.opdFee.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-5 gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setProfileDoctor(doc)}
                  className="col-span-2 h-10 bg-[#e9f5ff] hover:bg-[#d2ecfd] text-[#031e2b] text-[13px] font-semibold rounded-xl flex items-center justify-center active:scale-95 transition-all cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectDoctor(doc, activeFilter === 'tele' ? 'tele' : 'opd')
                  }
                  className="col-span-3 h-10 bg-[#086c65] hover:bg-[#125db2] text-white text-[13px] font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <span>Book Slot</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="mx-5 mt-4 bg-white rounded-2xl p-6 text-center shadow-sm">
            <p className="text-[15px] font-bold text-[#031e2b]">No matching doctors found</p>
            <p className="text-[13px] text-[#546882] mt-1">
              Try clearing your filter chips or searching a different name.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveFilter('all');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#00524c] text-white text-[13px] font-semibold cursor-pointer"
            >
              Show All Doctors
            </button>
          </div>
        )}
      </main>

      {/* Doctor Profile Modal */}
      {profileDoctor && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#001630]/50 backdrop-blur-sm p-0 sm:p-4">
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#D8E3EF]">
              <div className="flex items-center gap-3">
                <SafeImage
                  src={profileDoctor.photoUrl}
                  alt={profileDoctor.name}
                  className="w-16 h-16 rounded-2xl object-cover"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="text-[16px] font-bold text-[#001630]">{profileDoctor.name}</h3>
                    <span className="material-symbols-outlined material-symbols-filled text-[#125db2] text-[16px]">
                      verified
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#546882]">{profileDoctor.title}</p>
                  <p className="text-[11.5px] text-[#125db2] font-semibold mt-0.5">
                    {profileDoctor.qualifications}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileDoctor(null)}
                className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="py-4 space-y-3 text-[13px] text-[#43474e]">
              <p className="leading-relaxed">{profileDoctor.bio}</p>
              <div className="grid grid-cols-2 gap-2.5 bg-[#F5F8FC] rounded-xl p-3">
                <div>
                  <span className="text-[11px] text-[#546882] block">Languages</span>
                  <span className="font-semibold text-[#001630]">
                    {profileDoctor.languages.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-[#546882] block">Location</span>
                  <span className="font-semibold text-[#001630]">{profileDoctor.location}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const doc = profileDoctor;
                setProfileDoctor(null);
                onSelectDoctor(doc, 'opd');
              }}
              className="w-full h-11 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white font-semibold text-[14px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book Appointment (₹{profileDoctor.opdFee.toLocaleString('en-IN')})</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 3. Book Appointment Slot Selection Screen */
export function BookAppointmentScreen({
  isGuest = false,
  doctor,
  patient,
  allPatients,
  onSwitchPatient,
  onManageFamilyMembers,
  onPromptLogin,
  initialMode,
  walletBalance,
  campus,
  onBack,
  onConfirmBooking,
  onNotify,
}: {
  isGuest?: boolean;
  doctor: DoctorItem;
  patient: PatientProfile;
  allPatients: PatientProfile[];
  onSwitchPatient: (id: string) => void;
  onManageFamilyMembers: () => void;
  onPromptLogin: (title: string, message: string) => void;
  initialMode: ConsultationMode;
  walletBalance: number;
  campus: string;
  onBack: () => void;
  onConfirmBooking: (details: {
    mode: ConsultationMode;
    dateLabel: string;
    longDateLabel: string;
    timeSlot: string;
    symptoms: string[];
    notes: string;
    useWallet: boolean;
    fee: number;
  }) => void;
  onNotify: (msg: string) => void;
}) {
  const [mode, setMode] = useState<ConsultationMode>(initialMode);
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState('04:30 PM');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Chest Discomfort / Pain']);
  const [notes, setNotes] = useState('');
  const [useWallet, setUseWallet] = useState(true);
  const [showPatientModal, setShowPatientModal] = useState(false);

  const fee = mode === 'opd' ? doctor.opdFee : doctor.teleFee;
  const activeDate = DATE_OPTIONS[selectedDateIdx];
  const morningSlots = TIME_SLOTS.filter((s) => s.session === 'morning');
  const eveningSlots = TIME_SLOTS.filter((s) => s.session === 'evening');

  const toggleSymptom = (sym: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((item) => item !== sym) : [...prev, sym]
    );
  };

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] flex flex-col pb-32">
      <BookingHeader
        title="Book Appointment"
        patient={patient}
        onBack={onBack}
        showHospitalIcon
        onHospitalInfo={() =>
          onNotify(`${campus} • ${doctor.location} • 24×7 Emergency Support: 1066`)
        }
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 pt-4 flex flex-col gap-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Doctor Summary, Patient, Type, Date, Slots */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* 1. Doctor Summary Card */}
            <section className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-[#D8E3EF]/80 flex flex-col gap-3.5">
              <div className="flex items-start gap-3.5">
                <div className="relative shrink-0">
                  <SafeImage
                    src={doctor.photoUrl}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#dde9ff]"
                  />
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#127A48] text-white rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
                    <span className="material-symbols-outlined text-[13px]">verified</span>
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-[16px] text-[#0b1c31] font-bold truncate leading-tight">
                    {doctor.name}
                  </h2>
                  <p className="text-[12px] text-[#546882] truncate mt-0.5">{doctor.title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="inline-flex items-center text-[11px] text-[#125db2] bg-[#eff3ff] px-2 py-0.5 rounded-full font-medium tabular-nums">
                      {doctor.experienceYears}+ yrs exp
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[11px] text-amber-500 font-semibold tabular-nums">
                      <span className="material-symbols-outlined material-symbols-filled text-[13px]">
                        star
                      </span>
                      {doctor.rating} ({doctor.reviewCount})
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#EBF3FC]/60 text-[#546882] ring-1 ring-[#D8E3EF]">
                <span className="material-symbols-outlined text-[18px] text-[#125db2] shrink-0">
                  location_on
                </span>
                <p className="text-[13px] text-[#43474e] truncate">
                  <span className="font-semibold text-[#0b1c31]">Woodlands Hospital:</span>{' '}
                  {doctor.location} • {doctor.campus} Campus
                </p>
              </div>
            </section>

            {/* 2. Patient Selector */}
            <section className="bg-white rounded-2xl p-3.5 shadow-sm ring-1 ring-[#D8E3EF]/80 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-wider text-[#546882] font-semibold">
                  Booking Patient
                </span>
                {isGuest ? (
                  <button
                    type="button"
                    onClick={() =>
                      onPromptLogin(
                        'Sign In to Select Patient',
                        'Log in or register to link your UHID and choose who this appointment is for.'
                      )
                    }
                    className="text-[#125db2] text-[12px] font-semibold flex items-center gap-0.5 hover:underline active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]">login</span>
                    Sign In
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowPatientModal(true)}
                    className="text-[#125db2] text-[12px] font-semibold flex items-center gap-0.5 hover:underline active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]">swap_horiz</span>
                    Switch / Add
                  </button>
                )}
              </div>
              <div className="bg-[#F5F8FC] rounded-xl px-3 py-2 flex items-center justify-between gap-2.5 ring-1 ring-[#D8E3EF]/60">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#d4e3ff] flex items-center justify-center text-[#0b2b4e] shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      {isGuest ? 'person_outline' : 'person'}
                    </span>
                  </div>
                  <div className="min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] text-[#0b1c31] font-semibold truncate leading-tight">
                        {isGuest ? 'Guest Visitor' : patient.name}
                      </span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 font-medium ${
                          isGuest
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-[#EBF3FC] text-[#125db2]'
                        }`}
                      >
                        {isGuest ? 'Guest' : patient.relation}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#546882] truncate leading-tight mt-0.5 font-mono">
                      {isGuest
                        ? 'Login required to generate hospital OPD token'
                        : `UHID: ${patient.uhid} • ${patient.age} Yrs / ${patient.gender}`}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 2.5 Consultation Type Selector */}
            <section className="bg-white rounded-2xl p-3.5 shadow-sm ring-1 ring-[#D8E3EF]/80 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#125db2] text-[18px]">stethoscope</span>
                  <h3 className="text-[13px] text-[#0b1c31] font-semibold">Consultation Type</h3>
                </div>
                <span className="text-[#125db2] text-[11px] bg-[#EBF3FC] px-2 py-0.5 rounded-full font-medium">
                  2 Options
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode('opd')}
                  className={`p-2.5 rounded-xl flex items-center justify-between gap-2 transition-all active:scale-[0.98] cursor-pointer ${
                    mode === 'opd'
                      ? 'bg-[#EBF3FC]/70 ring-2 ring-[#125db2]'
                      : 'bg-[#F5F8FC] ring-1 ring-[#D8E3EF]/80 hover:bg-[#eff3ff]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        mode === 'opd'
                          ? 'bg-[#0b2b4e] text-white'
                          : 'bg-[#e6eeff] text-[#125db2]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">domain</span>
                    </div>
                    <div className="min-w-0 flex flex-col text-left leading-tight">
                      <span className="text-[13px] text-[#0b1c31] font-bold truncate">OPD Visit</span>
                      <span className="text-[11px] text-[#001630] font-bold tabular-nums">
                        ₹{doctor.opdFee.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  {mode === 'opd' && (
                    <span className="material-symbols-outlined text-[#125db2] text-[18px] shrink-0">
                      check_circle
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMode('tele')}
                  className={`p-2.5 rounded-xl flex items-center justify-between gap-2 transition-all active:scale-[0.98] cursor-pointer ${
                    mode === 'tele'
                      ? 'bg-[#EBF3FC]/70 ring-2 ring-[#125db2]'
                      : 'bg-[#F5F8FC] ring-1 ring-[#D8E3EF]/80 hover:bg-[#eff3ff]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        mode === 'tele'
                          ? 'bg-[#0b2b4e] text-white'
                          : 'bg-[#e6eeff] text-[#125db2]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">videocam</span>
                    </div>
                    <div className="min-w-0 flex flex-col text-left leading-tight">
                      <span className="text-[13px] text-[#0b1c31] font-bold truncate">Video Consult</span>
                      <span className="text-[11px] text-[#125db2] font-bold tabular-nums">
                        ₹{doctor.teleFee.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  {mode === 'tele' && (
                    <span className="material-symbols-outlined text-[#125db2] text-[18px] shrink-0">
                      check_circle
                    </span>
                  )}
                </button>
              </div>
            </section>

            {/* 3. Select Date */}
            <section className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#001630] text-[20px]">
                    calendar_month
                  </span>
                  <h3 className="text-[16px] text-[#0b1c31] font-semibold">Select Date</h3>
                </div>
                <div className="flex items-center gap-1 text-[#125db2] text-[13px] font-semibold bg-white px-3 py-1 rounded-full shadow-xs">
                  <span>October 2024</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
                </div>
              </div>

              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {DATE_OPTIONS.map((d, idx) => {
                  const active = idx === selectedDateIdx;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDateIdx(idx)}
                      className={`shrink-0 w-[68px] py-2.5 px-3 rounded-xl flex flex-col items-center justify-center transition-all active:scale-95 cursor-pointer ${
                        active
                          ? 'bg-[#0b2b4e] text-white shadow-sm'
                          : 'bg-white text-[#0b1c31] shadow-xs ring-1 ring-[#D8E3EF]/80 hover:bg-[#eff3ff]'
                      }`}
                    >
                      <span
                        className={`text-[10px] uppercase tracking-wide leading-tight font-bold ${
                          active ? 'opacity-85' : 'text-[#546882]'
                        }`}
                      >
                        {d.dayLabel}
                      </span>
                      <span className="text-[18px] font-bold leading-tight mt-0.5 tabular-nums">
                        {d.dateNum}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Available Time Slots */}
            <section className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-[#D8E3EF]/80 flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="material-symbols-outlined text-[#125db2] text-[20px] shrink-0">
                    schedule
                  </span>
                  <h3 className="text-[16px] text-[#0b1c31] font-semibold truncate">Available Slots</h3>
                </div>
                <span className="text-[#546882] text-[11px] font-bold bg-[#eff3ff] px-2.5 py-0.5 rounded-full shrink-0">
                  10 min slots
                </span>
              </div>

              {/* Morning Session */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-amber-500 text-[16px]">
                      light_mode
                    </span>
                    <span className="text-[13px] text-[#0b1c31] font-semibold">Morning Session</span>
                  </div>
                  <span className="text-[#546882] text-[11px] font-semibold">09:30 AM – 10:30 AM</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {morningSlots.map((slot) => {
                    if (slot.status === 'booked') {
                      return (
                        <div
                          key={slot.time}
                          className="py-2 px-2.5 rounded-xl bg-[#eff3ff]/70 text-[#546882]/60 flex flex-col items-center text-center opacity-60 cursor-not-allowed ring-1 ring-[#D8E3EF]/40"
                        >
                          <span className="text-[13px] font-semibold line-through tabular-nums">
                            {slot.time}
                          </span>
                          <span className="text-[10px] font-bold text-[#C5221F] mt-0.5">Booked</span>
                        </div>
                      );
                    }
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`relative py-2 px-2.5 rounded-xl flex flex-col items-center text-center transition-all active:scale-95 cursor-pointer ${
                          isSelected
                            ? 'bg-[#0b2b4e] text-white ring-2 ring-[#125db2] shadow-sm'
                            : 'bg-[#F5F8FC] text-[#0b1c31] ring-1 ring-[#D8E3EF]/60 hover:bg-[#eff3ff]'
                        }`}
                      >
                        <span className="text-[13px] font-semibold flex items-center gap-0.5 tabular-nums">
                          {isSelected && (
                            <span className="material-symbols-outlined text-[13px]">check_circle</span>
                          )}
                          {slot.time}
                        </span>
                        {isSelected ? (
                          <span className="text-[10px] font-bold text-[#d6e3ff] mt-0.5">Selected</span>
                        ) : slot.status === 'fast-filling' ? (
                          <span className="text-[10px] font-bold text-[#B45309] mt-0.5 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                            Fast Filling
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-[#127A48] mt-0.5 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#127A48]" />
                            Available
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Afternoon & Evening Session */}
              <div className="flex flex-col gap-2 pt-2 border-t border-[#D8E3EF]/70">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[#125db2] text-[16px]">
                      wb_twilight
                    </span>
                    <span className="text-[13px] text-[#0b1c31] font-semibold">
                      Afternoon &amp; Evening
                    </span>
                  </div>
                  <span className="text-[#546882] text-[11px] font-semibold">04:30 PM – 05:30 PM</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {eveningSlots.map((slot) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`relative py-2 px-2.5 rounded-xl flex flex-col items-center text-center transition-all active:scale-95 cursor-pointer ${
                          isSelected
                            ? 'bg-[#0b2b4e] text-white ring-2 ring-[#125db2] shadow-sm'
                            : 'bg-[#F5F8FC] text-[#0b1c31] ring-1 ring-[#D8E3EF]/60 hover:bg-[#eff3ff]'
                        }`}
                      >
                        {slot.status === 'recommended' && (
                          <span className="absolute -top-2 bg-[#125db2] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                            Rec
                          </span>
                        )}
                        <span className="text-[13px] font-semibold flex items-center gap-0.5 tabular-nums">
                          {isSelected && (
                            <span className="material-symbols-outlined text-[13px]">check_circle</span>
                          )}
                          {slot.time}
                        </span>
                        {isSelected ? (
                          <span className="text-[10px] font-bold text-[#d6e3ff] mt-0.5">Selected</span>
                        ) : slot.status === 'fast-filling' ? (
                          <span className="text-[10px] font-bold text-[#B45309] mt-0.5 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                            Fast Filling
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-[#127A48] mt-0.5 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#127A48]" />
                            Available
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Reason for Visit + Payment Summary */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* 5. Reason for Visit */}
            <section className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[16px] text-[#0b1c31] font-semibold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#125db2] text-[20px]">ecg_heart</span>
                  Reason for Visit
                </h3>
                <span className="text-[#546882] text-[11px] font-bold">Optional</span>
              </div>
              <p className="text-[#546882] text-[13px] mb-3">
                Select symptoms or type brief note for {doctor.name.split(' ').slice(0, 2).join(' ')}:
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                {SYMPTOM_PRESETS.map((sym) => {
                  const active = selectedSymptoms.includes(sym);
                  return (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => toggleSymptom(sym)}
                      className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0b2b4e] text-white'
                          : 'bg-[#eff3ff] text-[#43474e] hover:bg-[#e6eeff]'
                      }`}
                    >
                      {sym}
                    </button>
                  );
                })}
              </div>
              <div className="relative">
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add symptoms, ongoing medications, or previous notes..."
                  className="w-full rounded-xl bg-[#F5F8FC] p-3 text-[#0b1c31] text-[14px] placeholder:text-[#546882] placeholder:text-[13px] focus:outline-none focus:ring-2 focus:ring-[#125db2]/40 resize-none"
                />
                <span className="material-symbols-outlined text-[#546882] absolute right-3 bottom-3 text-[18px]">
                  edit_note
                </span>
              </div>
            </section>

            {/* 6. Payment Summary */}
            <section className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="text-[16px] text-[#0b1c31] font-semibold mb-3 flex items-center justify-between">
                <span>Payment Summary</span>
                <span className="text-[#127A48] text-[12px] font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">lock</span> 100% Secure
                </span>
              </h3>
              <div className="flex flex-col gap-2 text-[14px]">
                <div className="flex justify-between items-center text-[#546882]">
                  <span>
                    {doctor.specialty} {mode === 'opd' ? 'OPD Consultation' : 'Video Consult'}
                  </span>
                  <span className="text-[#0b1c31] font-medium tabular-nums">
                    ₹{fee.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[#546882]">
                  <span>Hospital Token &amp; Admin Fee</span>
                  <span className="text-[#127A48] font-medium">FREE</span>
                </div>
                <div className="flex justify-between items-center text-[#546882]">
                  <span>Taxes (GST 0% on Medical Care)</span>
                  <span className="text-[#0b1c31] font-medium tabular-nums">₹0</span>
                </div>
                <div className="mt-2 pt-2.5 border-t border-dashed border-[#D8E3EF] flex justify-between items-center">
                  <div>
                    <span className="text-[16px] text-[#0b1c31] font-bold">Total Amount</span>
                    <p className="text-[11px] font-bold text-[#546882]">
                      Inclusive of all medical charges
                    </p>
                  </div>
                  <span className="text-[20px] text-[#125db2] font-bold tabular-nums">
                    ₹{fee.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* WalleTree 1-Tap Auto Debit Banner OR Guest Sign-in Banner */}
              {isGuest ? (
                <div className="mt-4 bg-[#EBF3FC] rounded-xl p-3 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-[#001630] text-white flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[17px]">lock</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#001630]">Sign In to Confirm Slot</p>
                      <p className="text-[11.5px] text-[#546882]">
                        Login via OTP or mPIN to pay via WalleTree, UPI, or Card.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <label className="mt-4 bg-[#EBF3FC] rounded-xl p-3 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-[#125db2] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <span className="material-symbols-outlined text-[18px]">
                        account_balance_wallet
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[14px] text-[#001630] font-bold">WalleTree Active</span>
                        <span className="bg-[#127A48]/15 text-[#127A48] text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                          1-Tap Debit
                        </span>
                      </div>
                      <p className="text-[13px] text-[#546882] truncate tabular-nums">
                        Bal: ₹{walletBalance.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={useWallet}
                    onChange={(e) => setUseWallet(e.target.checked)}
                    className="w-5 h-5 accent-[#001630] rounded cursor-pointer"
                  />
                </label>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* 7. Sticky Bottom Booking Confirmation Bar */}
      <aside className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_24px_rgba(11,43,78,0.12)] px-5 py-3 z-40">
        <div className="max-w-3xl mx-auto flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex flex-col justify-center">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[22px] text-[#0b1c31] font-bold tracking-tight tabular-nums">
                  ₹{fee.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-[#546882] font-medium">all inclusive</span>
              </div>
              <p className="text-[12px] text-[#125db2] font-semibold truncate mt-0.5">
                {activeDate.fullLabel}, {selectedSlot} •{' '}
                {mode === 'opd' ? doctor.location.split(',')[0] : 'Video Call'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onConfirmBooking({
                  mode,
                  dateLabel: activeDate.fullLabel,
                  longDateLabel: activeDate.longLabel,
                  timeSlot: selectedSlot,
                  symptoms: selectedSymptoms,
                  notes,
                  useWallet,
                  fee,
                })
              }
              className="h-12 px-6 rounded-full bg-[#0b2b4e] hover:bg-[#125db2] text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <span>{isGuest ? 'Sign In & Confirm' : 'Confirm & Pay'}</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[#546882] text-[11px] font-semibold">
            <span className="material-symbols-outlined text-[13px] text-[#127A48]">verified_user</span>
            <span className="truncate">Instant SMS confirmation &amp; ABDM sync</span>
          </div>
        </div>
      </aside>

      {/* Switch / Add Patient Modal */}
      {showPatientModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#001630]/45 backdrop-blur-sm p-0 sm:p-4">
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#D8E3EF]">
              <h3 className="text-[16px] font-bold text-[#001630]">Select Patient</h3>
              <button
                type="button"
                onClick={() => setShowPatientModal(false)}
                className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="space-y-2 my-3 max-h-72 overflow-y-auto">
              {allPatients.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSwitchPatient(p.id);
                    setShowPatientModal(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl border flex items-center justify-between cursor-pointer ${
                    p.id === patient.id
                      ? 'bg-[#EBF3FC] border-[#125db2]'
                      : 'bg-white border-[#D8E3EF]'
                  }`}
                >
                  <div>
                    <p className="text-[14px] font-bold text-[#001630]">
                      {p.name}{' '}
                      <span className="text-[11px] font-semibold text-[#125db2]">({p.relation})</span>
                    </p>
                    <p className="text-[11.5px] text-[#546882] font-mono">UHID: {p.uhid}</p>
                  </div>
                  {p.id === patient.id && (
                    <span className="material-symbols-outlined material-symbols-filled text-[#125db2]">
                      check_circle
                    </span>
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowPatientModal(false);
                onManageFamilyMembers();
              }}
              className="w-full h-11 rounded-xl bg-[#eff3ff] hover:bg-[#dde9ff] text-[#125db2] font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-colors active:scale-[0.99] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              <span>Add New Member</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 4. Booking Confirmed Screen */
export function BookingConfirmedScreen({
  appointment,
  walletBalance,
  onNavigate,
  onNotify,
}: {
  appointment: AppointmentRecord;
  walletBalance: number;
  onNavigate: (screen: AppScreen) => void;
  onNotify: (msg: string) => void;
}) {
  const handleSavePass = () => {
    const content = [
      'WOODLANDS MULTISPECIALITY HOSPITAL - DIGITAL OPD E-TOKEN',
      `Ref: ${appointment.ref}`,
      `Queue Token: ${appointment.tokenNumber}`,
      `Doctor: ${appointment.doctor.name} (${appointment.doctor.title})`,
      `Patient: ${appointment.patient.name} (UHID: ${appointment.patient.uhid})`,
      `Date & Time: ${appointment.dateLabel} at ${appointment.timeSlot}`,
      `Location: ${appointment.mode === 'opd' ? `${appointment.doctor.location}, ${appointment.doctor.campus}` : 'Video Teleconsultation'}`,
      `Paid: ₹${appointment.feePaid.toLocaleString('en-IN')} (${appointment.txnId})`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${appointment.ref}-OPD-Pass.txt`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify('Hospital token slip downloaded');
  };

  const handleAddCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:Woodlands OPD - ${appointment.doctor.name}`,
      `DESCRIPTION:Token ${appointment.tokenNumber} | Ref ${appointment.ref} | Patient ${appointment.patient.name}`,
      `LOCATION:Woodlands Hospital, ${appointment.doctor.location}, Alipore`,
      'DTSTART:20241024T110000Z',
      'DTEND:20241024T113000Z',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${appointment.ref}.ics`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify(`Event added: ${appointment.doctor.name} (${appointment.timeSlot})`);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] text-[#0b1c31] flex flex-col">
      <header className="sticky top-0 inset-x-0 z-40 bg-[#f9f9ff]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-5xl mx-auto h-16 px-5 flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="Return to Home"
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 -ml-1.5 flex items-center justify-center rounded-full text-[#001630] hover:bg-[#EBF3FC] active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
          <h1 className="flex-1 text-center text-[18px] font-semibold text-[#001630] tracking-tight truncate">
            Booking Confirmed
          </h1>
          <div className="w-8 h-8 rounded-full bg-[#001630] flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-white text-[18px]">person</span>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 pt-4 pb-10">
        {/* Success Celebration Banner */}
        <section className="flex flex-col items-center text-center pt-2 pb-6">
          <div className="relative flex items-center justify-center w-20 h-20 mb-3.5">
            <div className="absolute inset-0 rounded-full bg-[#127A48]/10 animate-ping opacity-75" />
            <div className="absolute -inset-2 rounded-full bg-[#127A48]/15 blur-sm" />
            <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-[#127A48] text-white shadow-lg shadow-[#127A48]/30">
              <span className="material-symbols-outlined material-symbols-filled text-[34px]">
                check
              </span>
            </div>
            <div className="absolute -bottom-1 -right-1 z-20 flex items-center justify-center w-7 h-7 rounded-full bg-white shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-[#125db2]">
                verified
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#127A48]/10 text-[#127A48] text-[12px] font-semibold mb-2 tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-[#127A48] animate-pulse" />
            Payment Successful • ₹{appointment.feePaid.toLocaleString('en-IN')} Verified
          </span>
          <h2 className="text-[26px] font-bold text-[#001630] tracking-tight">
            Appointment Confirmed!
          </h2>
          <p className="text-[13px] text-[#546882] mt-1 max-w-[340px]">
            Your {appointment.mode === 'opd' ? 'OPD consultation' : 'video consultation'} slot has
            been reserved. Digital token and visit pass sent via WhatsApp &amp; SMS.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Boarding Pass Style Digital Hospital OPD Pass */}
          <section className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-md">
              <div className="p-4 bg-[#001630] text-white">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px] text-white">
                        local_hospital
                      </span>
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold leading-tight tracking-tight">
                        Woodlands Hospital
                      </p>
                      <p className="text-[11px] font-bold text-white/75">
                        Alipore Campus • {appointment.mode === 'opd' ? 'OPD E-Token' : 'Teleconsult Pass'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#127A48] text-white text-[11px] font-bold tracking-wide uppercase">
                    {appointment.status}
                  </span>
                </div>

                <div className="flex items-end justify-between mt-3 bg-white/10 rounded-xl px-3 py-2.5">
                  <div>
                    <p className="text-[11px] text-white/75 uppercase tracking-wider font-bold">
                      Queue Token
                    </p>
                    <p className="text-[26px] font-bold tracking-tight text-white tabular-nums">
                      {appointment.tokenNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold px-2.5 py-1 rounded-full bg-[#6ea6ff]/25 text-white">
                      <span className="material-symbols-outlined text-[14px]">groups</span>
                      Est. Queue: {appointment.queueAhead} Ahead
                    </span>
                    <p className="text-[11px] text-white/75 mt-1 font-mono">Ref: {appointment.ref}</p>
                  </div>
                </div>
              </div>

              {/* Ticket Notch Divider */}
              <div className="relative flex items-center bg-white py-1">
                <div className="w-3.5 h-7 rounded-r-full bg-[#F5F8FC] -ml-1" />
                <div className="flex-1 border-t-2 border-dashed border-[#D8E3EF] mx-2" />
                <div className="w-3.5 h-7 rounded-l-full bg-[#F5F8FC] -mr-1" />
              </div>

              {/* Doctor & Patient Details */}
              <div className="px-4 pb-4 bg-white">
                <div className="flex items-start gap-3 pt-1 pb-3">
                  <SafeImage
                    src={
                      appointment.doctor.id === 'dr-atul'
                        ? STITCH_IMAGES.drAtulConfirmed
                        : appointment.doctor.photoUrl
                    }
                    alt={appointment.doctor.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="text-[16px] text-[#001630] font-semibold truncate">
                        {appointment.doctor.name}
                      </p>
                      <span className="material-symbols-outlined material-symbols-filled text-[#125db2] text-[16px]">
                        verified
                      </span>
                    </div>
                    <p className="text-[13px] text-[#546882] truncate">{appointment.doctor.title}</p>
                    <div className="flex items-center gap-1.5 mt-1 text-[12px] text-[#001630] font-medium">
                      <span className="material-symbols-outlined text-[15px] text-[#125db2]">
                        {appointment.mode === 'opd' ? 'meeting_room' : 'videocam'}
                      </span>
                      <span>
                        {appointment.mode === 'opd'
                          ? `${appointment.doctor.location} (${appointment.doctor.campus})`
                          : 'HD Video Teleconsult Link Ready'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#eff3ff] mb-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#546882] uppercase">Consultation Date</p>
                    <p className="text-[14px] text-[#001630] font-semibold mt-0.5">
                      {appointment.dateLabel}
                    </p>
                    <span className="text-[11px] text-[#125db2] font-medium">Scheduled</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#546882] uppercase">Time Slot</p>
                    <p className="text-[14px] text-[#001630] font-semibold mt-0.5 tabular-nums">
                      {appointment.timeSlot}
                    </p>
                    <span className="text-[11px] text-[#546882]">
                      {appointment.timeSlot.includes('AM') ? 'Morning Session' : 'Evening Session'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#EBF3FC] mb-3.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-[#001630] flex items-center justify-center text-white shrink-0">
                      <span className="material-symbols-outlined text-[16px]">person</span>
                    </div>
                    <div className="truncate">
                      <p className="text-[14px] text-[#001630] font-semibold truncate">
                        {appointment.patient.name}
                      </p>
                      <p className="text-[11px] text-[#546882]">
                        UHID:{' '}
                        <span className="font-medium text-[#001630] font-mono">
                          {appointment.patient.uhid}
                        </span>{' '}
                        • {appointment.patient.relation}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] px-2 py-0.5 rounded-full bg-[#001630]/10 text-[#001630] font-semibold">
                    {appointment.mode === 'opd' ? 'OPD Visit' : 'Video Consult'}
                  </span>
                </div>

                {/* Scannable Hospital Kiosk QR */}
                <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#eff3ff]">
                  <div className="bg-white p-2 rounded-lg shadow-sm mb-1.5">
                    <svg className="w-28 h-28 text-[#001630]" fill="currentColor" viewBox="0 0 100 100">
                      <rect height="26" rx="4" width="26" x="5" y="5" />
                      <rect fill="#FFFFFF" height="18" rx="2" width="18" x="9" y="9" />
                      <rect height="10" rx="1" width="10" x="13" y="13" />
                      <rect height="26" rx="4" width="26" x="69" y="5" />
                      <rect fill="#FFFFFF" height="18" rx="2" width="18" x="73" y="9" />
                      <rect height="10" rx="1" width="10" x="77" y="13" />
                      <rect height="26" rx="4" width="26" x="5" y="69" />
                      <rect fill="#FFFFFF" height="18" rx="2" width="18" x="9" y="73" />
                      <rect height="10" rx="1" width="10" x="13" y="77" />
                      <rect height="5" width="5" x="36" y="8" />
                      <rect height="5" width="5" x="45" y="8" />
                      <rect height="5" width="5" x="56" y="8" />
                      <rect height="4" width="14" x="36" y="18" />
                      <rect height="6" width="6" x="54" y="18" />
                      <rect height="4" width="20" x="40" y="27" />
                      <rect height="5" width="8" x="8" y="38" />
                      <rect height="4" width="12" x="20" y="38" />
                      <rect height="8" width="10" x="36" y="38" />
                      <rect height="6" width="14" x="50" y="36" />
                      <rect height="6" width="8" x="68" y="38" />
                      <rect height="4" width="12" x="80" y="38" />
                      <rect height="5" width="16" x="8" y="48" />
                      <rect height="10" width="6" x="28" y="48" />
                      <rect height="8" width="8" x="40" y="50" />
                      <rect height="5" width="18" x="52" y="48" />
                      <rect height="6" width="18" x="74" y="48" />
                      <rect height="6" width="8" x="8" y="58" />
                      <rect height="4" width="12" x="20" y="62" />
                      <rect height="6" width="16" x="46" y="62" />
                      <rect height="10" width="6" x="68" y="58" />
                      <rect height="8" width="14" x="78" y="60" />
                      <rect height="8" width="8" x="36" y="74" />
                      <rect height="5" width="14" x="48" y="72" />
                      <rect height="8" width="6" x="66" y="74" />
                      <rect height="5" width="16" x="76" y="72" />
                      <rect height="6" width="18" x="36" y="86" />
                      <rect height="8" width="8" x="58" y="84" />
                      <rect height="6" width="22" x="70" y="86" />
                    </svg>
                  </div>
                  <p className="text-[11px] text-[#001630] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#125db2]">
                      qr_code_scanner
                    </span>
                    Scan at Kiosk for Fast-Track OPD Entry
                  </p>
                  <p className="text-[11px] text-[#546882]">Touch-free check-in at Tower B Reception</p>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3">
                  <button
                    type="button"
                    onClick={handleSavePass}
                    className="h-10 rounded-xl bg-[#eff3ff] hover:bg-[#e6eeff] text-[#001630] text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#125db2]">download</span>
                    Save Digital Pass
                  </button>
                  <button
                    type="button"
                    onClick={handleAddCalendar}
                    className="h-10 rounded-xl bg-[#eff3ff] hover:bg-[#e6eeff] text-[#001630] text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#125db2]">event</span>
                    Add to Calendar
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Right: Guidance, Payment Receipt, Support & Primary CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Hospital Visit Guidance */}
            <section className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#EBF3FC] text-[#125db2] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">explore</span>
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#001630]">Hospital Visit Guidance</h3>
                    <p className="text-[11px] text-[#546882]">
                      {appointment.doctor.campus} Campus • {appointment.doctor.location}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-[#B45309] bg-[#B45309]/10 px-2 py-0.5 rounded-full font-semibold">
                  Important
                </span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#eff3ff]">
                  <div className="w-6 h-6 rounded-full bg-[#001630]/10 text-[#001630] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] text-[#001630] font-semibold">
                      Reporting Time: 15 mins prior ({appointment.timeSlot})
                    </p>
                    <p className="text-[13px] text-[#546882]">
                      Please arrive 15 mins prior to your slot for initial vitals screening at OPD Nurse Desk.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#eff3ff]">
                  <div className="w-6 h-6 rounded-full bg-[#001630]/10 text-[#001630] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[14px]">checklist</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] text-[#001630] font-semibold">Pre-Consultation Checklist</p>
                    <p className="text-[13px] text-[#546882]">
                      Carry previous ECG/Echo documents, current prescription list, and government photo ID (Aadhaar/PAN).
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Payment Receipt */}
            <section className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#127A48]/15 text-[#127A48] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#001630]">Payment Receipt</h3>
                    <p className="text-[11px] text-[#546882] font-mono">TXN: {appointment.txnId}</p>
                  </div>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#127A48]/15 text-[#127A48] font-semibold">
                  Paid in Full
                </span>
              </div>

              <div className="space-y-2 text-[13px] py-2">
                <div className="flex items-center justify-between text-[#546882]">
                  <span>{appointment.doctor.specialty} Consultation Fee</span>
                  <span className="font-medium text-[#001630] tabular-nums">
                    ₹{appointment.feePaid.toLocaleString('en-IN')}.00
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#546882]">
                  <span>Hospital Token &amp; Registration Fee</span>
                  <span className="text-[12px] text-[#127A48] font-semibold uppercase">Free</span>
                </div>
                <div className="flex items-center justify-between text-[#546882]">
                  <span>Applicable Taxes &amp; GST</span>
                  <span className="font-medium text-[#001630] tabular-nums">₹0.00</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-dashed border-[#D8E3EF] font-semibold text-[#001630]">
                  <span>Total Paid</span>
                  <span className="text-[16px] font-bold tabular-nums">
                    ₹{appointment.feePaid.toLocaleString('en-IN')}.00
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#D8E3EF] space-y-2">
                <div className="flex items-center justify-between text-[13px]">
                  <div className="flex items-center gap-1.5 text-[#546882]">
                    <span className="material-symbols-outlined text-[18px] text-[#125db2]">
                      account_balance_wallet
                    </span>
                    <span>
                      {appointment.paidViaWallet ? 'Paid via WalleTree 1-Tap' : 'Paid via UPI / Card'}
                    </span>
                  </div>
                  <span className="text-[12px] text-[#001630] font-medium tabular-nums">
                    Bal: ₹{walletBalance.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-[#546882]">
                  <span>Invoice No: {appointment.invoiceNo}</span>
                </div>
              </div>
            </section>

            {/* Support */}
            <section className="flex items-center justify-between p-3.5 rounded-2xl bg-[#eff3ff]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#001630] shadow-xs">
                  <span className="material-symbols-outlined text-[20px]">headset_mic</span>
                </div>
                <div>
                  <p className="text-[14px] text-[#001630] font-semibold">Need to Reschedule or Help?</p>
                  <p className="text-[13px] text-[#546882]">OPD Helpdesk: +91 33 2456 7000</p>
                </div>
              </div>
              <a
                href="tel:+913324567000"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify('Calling OPD Helpdesk (+91 33 2456 7000)');
                }}
                className="h-9 px-3 rounded-lg bg-white text-[#001630] flex items-center justify-center shadow-xs hover:bg-[#EBF3FC] transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-[#125db2]">call</span>
              </a>
            </section>

            {/* Primary CTAs */}
            <section className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate('bookings-hub')}
                className="w-full h-[50px] rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                <span>Go to My Appointments</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full h-11 rounded-xl bg-white hover:bg-[#EBF3FC] text-[#001630] text-[14px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-[0.99] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">home</span>
                <span>Back to Home Dashboard</span>
              </button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
