import React, { useMemo, useState } from 'react';
import { AppScreen, LabBookedItemSummary, LabBookingRecord, LabItemCategory, PatientProfile } from '../types';

type DiagnosticCategory = 'all' | LabItemCategory;
type CollectionType = 'home' | 'hospital';
type FilterMode = 'default' | 'no-fasting' | 'home-collection' | 'price-low';

export interface LabBookingPayload {
  title: string;
  items: LabBookedItemSummary[];
  primaryCategory: LabItemCategory;
  collectionType: CollectionType;
  locationLabel: string;
  dateLabel: string;
  timeSlot: string;
  totalPrice: number;
}

interface DiagnosticItem {
  id: string;
  category: Exclude<DiagnosticCategory, 'all'>;
  tagLabel: string;
  tagStyle: 'amber' | 'indigo' | 'blue';
  parametersCount: number;
  title: string;
  subtitle: string;
  homeCollection: boolean;
  noFastingRequired: boolean;
  fastingLabel?: string;
  reportTime: string;
  offerPrice: number;
  originalPrice: number;
  discountBadge?: string;
  footnote: string;
}

const DIAGNOSTIC_ITEMS: DiagnosticItem[] = [
  {
    id: 'pkg-executive',
    category: 'packages',
    tagLabel: 'POPULAR PACKAGE',
    tagStyle: 'amber',
    parametersCount: 78,
    title: 'Woodlands Executive Full Body Checkup',
    subtitle: 'Includes CBC, Lipid, LFT, KFT, Thyroid, HbA1c',
    homeCollection: true,
    noFastingRequired: false,
    fastingLabel: '10 hr Fasting',
    reportTime: 'Report in 24 hrs',
    offerPrice: 2499,
    originalPrice: 4200,
    discountBadge: '40% OFF',
    footnote: 'Doctor review included',
  },
  {
    id: 'prof-lipid',
    category: 'profile',
    tagLabel: 'FULL PROFILE',
    tagStyle: 'indigo',
    parametersCount: 14,
    title: 'Comprehensive Lipid & Cardiac Profile',
    subtitle: 'Cholesterol, HDL, LDL, Triglycerides, hs-CRP',
    homeCollection: true,
    noFastingRequired: false,
    reportTime: 'Report in 6 hrs',
    offerPrice: 850,
    originalPrice: 1200,
    footnote: '10 hrs overnight fasting',
  },
  {
    id: 'test-hba1c',
    category: 'test',
    tagLabel: 'LAB TEST',
    tagStyle: 'blue',
    parametersCount: 2,
    title: 'HbA1c (Glycated Hemoglobin)',
    subtitle: '3-month average blood glucose & eAG...',
    homeCollection: true,
    noFastingRequired: true,
    reportTime: 'Report in 4 hrs',
    offerPrice: 450,
    originalPrice: 600,
    footnote: 'EDTA Blood Sample',
  },
  {
    id: 'prof-thyroid',
    category: 'profile',
    tagLabel: 'FULL PROFILE',
    tagStyle: 'indigo',
    parametersCount: 8,
    title: 'Complete Thyroid & Metabolic Profile',
    subtitle: 'TSH, Free T3, Free T4, Vitamin B12 & Fasting',
    homeCollection: true,
    noFastingRequired: false,
    reportTime: 'Report in 8 hrs',
    offerPrice: 699,
    originalPrice: 1050,
    footnote: 'Morning sample preferred',
  },
  {
    id: 'pkg-senior',
    category: 'packages',
    tagLabel: 'SENIOR CARE',
    tagStyle: 'amber',
    parametersCount: 86,
    title: 'Senior Citizen Cardiac & Wellness Package',
    subtitle: 'ECG, Cardiac Markers, Bone Health, Vitamin...',
    homeCollection: true,
    noFastingRequired: false,
    reportTime: 'Report in 24 hrs',
    offerPrice: 3199,
    originalPrice: 5400,
    discountBadge: '41% OFF',
    footnote: 'Priority lab processing',
  },
  {
    id: 'test-cbc',
    category: 'test',
    tagLabel: 'LAB TEST',
    tagStyle: 'blue',
    parametersCount: 24,
    title: 'Complete Blood Count (CBC)',
    subtitle: 'Hemoglobin, RBC, WBC, Platelets &...',
    homeCollection: true,
    noFastingRequired: true,
    reportTime: 'Report in 3 hrs',
    offerPrice: 320,
    originalPrice: 450,
    footnote: 'NABL Automated Hematology',
  },
];

const SLOT_DATES = [
  { id: 'd1', day: 'Today', date: '24 Oct' },
  { id: 'd2', day: 'Tomorrow', date: '25 Oct' },
  { id: 'd3', day: 'Sat', date: '26 Oct' },
  { id: 'd4', day: 'Sun', date: '27 Oct' },
];

const SLOT_TIMES = [
  '06:30 AM – 07:30 AM',
  '07:30 AM – 08:30 AM',
  '08:30 AM – 09:30 AM',
  '10:00 AM – 11:00 AM',
];

interface BookTestPackagesScreenProps {
  isGuest?: boolean;
  patient: PatientProfile;
  campus: string;
  onBack: () => void;
  onBookPackage: (payload: LabBookingPayload) => void;
  onPromptLogin: (title: string, message: string, returnScreen?: 'health-packages') => void;
}

