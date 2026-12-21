import React, { useMemo, useState } from 'react';
import {
  DATE_OPTIONS,
  DOCTORS_LIST,
  SPECIALTIES_LIST,
  STITCH_IMAGES,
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
            <span className="material-symbols-outlined text-[20.5px]">arrow_back</span>
          </button>
          <h1 className="text-[14.5px] font-semibold text-[#031e2b] truncate">{title}</h1>
        </div>
        <div className="flex items-center gap-1.5">
          {showHospitalIcon && (
            <button
              type="button"
              aria-label="Hospital Information"
              onClick={onHospitalInfo}
              className="w-10 h-10 flex items-center justify-center text-[#43474e] hover:text-[#125db2] rounded-full active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[19.5px]">local_hospital</span>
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
          <h2 className="text-[17.5px] text-[#031e2b] font-semibold tracking-tight">Select Specialty</h2>
        </section>

        {/* Search Section */}
        <section className="flex flex-col space-y-2">
          <div className="relative flex items-center w-full">
            <div className="absolute left-3.5 flex items-center pointer-events-none text-[#546882]">
              <span className="material-symbols-outlined text-[19.5px]">search</span>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search specialty, doctor, or condition..."
              className="w-full h-[52px] pl-11 pr-24 rounded-2xl bg-white text-[#031e2b] text-[12.5px] placeholder:text-[#546882]/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#125db2]/40 transition-all"
            />
            <div className="absolute right-2.5 flex items-center gap-1">
              {search.length > 0 && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                  className="w-7 h-7 rounded-full bg-[#ddf1ff] text-[#546882] flex items-center justify-center hover:text-[#031e2b] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]">close</span>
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
                <span className="material-symbols-outlined text-[15px]">mic</span>
              </button>
            </div>
          </div>
        </section>

        {/* All Specialties Matrix */}
        <section className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-[15.5px] font-semibold text-[#031e2b]">All Specialties</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#ddf1ff] text-[#546882] text-[12.5px] font-medium">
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
              className="flex items-center gap-1 text-[#125db2] text-[12.5px] px-2.5 py-1 rounded-xl bg-[#EBF3FC] hover:bg-[#ddf1ff] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">swap_vert</span>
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
                      <span className="text-[12.5px] font-semibold leading-none">{spec.badge.label}</span>
                    </div>
                  )}

                  <div
                    className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${spec.iconBg} flex items-center justify-center p-2.5 mb-1 group-hover:scale-105 transition-transform shadow-xs`}
                  >
                    <SpecialtySvgIcon id={spec.id} />
                  </div>
                  <span className="font-semibold text-slate-800 text-[12.5px] sm:text-[12.5px] tracking-tight truncate w-full mt-1.5">
                    {spec.shortName}
                  </span>
                  <span className="text-[12.5px] font-medium text-blue-700 bg-blue-50/90 px-2 py-0.5 rounded-full mt-1 border border-blue-100/60 tabular-nums">
                    {spec.doctorsCount} Doctors
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center bg-white rounded-2xl p-6 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-[#EBF3FC] text-[#125db2] flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-[24px]">search_off</span>
              </div>
              <h4 className="text-[14.5px] font-semibold text-[#031e2b]">No specialty found</h4>
              <p className="text-[12.5px] text-[#546882] max-w-xs mt-1">
                We couldn&apos;t find a direct match. Try searching symptoms or reset your filter.
              </p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 px-4 py-2 rounded-xl bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold shadow-sm active:scale-95 transition-all cursor-pointer"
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
  const [activeFilter, setActiveFilter] = useState<'all' | 'opd' | 'today' | 'tele'>('all');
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
      if (activeFilter === 'opd' && !doc.modes.includes('opd')) return false;
      if (activeFilter === 'tele' && !doc.modes.includes('tele')) return false;
      return true;
    });
  }, [doctorsForSpecialty, search, activeFilter]);

  const filterChips = [
    { id: 'all', label: 'All', icon: 'medical_services' },
    { id: 'opd', label: 'OPD', icon: 'domain' },
    { id: 'today', label: 'Today', icon: 'event_available' },
    { id: 'tele', label: 'Video', icon: 'videocam' },
  ] as const;

  return (
    <div className="min-h-screen bg-[#f5faff] text-[#031e2b] flex flex-col">
      <BookingHeader title="Appointment Details" patient={patient} onBack={onBack} />

      <main className="flex-1 w-full max-w-5xl mx-auto pb-10">
        <div className="px-5 pt-3 pb-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[17.5px] font-semibold text-[#031e2b]">Select Doctor</span>
            <span className="text-[12.5px] font-semibold text-[#50625e] bg-[#e9f5ff] px-2.5 py-1 rounded-full">
              {campus.split(',')[0]}
            </span>
          </div>

          {/* Specialty Context Banner */}
          <div className="bg-white rounded-xl px-3 py-2 shadow-sm ring-1 ring-[#bec9c6]/30 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="relative flex items-center justify-center shrink-0">
                <div className="w-9 h-9 rounded-xl bg-[#EBF3FC] text-[#00524c] flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[17.5px] text-[#125db2]">cardiology</span>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-[#127A48] rounded-full ring-2 ring-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-[12.5px] text-[#031e2b] font-bold leading-tight truncate">
                  {specialty}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onChangeSpecialty}
              className="shrink-0 h-7 px-2.5 rounded-full bg-[#e9f5ff] hover:bg-[#EBF3FC] text-[#125db2] text-[12.5px] font-semibold flex items-center gap-1 active:scale-95 transition-all shadow-xs cursor-pointer"
            >
              <span>Change</span>
              <span className="material-symbols-outlined text-[12px]">sync_alt</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative flex items-center w-full mt-1">
            <span className="material-symbols-outlined absolute left-3.5 text-[#546882] pointer-events-none text-[17.5px]">
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by doctor name, specialty, symptom..."
              className="w-full h-[50px] bg-white rounded-xl pl-11 pr-12 text-[12.5px] text-[#031e2b] placeholder:text-[#546882] outline-none shadow-sm focus:ring-2 focus:ring-[#125db2]/25 transition-all"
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
              <span className="material-symbols-outlined text-[15px]">tune</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs Bar */}
        <div className="px-4 pt-2 bg-gradient-to-r from-[#EEF4FB] via-[#F1F3FC] to-[#FCEEEB] border-b border-[#D8E3EF]/60">
          <div className="grid grid-cols-4 gap-1">
            {filterChips.map((chip) => {
              const active = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveFilter(chip.id)}
                  className={`relative min-w-0 pt-2 pb-1.5 px-1 flex flex-col items-center justify-center gap-1 rounded-t-xl transition-all cursor-pointer ${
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
                    {chip.icon}
                  </span>
                  <span
                    className={`text-[12.5px] leading-tight whitespace-nowrap truncate max-w-full ${
                      active ? 'font-bold text-[#001630]' : 'font-medium text-[#546882]'
                    }`}
                  >
                    {chip.label}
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

        {/* Compact Doctors List */}
        <div className="px-4 mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="bg-white rounded-2xl p-3.5 shadow-[0_1px_6px_rgba(11,43,78,0.05)] border border-[#D8E3EF]/80 flex flex-col gap-2.5 transition-all hover:shadow-md"
            >
              {/* Top row: Avatar + Info + Fee */}
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <SafeImage
                    src={doc.photoUrl}
                    alt={doc.name}
                    className="w-12 h-12 rounded-xl object-cover ring-1 ring-[#D8E3EF]"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#127A48] text-white rounded-full flex items-center justify-center ring-2 ring-white">
                    <span className="material-symbols-outlined text-[10px]">verified</span>
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13.5px] text-[#001630] font-bold truncate leading-tight">
                      {doc.name}
                    </h3>
                    <span className="text-[14px] font-extrabold text-[#125db2] leading-tight shrink-0 tabular-nums">
                      ₹{doc.opdFee.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#546882] truncate mt-0.5">{doc.title}</p>
                  <div className="flex items-center gap-1.5 mt-1 min-w-0 flex-wrap">
                    <span className="text-[12.5px] font-semibold text-[#125db2] bg-[#EBF3FC] px-2 py-0.5 rounded-full tabular-nums">
                      {doc.experienceYears}+ yrs
                    </span>
                    <span className="text-[12.5px] text-[#546882] truncate">
                      OPD • Video
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Slot & Location Strip */}
              <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-[#F5F8FC] border border-[#D8E3EF]/60 min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`material-symbols-outlined text-[14px] shrink-0 ${
                      doc.availableToday ? 'text-[#127A48]' : 'text-[#125db2]'
                    }`}
                  >
                    {doc.availableToday ? 'event_available' : 'schedule'}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#001630] truncate">
                    {doc.nextSlotLabel}
                  </span>
                  {doc.availableToday && (
                    <span className="text-[12.5px] font-bold text-[#127A48] bg-[#127A48]/10 px-1.5 py-0.5 rounded-full leading-none shrink-0">
                      Next
                    </span>
                  )}
                </div>
                <span className="text-[12.5px] text-[#546882] truncate shrink-0 max-w-[115px]">
                  {doc.location.split(',')[0]}
                </span>
              </div>

              {/* Compact Actions */}
              <div className="grid grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => setProfileDoctor(doc)}
                  className="col-span-2 h-9 bg-[#EBF3FC] hover:bg-[#dde9ff] text-[#125db2] text-[12.5px] font-semibold rounded-xl flex items-center justify-center active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectDoctor(doc, activeFilter === 'tele' ? 'tele' : 'opd')
                  }
                  className="col-span-3 h-9 bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold rounded-xl flex items-center justify-center gap-1 shadow-xs active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Book Slot</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="mx-4 mt-4 bg-white rounded-2xl p-6 text-center shadow-sm border border-[#D8E3EF]/80">
            <p className="text-[13px] font-bold text-[#001630]">No matching doctors found</p>
            <p className="text-[12.5px] text-[#546882] mt-1">
              Try clearing your filter chips or searching a different name.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveFilter('all');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold cursor-pointer"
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
                    <h3 className="text-[14px] font-bold text-[#001630]">{profileDoctor.name}</h3>
                    <span className="material-symbols-outlined material-symbols-filled text-[#125db2] text-[14px]">
                      verified
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#546882]">{profileDoctor.title}</p>
                  <p className="text-[12.5px] text-[#125db2] font-semibold mt-0.5">
                    {profileDoctor.qualifications}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileDoctor(null)}
                className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">close</span>
              </button>
            </div>

            <div className="py-4 space-y-3 text-[12.5px] text-[#43474e]">
              <p className="leading-relaxed">{profileDoctor.bio}</p>
              <div className="grid grid-cols-2 gap-2.5 bg-[#F5F8FC] rounded-xl p-3">
                <div>
                  <span className="text-[12.5px] text-[#546882] block">Languages</span>
                  <span className="font-semibold text-[#001630]">
                    {profileDoctor.languages.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="text-[12.5px] text-[#546882] block">Location</span>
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
              className="w-full h-11 rounded-xl bg-[#125db2] hover:bg-[#0f4f99] text-white font-semibold text-[12.5px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book Appointment (₹{profileDoctor.opdFee.toLocaleString('en-IN')})</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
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
  const [useWallet, setUseWallet] = useState(true);
  const [showPatientModal, setShowPatientModal] = useState(false);

  const fee = mode === 'opd' ? doctor.opdFee : doctor.teleFee;
  const activeDate = DATE_OPTIONS[selectedDateIdx];
  const morningSlots = TIME_SLOTS.filter((s) => s.session === 'morning');
  const eveningSlots = TIME_SLOTS.filter((s) => s.session === 'evening');

  return (
    <div className="min-h-screen bg-[#F5F8FC] text-[#0b1c31] flex flex-col pb-32">
      <BookingHeader title="Book Appointment" patient={patient} onBack={onBack} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-3.5 flex flex-col gap-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: Doctor Summary, Patient, Date, Slots */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {/* 1. Compact Doctor Summary Card */}
            <section className="bg-white rounded-2xl p-3.5 shadow-xs border border-[#D8E3EF]/80 flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <SafeImage
                    src={doctor.photoUrl}
                    alt={doctor.name}
                    className="w-12 h-12 rounded-xl object-cover ring-1 ring-[#D8E3EF]"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#127A48] text-white rounded-full flex items-center justify-center ring-2 ring-white">
                    <span className="material-symbols-outlined text-[10px]">verified</span>
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-[13.5px] text-[#001630] font-bold truncate leading-tight">
                    {doctor.name}
                  </h2>
                  <p className="text-[12.5px] text-[#546882] truncate mt-0.5">{doctor.title}</p>
                  <span className="inline-flex items-center text-[12.5px] text-[#125db2] bg-[#EBF3FC] px-2 py-0.5 rounded-full font-semibold tabular-nums mt-1">
                    {doctor.experienceYears}+ yrs exp
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F5F8FC] text-[#546882] border border-[#D8E3EF]/70 min-w-0">
                <span className="material-symbols-outlined text-[14px] text-[#125db2] shrink-0">
                  location_on
                </span>
                <p className="text-[12.5px] text-[#43474e] truncate">
                  <span className="font-semibold text-[#001630]">Woodlands:</span>{' '}
                  {doctor.location} • {doctor.campus}
                </p>
              </div>
            </section>

            {/* 2. Patient Selector */}
            <section className="bg-white rounded-2xl p-3.5 shadow-sm ring-1 ring-[#D8E3EF]/80 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] uppercase tracking-wider text-[#546882] font-semibold">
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
                    className="text-[#125db2] text-[12.5px] font-semibold flex items-center gap-0.5 hover:underline active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]">login</span>
                    Sign In
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowPatientModal(true)}
                    className="text-[#125db2] text-[12.5px] font-semibold flex items-center gap-0.5 hover:underline active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]">swap_horiz</span>
                    Switch / Add
                  </button>
                )}
              </div>
              <div className="bg-[#F5F8FC] rounded-xl px-3 py-2 flex items-center justify-between gap-2.5 ring-1 ring-[#D8E3EF]/60">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#EBF3FC] flex items-center justify-center text-[#125db2] shrink-0">
                    <span className="material-symbols-outlined text-[15px]">
                      {isGuest ? 'person_outline' : 'person'}
                    </span>
                  </div>
                  <div className="min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12.5px] text-[#0b1c31] font-semibold truncate leading-tight">
                        {isGuest ? 'Guest Visitor' : patient.name}
                      </span>
                      <span
                        className={`text-[12.5px] px-1.5 py-0.5 rounded-full shrink-0 font-medium ${
                          isGuest
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-[#EBF3FC] text-[#125db2]'
                        }`}
                      >
                        {isGuest ? 'Guest' : patient.relation}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#546882] truncate leading-tight mt-0.5 font-mono">
                      {isGuest
                        ? 'Login required to generate hospital OPD token'
                        : `UHID: ${patient.uhid} • ${patient.age} Yrs / ${patient.gender}`}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Select Date */}
            <section className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#125db2] text-[17.5px]">
                    calendar_month
                  </span>
                  <h3 className="text-[14px] text-[#001630] font-semibold">Select Date</h3>
                </div>
                <div className="flex items-center gap-1 text-[#125db2] text-[12.5px] font-semibold bg-white px-3 py-1 rounded-full shadow-xs">
                  <span>October 2024</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_drop_down</span>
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
                      className={`shrink-0 min-w-[68px] py-2.5 px-3 rounded-xl flex flex-col items-center justify-center whitespace-nowrap transition-all active:scale-95 cursor-pointer ${
                        active
                          ? 'bg-[#125db2] text-white shadow-sm'
                          : 'bg-white text-[#001630] shadow-xs border border-[#D8E3EF]/80 hover:bg-[#EBF3FC]'
                      }`}
                    >
                      <span
                        className={`text-[12.5px] uppercase tracking-wide leading-tight font-bold ${
                          active ? 'text-white/90' : 'text-[#546882]'
                        }`}
                      >
                        {d.dayLabel}
                      </span>
                      <span className="text-[15.5px] font-bold leading-tight mt-0.5 tabular-nums">
                        {d.dateNum}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Available Time Slots */}
            <section className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-[#D8E3EF]/80 flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="material-symbols-outlined text-[#125db2] text-[17.5px] shrink-0">
                    schedule
                  </span>
                  <h3 className="text-[14px] text-[#0b1c31] font-semibold truncate">Available Slots</h3>
                </div>
                <div
                  role="group"
                  aria-label="Consultation Type"
                  className="inline-flex items-center p-0.5 rounded-full bg-[#EBF3FC] border border-[#D8E3EF]/80 shrink-0"
                >
                  <button
                    type="button"
                    aria-pressed={mode === 'opd'}
                    onClick={() => setMode('opd')}
                    className={`px-3 py-1 rounded-full text-[12.5px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      mode === 'opd'
                        ? 'bg-[#125db2] text-white shadow-xs'
                        : 'text-[#546882] hover:text-[#001630]'
                    }`}
                  >
                    OPD
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === 'tele'}
                    onClick={() => setMode('tele')}
                    className={`px-3 py-1 rounded-full text-[12.5px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      mode === 'tele'
                        ? 'bg-[#125db2] text-white shadow-xs'
                        : 'text-[#546882] hover:text-[#001630]'
                    }`}
                  >
                    Video Consult
                  </button>
                </div>
              </div>

              {/* Morning Session */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-amber-500 text-[14px]">
                      light_mode
                    </span>
                    <span className="text-[12.5px] text-[#0b1c31] font-semibold">Morning Session</span>
                  </div>
                  <span className="text-[#546882] text-[12.5px] font-semibold">09:30 AM – 10:30 AM</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {morningSlots.map((slot) => {
                    if (slot.status === 'booked') {
                      return (
                        <div
                          key={slot.time}
                          className="py-2 px-2.5 rounded-xl bg-[#eff3ff]/70 text-[#546882]/60 flex flex-col items-center text-center opacity-60 cursor-not-allowed ring-1 ring-[#D8E3EF]/40"
                        >
                          <span className="text-[12.5px] font-semibold line-through tabular-nums">
                            {slot.time}
                          </span>
                          <span className="text-[12.5px] font-bold text-[#C5221F] mt-0.5">Booked</span>
                        </div>
                      );
                    }
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`relative py-2 px-2 rounded-xl flex flex-col items-center text-center transition-all active:scale-95 cursor-pointer ${
                          isSelected
                            ? 'bg-[#125db2] text-white shadow-sm'
                            : 'bg-[#F5F8FC] text-[#001630] border border-[#D8E3EF]/70 hover:bg-[#EBF3FC]'
                        }`}
                      >
                        <span className="text-[12.5px] font-semibold flex items-center justify-center gap-1 tabular-nums">
                          {isSelected && (
                            <span className="material-symbols-outlined text-[12px]">check_circle</span>
                          )}
                          {slot.time}
                        </span>
                        {isSelected ? (
                          <span className="text-[12.5px] font-semibold text-white/85 mt-0.5">Selected</span>
                        ) : (
                          <span className="text-[12.5px] font-bold text-[#127A48] mt-0.5 flex items-center gap-1">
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
                    <span className="material-symbols-outlined text-[#125db2] text-[14px]">
                      wb_twilight
                    </span>
                    <span className="text-[12.5px] text-[#0b1c31] font-semibold">
                      Afternoon &amp; Evening
                    </span>
                  </div>
                  <span className="text-[#546882] text-[12.5px] font-semibold">04:30 PM – 05:30 PM</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {eveningSlots.map((slot) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`relative py-2 px-2 rounded-xl flex flex-col items-center text-center transition-all active:scale-95 cursor-pointer ${
                          isSelected
                            ? 'bg-[#125db2] text-white shadow-sm'
                            : 'bg-[#F5F8FC] text-[#001630] border border-[#D8E3EF]/70 hover:bg-[#EBF3FC]'
                        }`}
                      >
                        <span className="text-[12.5px] font-semibold flex items-center justify-center gap-1 tabular-nums">
                          {isSelected && (
                            <span className="material-symbols-outlined text-[12px]">check_circle</span>
                          )}
                          {slot.time}
                        </span>
                        {isSelected ? (
                          <span className="text-[12.5px] font-semibold text-white/85 mt-0.5">Selected</span>
                        ) : (
                          <span className="text-[12.5px] font-bold text-[#127A48] mt-0.5 flex items-center gap-1">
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

          {/* Right Column: Payment Summary */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Payment Summary */}
            <section className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="text-[14px] text-[#0b1c31] font-semibold mb-3 flex items-center justify-between">
                <span>Payment Summary</span>
                <span className="text-[#127A48] text-[12.5px] font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">lock</span> 100% Secure
                </span>
              </h3>
              <div className="flex flex-col gap-2 text-[12.5px]">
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
                    <span className="text-[14px] text-[#0b1c31] font-bold">Total Amount</span>
                    <p className="text-[12.5px] font-bold text-[#546882]">
                      Inclusive of all medical charges
                    </p>
                  </div>
                  <span className="text-[17.5px] text-[#125db2] font-bold tabular-nums">
                    ₹{fee.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* WalleTree 1-Tap Auto Debit Banner OR Guest Sign-in Banner */}
              {isGuest ? (
                <div className="mt-4 bg-[#EBF3FC] border border-[#D8E3EF]/70 rounded-xl p-3 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#125db2] text-white flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[17.5px]">lock</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold text-[#001630]">Sign In to Confirm Slot</p>
                      <p className="text-[12.5px] text-[#546882]">
                        Login via OTP or mPIN to pay via WalleTree, UPI, or Card.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <label className="mt-4 bg-[#EBF3FC] border border-[#D8E3EF]/70 rounded-xl p-3 flex items-center justify-between gap-2.5 cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#125db2] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <span className="material-symbols-outlined text-[18.5px] leading-none">
                        account_balance_wallet
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[12.5px] text-[#001630] font-bold">WalleTree Active</span>
                        <span className="bg-[#127A48]/15 text-[#127A48] text-[12.5px] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap">
                          1-Tap Debit
                        </span>
                      </div>
                      <p className="text-[12.5px] text-[#546882] truncate tabular-nums">
                        Bal: ₹{walletBalance.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={useWallet}
                    onChange={(e) => setUseWallet(e.target.checked)}
                    className="w-5 h-5 accent-[#125db2] rounded shrink-0 cursor-pointer"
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
                <span className="text-[19px] text-[#0b1c31] font-bold tracking-tight tabular-nums">
                  ₹{fee.toLocaleString('en-IN')}
                </span>
                <span className="text-[12.5px] text-[#546882] font-medium">all inclusive</span>
              </div>
              <p className="text-[12.5px] text-[#125db2] font-semibold truncate mt-0.5">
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
                  symptoms: [],
                  notes: '',
                  useWallet,
                  fee,
                })
              }
              className="h-12 px-6 rounded-full bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <span>{isGuest ? 'Sign In & Confirm' : 'Confirm & Pay'}</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </button>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[#546882] text-[12.5px] font-semibold">
            <span className="material-symbols-outlined text-[11px] text-[#127A48]">verified_user</span>
            <span className="truncate">Instant SMS confirmation &amp; ABDM sync</span>
          </div>
        </div>
      </aside>

      {/* Switch / Add Patient Modal */}
      {showPatientModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#001630]/45 backdrop-blur-sm p-0 sm:p-4">
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#D8E3EF]">
              <h3 className="text-[14px] font-bold text-[#001630]">Select Patient</h3>
              <button
                type="button"
                onClick={() => setShowPatientModal(false)}
                className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">close</span>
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
                    <p className="text-[12.5px] font-bold text-[#001630]">
                      {p.name}{' '}
                      <span className="text-[12.5px] font-semibold text-[#125db2]">({p.relation})</span>
                    </p>
                    <p className="text-[12.5px] text-[#546882] font-mono">UHID: {p.uhid}</p>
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
              className="w-full h-11 rounded-xl bg-[#eff3ff] hover:bg-[#dde9ff] text-[#125db2] font-semibold text-[12.5px] flex items-center justify-center gap-1.5 transition-colors active:scale-[0.99] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">person_add</span>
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
            <span className="material-symbols-outlined text-[20.5px]">close</span>
          </button>
          <h1 className="flex-1 text-center text-[15.5px] font-semibold text-[#001630] tracking-tight truncate">
            Booking Confirmed
          </h1>
          <div className="w-8 h-8 rounded-full bg-[#125db2] flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-white text-[15px]">person</span>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto px-5 py-6 flex flex-col gap-4">
        {/* Compact Success Header */}
        <section className="flex flex-col items-center text-center pt-1">
          <div className="w-14 h-14 rounded-full bg-[#127A48] text-white flex items-center justify-center shadow-md shadow-[#127A48]/25 mb-3">
            <span className="material-symbols-outlined material-symbols-filled text-[26px]">
              check
            </span>
          </div>
          <h2 className="text-[19.5px] font-bold text-[#001630] tracking-tight">
            Appointment Confirmed!
          </h2>
          <p className="text-[12.5px] text-[#546882] mt-1">
            {appointment.mode === 'opd' ? 'OPD consultation' : 'Video consultation'} reserved •{' '}
            <span className="text-[#127A48] font-bold tabular-nums">
              ₹{appointment.feePaid.toLocaleString('en-IN')} Paid
            </span>
          </p>
        </section>

        {/* Compact Summary Card */}
        <section className="bg-white rounded-2xl overflow-hidden shadow-md border border-[#D8E3EF]/80">
          <div className="px-4 py-3 bg-gradient-to-br from-[#001630] to-[#125db2] text-white flex items-center justify-between gap-2">
            <div>
              <p className="text-[12.5px] text-white/75 uppercase tracking-wider font-semibold">
                Token Number
              </p>
              <p className="text-[19.5px] font-bold tracking-tight tabular-nums">
                {appointment.tokenNumber}
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 text-white text-[12.5px] font-bold uppercase">
                {appointment.status}
              </span>
              <p className="text-[12.5px] text-white/80 font-mono mt-1">Ref: {appointment.ref}</p>
            </div>
          </div>

          <div className="p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <SafeImage
                src={appointment.doctor.photoUrl}
                alt={appointment.doctor.name}
                className="w-11 h-11 rounded-xl object-cover shrink-0 ring-1 ring-[#D8E3EF]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] text-[#001630] font-bold truncate">
                  {appointment.doctor.name}
                </p>
                <p className="text-[12.5px] text-[#546882] truncate">
                  {appointment.doctor.specialty} •{' '}
                  {appointment.mode === 'opd' ? 'OPD Visit' : 'Video Consult'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-[#eff3ff]">
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-[#546882]">Date &amp; Time</p>
                <p className="text-[12.5px] text-[#001630] font-bold mt-0.5 tabular-nums truncate">
                  {appointment.dateLabel}
                </p>
                <p className="text-[12.5px] text-[#125db2] font-semibold tabular-nums">
                  {appointment.timeSlot}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-[#546882]">Patient</p>
                <p className="text-[12.5px] text-[#001630] font-bold mt-0.5 truncate">
                  {appointment.patient.name}
                </p>
                <p className="text-[12.5px] text-[#546882] font-mono truncate">
                  {appointment.patient.uhid}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[12.5px] pt-2 border-t border-dashed border-[#D8E3EF]">
              <span className="text-[#546882] flex items-center gap-1">
                <span className="material-symbols-outlined text-[13px] text-[#125db2]">
                  {appointment.mode === 'opd' ? 'location_on' : 'videocam'}
                </span>
                <span className="truncate">
                  {appointment.mode === 'opd'
                    ? `${appointment.doctor.location}, ${appointment.doctor.campus}`
                    : 'Video link sent on SMS'}
                </span>
              </span>
              <span className="text-[#546882] tabular-nums shrink-0 ml-2">
                Bal: ₹{walletBalance.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </section>

        {/* Secondary Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleSavePass}
            className="h-10 rounded-xl bg-white border border-[#D8E3EF] hover:bg-[#eff3ff] text-[#001630] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px] text-[#125db2]">download</span>
            Save Pass
          </button>
          <button
            type="button"
            onClick={handleAddCalendar}
            className="h-10 rounded-xl bg-white border border-[#D8E3EF] hover:bg-[#eff3ff] text-[#001630] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px] text-[#125db2]">event</span>
            Add Calendar
          </button>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('bookings-hub')}
            className="w-full h-11 rounded-xl bg-[#125db2] hover:bg-[#0f4f99] text-white text-[12.5px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.99] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">calendar_today</span>
            <span>My Appointments</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="w-full h-10 rounded-xl bg-[#EBF3FC] hover:bg-[#dde9ff] text-[#125db2] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-[0.99] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">home</span>
            <span>Back to Home</span>
          </button>
        </div>
      </main>
    </div>
  );
}