export function BookTestPackagesScreen({
  isGuest = false,
  patient,
  campus,
  onBack,
  onBookPackage,
  onPromptLogin,
}: BookTestPackagesScreenProps) {
  const [collectionType, setCollectionType] = useState<CollectionType>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<DiagnosticCategory>('all');
  const [filterMode, setFilterMode] = useState<FilterMode>('default');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(['pkg-executive']);
  const [showSlotSheet, setShowSlotSheet] = useState(false);
  const [selectedDate, setSelectedDate] = useState(SLOT_DATES[1].id);
  const [selectedTime, setSelectedTime] = useState(SLOT_TIMES[1]);

  const campusShort = campus.split(',')[0] || 'Alipore';

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = DIAGNOSTIC_ITEMS.filter((item) => {
      if (activeTab !== 'all' && item.category !== activeTab) return false;
      if (filterMode === 'no-fasting' && !item.noFastingRequired) return false;
      if (filterMode === 'home-collection' && !item.homeCollection) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.tagLabel.toLowerCase().includes(q)
      );
    });
    if (filterMode === 'price-low') {
      list = [...list].sort((a, b) => a.offerPrice - b.offerPrice);
    }
    return list;
  }, [activeTab, filterMode, searchQuery]);

  const selectedItems = useMemo(
    () => DIAGNOSTIC_ITEMS.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const totalAmount = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.offerPrice, 0),
    [selectedItems]
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectionSummaryLabel = useMemo(() => {
    if (selectedItems.length === 0) return 'No Test Selected';
    if (selectedItems.length === 1) {
      const cat = selectedItems[0].category;
      if (cat === 'packages') return '1 Package Selected';
      if (cat === 'profile') return '1 Profile Selected';
      return '1 Test Selected';
    }
    const allPackages = selectedItems.every((i) => i.category === 'packages');
    const allTests = selectedItems.every((i) => i.category === 'test');
    if (allPackages) return `${selectedItems.length} Packages Selected`;
    if (allTests) return `${selectedItems.length} Tests Selected`;
    return `${selectedItems.length} Items Selected`;
  }, [selectedItems]);

  const handleScheduleClick = () => {
    if (selectedItems.length === 0) return;
    if (isGuest) {
      onPromptLogin(
        'Sign In to Schedule Lab Slot',
        `Log in or register to schedule your ${
          collectionType === 'home' ? 'home sample collection' : 'Alipore Lab visit'
        } for ${selectedItems.length === 1 ? selectedItems[0].title : `${selectedItems.length} selected tests & packages`}.`,
        'health-packages'
      );
      return;
    }
    setShowSlotSheet(true);
  };

  const handleConfirmSlotBooking = () => {
    const dateObj = SLOT_DATES.find((d) => d.id === selectedDate) ?? SLOT_DATES[1];
    const locationLabel =
      collectionType === 'home' ? 'Home Sample Collection' : `${campusShort} NABL Lab`;
    const bookingTitle =
      selectedItems.length === 1
        ? selectedItems[0].title
        : `${selectedItems[0].title} + ${selectedItems.length - 1} more`;
    const primaryCategory: LabItemCategory = selectedItems.some((i) => i.category === 'packages')
      ? 'packages'
      : selectedItems.some((i) => i.category === 'profile')
        ? 'profile'
        : 'test';

    onBookPackage({
      title: bookingTitle,
      items: selectedItems.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        parametersCount: item.parametersCount,
        offerPrice: item.offerPrice,
        reportTime: item.reportTime,
      })),
      primaryCategory,
      collectionType,
      locationLabel,
      dateLabel: `${dateObj.day}, ${dateObj.date}`,
      timeSlot: selectedTime,
      totalPrice: totalAmount,
    });
    setShowSlotSheet(false);
  };

  const renderCategoryIcon = (category: Exclude<DiagnosticCategory, 'all'>) => {
    if (category === 'packages') {
      return (
        <div className="w-10 h-10 rounded-xl bg-[#FFF7E6] border border-[#FDE68A]/80 text-[#D97706] flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[17px]">inventory_2</span>
        </div>
      );
    }
    if (category === 'profile') {
      return (
        <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] border border-[#DCE1FF] text-[#4F46E5] flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[17px]">monitor_heart</span>
        </div>
      );
    }
    return (
      <div className="w-10 h-10 rounded-xl bg-[#EBF3FC] border border-[#D8E3EF] text-[#125db2] flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined text-[17px]">science</span>
      </div>
    );
  };

  const tagClasses = (style: DiagnosticItem['tagStyle']) => {
    if (style === 'amber') return 'bg-[#FEF3C7] text-[#B45309]';
    if (style === 'indigo') return 'bg-[#EEF0FF] text-[#4F46E5]';
    return 'bg-[#EAF3FF] text-[#1D63B8]';
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0D1B2A] flex flex-col pb-28">
      {/* Top Sticky App Header */}
      <header className="sticky top-0 inset-x-0 z-40 bg-white border-b border-[#E5ECF4]/80">
        <div className="max-w-3xl mx-auto h-14 px-4 flex items-center gap-3">
          <button
            type="button"
            aria-label="Go back"
            onClick={onBack}
            className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center text-[#0D1B2A] hover:bg-[#EFF4FA] active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <h1 className="text-[13.5px] font-bold text-[#0D1B2A] tracking-tight">
            Book Test &amp; Packages
          </h1>
        </div>
      </header>

      {/* Top Section: Title, Collection Type, Search & Category Tabs */}
      <div className="w-full max-w-3xl mx-auto">
        <div className="px-4 pt-4 pb-3 space-y-3.5">
          {/* Diagnostics & Lab Heading + NABL Badge */}
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px] font-extrabold text-[#0D1B2A] tracking-tight">
              Diagnostics &amp; Lab
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold whitespace-nowrap">
              <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                verified
              </span>
              <span>NABL Lab • {campusShort}</span>
            </span>
          </div>

          {/* Sample Collection Type Card */}
          <div className="bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(11,43,78,0.05)] border border-[#E5ECF4]">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-[#046C4E]">
                  biotech
                </span>
                <span className="text-[11.5px] font-bold text-[#0D1B2A]">
                  Sample Collection Type
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EAF3FF] text-[#1D63B8] text-[11.5px] font-semibold">
                2 Options
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* Home Visit Option */}
              <button
                type="button"
                onClick={() => setCollectionType('home')}
                className={`rounded-xl p-2.5 flex items-center justify-between gap-2 text-left transition-all cursor-pointer min-w-0 ${
                  collectionType === 'home'
                    ? 'bg-[#EBF3FC] border-[1.5px] border-[#125db2] shadow-xs'
                    : 'bg-[#F5F8FC] border border-[#D8E3EF] hover:bg-[#EBF3FC]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      collectionType === 'home'
                        ? 'bg-[#125db2] text-white'
                        : 'bg-white text-[#125db2] border border-[#D8E3EF]/80'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">home_health</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-[#001630] leading-tight truncate">
                      Home Visit
                    </p>
                    <p className="text-[11.5px] font-semibold text-[#125db2] mt-0.5 truncate">
                      Free &gt; ₹500
                    </p>
                  </div>
                </div>
                {collectionType === 'home' && (
                  <span className="material-symbols-outlined material-symbols-filled text-[#125db2] text-[14px] shrink-0">
                    check_circle
                  </span>
                )}
              </button>

              {/* Hospital Visit Option */}
              <button
                type="button"
                onClick={() => setCollectionType('hospital')}
                className={`rounded-xl p-2.5 flex items-center justify-between gap-2 text-left transition-all cursor-pointer min-w-0 ${
                  collectionType === 'hospital'
                    ? 'bg-[#EBF3FC] border-[1.5px] border-[#125db2] shadow-xs'
                    : 'bg-[#F5F8FC] border border-[#D8E3EF] hover:bg-[#EBF3FC]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      collectionType === 'hospital'
                        ? 'bg-[#125db2] text-white'
                        : 'bg-white text-[#125db2] border border-[#D8E3EF]/80'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">domain</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-[#001630] leading-tight truncate">
                      Hospital Visit
                    </p>
                    <p className="text-[11.5px] font-semibold text-[#125db2] mt-0.5 truncate">
                      {campusShort} Lab
                    </p>
                  </div>
                </div>
                {collectionType === 'hospital' && (
                  <span className="material-symbols-outlined material-symbols-filled text-[#125db2] text-[14px] shrink-0">
                    check_circle
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search & Filter Input */}
          <div className="relative">
            <div className="flex items-center h-12 rounded-2xl bg-white border border-[#94A3B8]/60 focus-within:border-[#057A55] focus-within:ring-2 focus-within:ring-[#057A55]/15 px-3.5 gap-2.5 shadow-xs transition-all">
              <span className="material-symbols-outlined text-[16px] text-[#334155]">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tests, profiles, packages..."
                className="flex-1 bg-transparent text-[11.5px] font-medium text-[#0D1B2A] placeholder:text-[#64748B] focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="text-[#64748B] hover:text-[#0D1B2A] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]">close</span>
                </button>
              )}
              <button
                type="button"
                aria-label="Filter tests"
                onClick={() => setShowFilterMenu((v) => !v)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  filterMode !== 'default'
                    ? 'bg-[#1D63B8] text-white'
                    : 'bg-[#EAF3FF] text-[#1D63B8] hover:bg-[#dcebfa]'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">tune</span>
              </button>
            </div>

            {showFilterMenu && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setShowFilterMenu(false)} />
                <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] py-1.5 z-30">
                  {[
                    { id: 'default' as FilterMode, label: 'Recommended Order' },
                    { id: 'no-fasting' as FilterMode, label: 'No Fasting Required' },
                    { id: 'home-collection' as FilterMode, label: 'Home Collection Ready' },
                    { id: 'price-low' as FilterMode, label: 'Price: Low to High' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setFilterMode(opt.id);
                        setShowFilterMenu(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-[11.5px] font-semibold flex items-center justify-between hover:bg-[#F5F8FC] cursor-pointer ${
                        filterMode === opt.id ? 'text-[#125db2] bg-[#EBF3FC]' : 'text-[#001630]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {filterMode === opt.id && (
                        <span className="material-symbols-outlined text-[13px]">check</span>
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
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'all' as DiagnosticCategory, label: 'All', icon: 'biotech' },
              { id: 'test' as DiagnosticCategory, label: 'Tests', icon: 'science' },
              { id: 'profile' as DiagnosticCategory, label: 'Profiles', icon: 'monitor_heart' },
              { id: 'packages' as DiagnosticCategory, label: 'Packages', icon: 'inventory_2' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-w-0 pt-2 pb-1.5 px-1 flex flex-col items-center justify-center gap-1 rounded-t-xl transition-all cursor-pointer ${
                    active ? 'bg-white shadow-[0_-2px_8px_rgba(11,43,78,0.04)]' : 'bg-transparent hover:bg-white/50'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[16px] ${
                      active ? 'text-[#125db2]' : 'text-[#546882]'
                    }`}
                  >
                    {tab.icon}
                  </span>
                  <span
                    className={`text-[11.5px] leading-tight whitespace-nowrap truncate max-w-full ${
                      active ? 'font-bold text-[#001630]' : 'font-medium text-[#546882]'
                    }`}
                  >
                    {tab.label}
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

        {/* Listing Area */}
        <main className="px-4 pt-4 space-y-3.5">
          {/* Count & Same-day Reports Row */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11.5px] font-medium text-[#475569]">
              Showing {filteredItems.length}{' '}
              {filteredItems.length === 1 ? 'Test & Package' : 'Tests & Packages'}
            </p>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-semibold">
              <span className="material-symbols-outlined text-[11px]">bolt</span>
              <span>Same-day Reports</span>
            </span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#E5ECF4] shadow-xs">
              <span className="material-symbols-outlined text-[29px] text-[#94A3B8]">
                search_off
              </span>
              <p className="text-[11.5px] font-bold text-[#0D1B2A] mt-2">
                No matching tests or packages found
              </p>
              <p className="text-[11.5px] text-[#64748B] mt-1">
                Try clearing your search or switching category tabs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                  setFilterMode('default');
                }}
                className="mt-3 h-9 px-4 rounded-xl bg-[#00695C] text-white text-[11.5px] font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredItems.map((item) => {
                const isAdded = selectedIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl p-3.5 shadow-[0_1px_8px_rgba(11,43,78,0.05)] border border-[#D8E3EF]/85 space-y-2.5"
                  >
                    {/* Top Row: Icon + Badges + Title + Subtitle */}
                    <div className="flex items-start gap-3">
                      {renderCategoryIcon(item.category)}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11.5px] font-bold uppercase tracking-wide ${tagClasses(
                              item.tagStyle
                            )}`}
                          >
                            {item.tagLabel}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#F5F8FC] border border-[#D8E3EF]/60 text-[#546882] text-[11.5px] font-semibold whitespace-nowrap">
                            {item.parametersCount} Params
                          </span>
                        </div>
                        <h3 className="text-[12.5px] font-bold text-[#001630] leading-snug mt-1">
                          {item.title}
                        </h3>
                        <p className="text-[11.5px] text-[#546882] mt-0.5 line-clamp-1">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Feature Chips */}
                    <div className="flex items-center flex-wrap gap-1.5">
                      {item.noFastingRequired ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F7EF] text-[#046C4E] text-[11.5px] font-semibold">
                          <span className="material-symbols-outlined text-[11px]">check_circle</span>
                          <span>No Fasting</span>
                        </span>
                      ) : (
                        item.homeCollection && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F7EF] text-[#046C4E] text-[11.5px] font-semibold">
                            <span className="material-symbols-outlined text-[11px]">
                              home_health
                            </span>
                            <span>Home Visit</span>
                          </span>
                        )
                      )}

                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EBF3FC] text-[#125db2] text-[11.5px] font-semibold">
                        <span className="material-symbols-outlined text-[11px]">schedule</span>
                        <span>{item.reportTime}</span>
                      </span>

                      {item.fastingLabel && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF1E6] text-[#C2410C] text-[11.5px] font-semibold">
                          <span className="material-symbols-outlined text-[11px]">restaurant</span>
                          <span>{item.fastingLabel}</span>
                        </span>
                      )}
                    </div>

                    {/* Price & Add/Added Action Row */}
                    <div className="rounded-xl bg-[#F5F8FC] border border-[#D8E3EF]/60 px-3 py-2.5 flex items-center justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span className="text-[14px] font-extrabold text-[#001630] tabular-nums leading-none">
                            ₹{item.offerPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11.5px] font-medium text-[#64748B] line-through tabular-nums">
                            ₹{item.originalPrice.toLocaleString('en-IN')}
                          </span>
                          {item.discountBadge && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#127A48]/12 text-[#127A48] text-[11.5px] font-bold">
                              {item.discountBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11.5px] text-[#546882] font-medium mt-0.5 truncate">
                          {item.footnote}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSelect(item.id)}
                        className={`h-9 min-w-[84px] px-3 rounded-xl text-[11.5px] font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 shrink-0 cursor-pointer ${
                          isAdded
                            ? 'bg-[#EBF3FC] text-[#125db2] border border-[#125db2]/40'
                            : 'bg-[#125db2] hover:bg-[#0f4f99] text-white shadow-xs'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[13px] font-bold">
                          {isAdded ? 'check' : 'add'}
                        </span>
                        <span>{isAdded ? 'Added' : 'Add'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Sticky Bottom Summary & Schedule Slot Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E5ECF4] shadow-[0_-4px_20px_rgba(11,43,78,0.08)]">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11.5px] font-medium text-[#475569] truncate">
              {selectionSummaryLabel}
            </p>
            <p className="text-[14.5px] font-extrabold text-[#0D1B2A] tabular-nums leading-tight">
              ₹{totalAmount.toLocaleString('en-IN')}
            </p>
          </div>
          <button
            type="button"
            disabled={selectedItems.length === 0}
            onClick={handleScheduleClick}
            className={`h-11 px-5 rounded-xl font-semibold text-[11.5px] flex items-center justify-center gap-2 shadow-sm transition-all shrink-0 ${
              selectedItems.length === 0
                ? 'bg-[#CBD5E1] text-white cursor-not-allowed'
                : 'bg-[#00695C] hover:bg-[#00554A] text-white active:scale-[0.98] cursor-pointer'
            }`}
          >
            <span>Schedule Slot</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Schedule Sample Collection Slot Modal */}
      {showSlotSheet && (
        <div
          onClick={() => setShowSlotSheet(false)}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/55 backdrop-blur-sm p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[88vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E5ECF4]">
              <div>
                <h3 className="text-[13px] font-bold text-[#0D1B2A]">
                  Schedule Sample Collection
                </h3>
                <p className="text-[11.5px] text-[#64748B]">
                  {collectionType === 'home'
                    ? `Home Phlebotomist Visit • ${patient.name}`
                    : `${campusShort} NABL Lab • ${patient.name}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSlotSheet(false)}
                className="w-8 h-8 rounded-full bg-[#EFF4FA] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>

            <div className="py-4 space-y-4 overflow-y-auto flex-1 min-h-0">
              {/* Selected Items Summary */}
              <div className="rounded-xl bg-[#F4F8FB] p-3 space-y-1.5 border border-[#E5ECF4]">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                  Selected ({selectedItems.length})
                </p>
                {selectedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 text-[11.5px]"
                  >
                    <span className="font-semibold text-[#0D1B2A] truncate">{item.title}</span>
                    <span className="font-bold text-[#005A52] tabular-nums shrink-0">
                      ₹{item.offerPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Date Picker */}
              <div>
                <p className="text-[11.5px] font-bold text-[#0D1B2A] mb-2">Choose Date</p>
                <div className="grid grid-cols-4 gap-2">
                  {SLOT_DATES.map((d) => {
                    const active = selectedDate === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDate(d.id)}
                        className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer ${
                          active
                            ? 'bg-[#00695C] text-white border-[#00695C] shadow-xs'
                            : 'bg-[#F8FAFC] text-[#0D1B2A] border-[#E2E8F0] hover:bg-[#EFFAF5]'
                        }`}
                      >
                        <span className="block text-[11.5px] opacity-85">{d.day}</span>
                        <span className="block text-[11.5px] font-bold mt-0.5">{d.date}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Picker */}
              <div>
                <p className="text-[11.5px] font-bold text-[#0D1B2A] mb-2">Preferred Time Slot</p>
                <div className="grid grid-cols-2 gap-2">
                  {SLOT_TIMES.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 px-2.5 rounded-xl border text-[11.5px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#EBF3FC] text-[#125db2] border-[#125db2] ring-1 ring-[#125db2]'
                            : 'bg-white text-[#334155] border-[#D8E3EF] hover:bg-[#F5F8FC]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmSlotBooking}
              className="w-full h-11 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Confirm &amp; Pay ₹{totalAmount.toLocaleString('en-IN')}</span>
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Lab Test / Full Profile / Package Booking Confirmed Screen */
export function LabBookingConfirmedScreen({
  booking,
  walletBalance,
  onNavigate,
  onNotify,
}: {
  booking: LabBookingRecord;
  walletBalance: number;
  onNavigate: (screen: AppScreen) => void;
  onNotify: (msg: string) => void;
}) {
  const totalParams = booking.items.reduce((sum, i) => sum + i.parametersCount, 0);
  const samplePassCode = `#L-${booking.ref.slice(-3)}`;

  const categoryMeta =
    booking.primaryCategory === 'packages'
      ? {
          badge: 'HEALTH PACKAGE',
          icon: 'inventory_2',
          box: 'bg-[#FFF7E6] border-[#FDE68A]/80 text-[#D97706]',
        }
      : booking.primaryCategory === 'profile'
        ? {
            badge: 'FULL PROFILE',
            icon: 'monitor_heart',
            box: 'bg-[#EEF0FF] border-[#DCE1FF] text-[#4F46E5]',
          }
        : {
            badge: 'LAB TEST',
            icon: 'science',
            box: 'bg-[#EAF3FF] border-[#D3E6FF] text-[#1D63B8]',
          };

  const handleSaveLabPass = () => {
    const content = [
      'WOODLANDS MULTISPECIALITY HOSPITAL - NABL DIAGNOSTICS E-PASS',
      `Ref: ${booking.ref}`,
      `Sample Pass: ${samplePassCode}`,
      `Booked: ${booking.items.map((i) => `${i.title} (${i.parametersCount} Params)`).join(', ')}`,
      `Patient: ${booking.patient.name} (UHID: ${booking.patient.uhid})`,
      `Collection Mode: ${booking.collectionType === 'home' ? 'Home Phlebotomist Visit' : 'Hospital NABL Lab Visit'}`,
      `Location: ${booking.locationLabel}`,
      `Slot: ${booking.dateLabel} • ${booking.timeSlot}`,
      `Paid: ₹${booking.totalPaid.toLocaleString('en-IN')} (${booking.txnId})`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${booking.ref}-Lab-Pass.txt`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify('Digital lab sample pass downloaded');
  };

  const handleAddCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:Woodlands Diagnostics - ${booking.title}`,
      `DESCRIPTION:Ref ${booking.ref} | ${booking.locationLabel} | Patient ${booking.patient.name}`,
      `LOCATION:${booking.collectionType === 'home' ? booking.patient.address || 'Home Sample Collection' : `Woodlands Hospital, ${booking.locationLabel}`}`,
      'DTSTART:20241025T020000Z',
      'DTEND:20241025T030000Z',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${booking.ref}.ics`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify(`Calendar reminder saved (${booking.dateLabel}, ${booking.timeSlot})`);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0b1c31] flex flex-col">
      {/* Top Sticky Header */}
      <header className="sticky top-0 inset-x-0 z-40 bg-[#f9f9ff]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-5xl mx-auto h-16 px-5 flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="Return to Home"
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 -ml-1.5 flex items-center justify-center rounded-full text-[#001630] hover:bg-[#EBF3FC] active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19px]">close</span>
          </button>
          <h1 className="flex-1 text-center text-[14.5px] font-semibold text-[#001630] tracking-tight truncate">
            Booking Confirmed
          </h1>
          <div className="w-8 h-8 rounded-full bg-[#00695C] flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-white text-[14px]">biotech</span>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 pt-4 pb-10">
        {/* Success Celebration Banner */}
        <section className="flex flex-col items-center text-center pt-2 pb-6">
          <div className="relative flex items-center justify-center w-20 h-20 mb-3.5">
            <div className="absolute inset-0 rounded-full bg-[#057A55]/10 animate-ping opacity-75" />
            <div className="absolute -inset-2 rounded-full bg-[#057A55]/15 blur-sm" />
            <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-[#057A55] text-white shadow-lg shadow-[#057A55]/30">
              <span className="material-symbols-outlined material-symbols-filled text-[27px]">
                check
              </span>
            </div>
            <div className="absolute -bottom-1 -right-1 z-20 flex items-center justify-center w-7 h-7 rounded-full bg-white shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-[14px] text-[#00695C]">
                verified
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#057A55]/10 text-[#046C4E] text-[11.5px] font-semibold mb-2 tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-[#057A55] animate-pulse" />
            Payment Successful • ₹{booking.totalPaid.toLocaleString('en-IN')} Verified
          </span>
          <h2 className="text-[21px] font-bold text-[#001630] tracking-tight">
            Lab Booking Confirmed!
          </h2>
          <p className="text-[11.5px] text-[#546882] mt-1 max-w-[350px]">
            Your {booking.collectionType === 'home' ? 'home sample collection' : 'NABL hospital lab'}{' '}
            slot has been reserved. Digital sample slip sent via WhatsApp &amp; SMS.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Boarding Pass Style Digital Diagnostics Pass */}
          <section className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-md">
              <div className="p-4 bg-gradient-to-br from-[#001630] via-[#063242] to-[#00695C] text-white">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[14px] text-white">
                        biotech
                      </span>
                    </div>
                    <div>
                      <p className="text-[11.5px] font-semibold leading-tight tracking-tight">
                        Woodlands Diagnostics
                      </p>
                      <p className="text-[11.5px] font-bold text-white/75">
                        NABL Accredited Lab •{' '}
                        {booking.collectionType === 'home' ? 'Home Collection Pass' : 'Lab E-Token'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#057A55] text-white text-[11.5px] font-bold tracking-wide uppercase">
                    {booking.status}
                  </span>
                </div>

                <div className="flex items-end justify-between mt-3 bg-white/10 rounded-xl px-3 py-2.5">
                  <div>
                    <p className="text-[11.5px] text-white/75 uppercase tracking-wider font-bold">
                      Sample Pass ID
                    </p>
                    <p className="text-[19px] font-bold tracking-tight text-white tabular-nums">
                      {samplePassCode}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold px-2.5 py-1 rounded-full bg-white/15 text-white">
                      <span className="material-symbols-outlined text-[11px]">
                        {booking.collectionType === 'home' ? 'home_health' : 'domain'}
                      </span>
                      {booking.collectionType === 'home' ? 'Home Phlebotomist' : 'Priority Lab Desk'}
                    </span>
                    <p className="text-[11.5px] text-white/75 mt-1 font-mono">Ref: {booking.ref}</p>
                  </div>
                </div>
              </div>

              {/* Ticket Notch Divider */}
              <div className="relative flex items-center bg-white py-1">
                <div className="w-3.5 h-7 rounded-r-full bg-[#F4F7FB] -ml-1" />
                <div className="flex-1 border-t-2 border-dashed border-[#D8E3EF] mx-2" />
                <div className="w-3.5 h-7 rounded-l-full bg-[#F4F7FB] -mr-1" />
              </div>

              {/* Booked Tests / Packages & Patient Details */}
              <div className="px-4 pb-4 bg-white">
                <div className="flex items-start gap-3 pt-1 pb-3">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${categoryMeta.box}`}
                  >
                    <span className="material-symbols-outlined text-[19px]">
                      {categoryMeta.icon}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[12.5px] text-[#001630] font-semibold leading-snug">
                        {booking.title}
                      </p>
                      <span className="material-symbols-outlined material-symbols-filled text-[#057A55] text-[13px] shrink-0">
                        verified
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#546882] mt-0.5">
                      {categoryMeta.badge} • {totalParams} Parameters Included
                    </p>
                    <div className="flex items-center gap-1.5 mt-1 text-[11.5px] text-[#046C4E] font-medium">
                      <span className="material-symbols-outlined text-[12px]">
                        {booking.collectionType === 'home' ? 'home_health' : 'location_on'}
                      </span>
                      <span>{booking.locationLabel}</span>
                    </div>
                  </div>
                </div>

                {/* Included Items List */}
                <div className="rounded-xl bg-[#F4F8FB] border border-[#E5ECF4] p-3 mb-3 space-y-1.5">
                  <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                    Booked Tests &amp; Packages ({booking.items.length})
                  </p>
                  {booking.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-[11.5px]"
                    >
                      <span className="font-semibold text-[#001630] truncate">
                        • {item.title}{' '}
                        <span className="text-[11.5px] font-normal text-[#64748B]">
                          ({item.parametersCount} params)
                        </span>
                      </span>
                      <span className="text-[11.5px] font-semibold text-[#1D63B8] shrink-0">
                        {item.reportTime}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#EBF3FC] mb-3">
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-[#125db2] uppercase">
                      Collection Date
                    </p>
                    <p className="text-[11.5px] text-[#001630] font-semibold mt-0.5 truncate">
                      {booking.dateLabel}
                    </p>
                    <span className="text-[11.5px] text-[#127A48] font-medium">Confirmed</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-[#125db2] uppercase">Time Slot</p>
                    <p className="text-[11.5px] text-[#001630] font-semibold mt-0.5 tabular-nums truncate">
                      {booking.timeSlot}
                    </p>
                    <span className="text-[11.5px] text-[#546882] truncate block">
                      {booking.collectionType === 'home' ? 'Doorstep Collection' : 'Lab Reporting'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#EBF3FC] mb-3.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-[#001630] flex items-center justify-center text-white shrink-0">
                      <span className="material-symbols-outlined text-[13px]">person</span>
                    </div>
                    <div className="truncate">
                      <p className="text-[11.5px] text-[#001630] font-semibold truncate">
                        {booking.patient.name}
                      </p>
                      <p className="text-[11.5px] text-[#546882]">
                        UHID:{' '}
                        <span className="font-medium text-[#001630] font-mono">
                          {booking.patient.uhid}
                        </span>{' '}
                        • {booking.patient.relation}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11.5px] px-2 py-0.5 rounded-full bg-[#00695C]/10 text-[#00695C] font-semibold">
                    {booking.collectionType === 'home' ? 'Home Visit' : 'Hospital Visit'}
                  </span>
                </div>

                {/* Scannable Lab Sample QR */}
                <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#F4F8FB]">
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
                      <rect fill="#00695C" height="8" width="10" x="36" y="38" />
                      <rect height="6" width="14" x="50" y="36" />
                      <rect height="6" width="8" x="68" y="38" />
                      <rect height="4" width="12" x="80" y="38" />
                      <rect height="5" width="16" x="8" y="48" />
                      <rect height="10" width="6" x="28" y="48" />
                      <rect fill="#00695C" height="8" width="8" x="40" y="50" />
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
                  <p className="text-[11.5px] text-[#001630] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[11px] text-[#00695C]">
                      qr_code_scanner
                    </span>
                    {booking.collectionType === 'home'
                      ? 'Show QR Pass to Phlebotomist for Barcode Tagging'
                      : 'Scan at NABL Lab Kiosk for Zero-Queue Sample Collection'}
                  </p>
                  <p className="text-[11.5px] text-[#546882]">
                    Auto-linked to UHID {booking.patient.uhid} &amp; Digital Reports
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3">
                  <button
                    type="button"
                    onClick={handleSaveLabPass}
                    className="h-10 rounded-xl bg-[#EBF3FC] hover:bg-[#dde9ff] text-[#125db2] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">download</span>
                    Save Lab Pass
                  </button>
                  <button
                    type="button"
                    onClick={handleAddCalendar}
                    className="h-10 rounded-xl bg-[#EBF3FC] hover:bg-[#dde9ff] text-[#125db2] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">event</span>
                    Add to Calendar
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Right: Sample Preparation, Payment Receipt, Support & Primary CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Sample Preparation Guidance */}
            <section className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#EFFAF5] text-[#046C4E] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">science</span>
                  </div>
                  <div>
                    <h3 className="text-[11.5px] font-semibold text-[#001630]">
                      Sample Preparation Guidance
                    </h3>
                    <p className="text-[11.5px] text-[#546882]">{booking.locationLabel}</p>
                  </div>
                </div>
                <span className="text-[11.5px] text-[#B45309] bg-[#B45309]/10 px-2 py-0.5 rounded-full font-semibold">
                  Important
                </span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F4F8FB]">
                  <div className="w-6 h-6 rounded-full bg-[#00695C]/10 text-[#00695C] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[11px]">restaurant</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] text-[#001630] font-semibold">
                      Fasting &amp; Hydration Note
                    </p>
                    <p className="text-[11.5px] text-[#546882]">
                      {booking.primaryCategory === 'test' &&
                      booking.items.every(
                        (i) => i.id === 'test-hba1c' || i.id === 'test-cbc'
                      )
                        ? 'No fasting required for these lab tests. Stay well hydrated before sample collection.'
                        : '10 hrs overnight fasting is recommended for accurate Lipid & Metabolic values. Plain drinking water is permitted.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F4F8FB]">
                  <div className="w-6 h-6 rounded-full bg-[#00695C]/10 text-[#00695C] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[11px]">verified_user</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] text-[#001630] font-semibold">
                      {booking.collectionType === 'home'
                        ? 'Certified Home Phlebotomist Visit'
                        : 'NABL Automated Lab Processing'}
                    </p>
                    <p className="text-[11.5px] text-[#546882]">
                      {booking.collectionType === 'home'
                        ? 'Our technician will call 15 mins prior to arrival with temperature-controlled vacutainers. Reports auto-sync to Lab Reports.'
                        : 'Walk straight to the Diagnostics Priority Desk with your QR pass. Verified PDF reports auto-sync to Lab Reports.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Payment Receipt */}
            <section className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#057A55]/15 text-[#046C4E] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">receipt_long</span>
                  </div>
                  <div>
                    <h3 className="text-[11.5px] font-semibold text-[#001630]">Payment Receipt</h3>
                    <p className="text-[11.5px] text-[#546882] font-mono">TXN: {booking.txnId}</p>
                  </div>
                </div>
                <span className="text-[11.5px] px-2 py-0.5 rounded-full bg-[#057A55]/15 text-[#046C4E] font-semibold">
                  Paid in Full
                </span>
              </div>

              <div className="space-y-2 text-[11.5px] py-2">
                {booking.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 text-[#546882]">
                    <span className="truncate">{item.title}</span>
                    <span className="font-medium text-[#001630] tabular-nums shrink-0">
                      ₹{item.offerPrice.toLocaleString('en-IN')}.00
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between text-[#546882]">
                  <span>
                    {booking.collectionType === 'home'
                      ? 'Home Sample Collection Fee'
                      : 'Lab Registration & Barcode Fee'}
                  </span>
                  <span className="text-[11.5px] text-[#057A55] font-semibold uppercase">Free</span>
                </div>
                <div className="flex items-center justify-between text-[#546882]">
                  <span>Applicable Taxes &amp; GST</span>
                  <span className="font-medium text-[#001630] tabular-nums">₹0.00</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-dashed border-[#D8E3EF] font-semibold text-[#001630]">
                  <span>Total Paid</span>
                  <span className="text-[13px] font-bold text-[#005A52] tabular-nums">
                    ₹{booking.totalPaid.toLocaleString('en-IN')}.00
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#D8E3EF] space-y-2">
                <div className="flex items-center justify-between text-[11.5px]">
                  <div className="flex items-center gap-1.5 text-[#546882]">
                    <span className="material-symbols-outlined text-[14px] text-[#00695C]">
                      account_balance_wallet
                    </span>
                    <span>
                      {booking.paidViaWallet ? 'Paid via WalleTree 1-Tap' : 'Paid via UPI / Card'}
                    </span>
                  </div>
                  <span className="text-[11.5px] text-[#001630] font-medium tabular-nums">
                    Bal: ₹{walletBalance.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-[11.5px] font-mono text-[#546882]">
                  <span>Invoice No: {booking.invoiceNo}</span>
                </div>
              </div>
            </section>

            {/* Support */}
            <section className="flex items-center justify-between p-3.5 rounded-2xl bg-[#EFFAF5] border border-[#057A55]/15">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#00695C] shadow-xs">
                  <span className="material-symbols-outlined text-[16px]">headset_mic</span>
                </div>
                <div>
                  <p className="text-[11.5px] text-[#001630] font-semibold">
                    Need to Reschedule Sample Slot?
                  </p>
                  <p className="text-[11.5px] text-[#546882]">NABL Lab Desk: +91 33 2456 7099</p>
                </div>
              </div>
              <a
                href="tel:+913324567099"
                onClick={(e) => {
                  e.preventDefault();
                  onNotify('Calling Woodlands NABL Lab Desk (+91 33 2456 7099)');
                }}
                className="h-9 px-3 rounded-lg bg-white text-[#00695C] flex items-center justify-center shadow-xs hover:bg-[#E3F6F0] transition-colors"
              >
                <span className="material-symbols-outlined text-[13px]">call</span>
              </a>
            </section>

            {/* Primary CTAs */}
            <section className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate('bookings-hub')}
                className="w-full h-[50px] rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                <span>Go to My Bookings</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full h-11 rounded-xl bg-white hover:bg-[#EFFAF5] text-[#001630] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-[0.99] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">home</span>
                <span>Back to Home Dashboard</span>
              </button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
