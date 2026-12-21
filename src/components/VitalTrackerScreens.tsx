import React, { useMemo, useState } from 'react';
import { PatientProfile, VitalEntry } from '../types';

type VitalTab = 'all' | 'heart-bp' | 'sugar' | 'spo2-temp';
type LogVitalTab = 'bp' | 'hr' | 'sugar' | 'spo2-temp';
type DeviceSource = 'Home Monitor' | 'Smartwatch' | 'Hospital OPD';

function Sparkline({ color, points }: { color: string; points: string }) {
  const coords = points.trim().split(' ');
  const last = coords[coords.length - 1]?.split(',') ?? ['116', '16'];
  return (
    <svg className="w-[126px] h-[30px] shrink-0 overflow-visible" viewBox="0 0 124 30" fill="none">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
      <circle cx={Number(last[0])} cy={Number(last[1])} r="3.4" fill={color} />
    </svg>
  );
}

/* Screen A: Vital Tracker */
export function VitalTrackerScreen({
  vitals,
  onBack,
  onOpenLogVital,
  onNotify,
}: {
  patient: PatientProfile;
  vitals: VitalEntry[];
  onBack: () => void;
  onOpenLogVital: (initialTab?: LogVitalTab) => void;
  onNotify: (msg: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<VitalTab>('all');
  const [showAllHistory, setShowAllHistory] = useState(false);

  const latest = vitals[0] ?? {
    id: 'default',
    recordedAt: 'Today, 08:30 AM',
    bpSystolic: 118,
    bpDiastolic: 78,
    sugarFasting: 94,
    pulse: 72,
    spo2: 98,
    temperature: 98.4,
    source: 'Home Monitor',
  };

  const latestBp = vitals.find((v) => v.category === 'bp') ?? latest;
  const latestSugar = vitals.find((v) => v.category === 'sugar') ?? latest;
  const latestHr = vitals.find((v) => v.category === 'hr') ?? latest;
  const latestSpo2 = vitals.find((v) => v.category === 'spo2-temp') ?? latest;

  const avgSys = Math.round(
    vitals.reduce((acc, v) => acc + v.bpSystolic, 0) / Math.max(1, vitals.length)
  );
  const avgDia = Math.round(
    vitals.reduce((acc, v) => acc + v.bpDiastolic, 0) / Math.max(1, vitals.length)
  );

  const bpNormal = latestBp.bpSystolic < 130 && latestBp.bpDiastolic < 85;
  const hrNormal = latestHr.pulse >= 60 && latestHr.pulse <= 100;
  const sugarNormal = latestSugar.sugarFasting <= 110;
  const spo2TempNormal = latestSpo2.spo2 >= 95 && (latestSpo2.temperature ?? 98.4) <= 99.5;
  const normalCount = [bpNormal, hrNormal, sugarNormal, spo2TempNormal].filter(Boolean).length;

  const visibleMetricCount =
    activeTab === 'all' ? 4 : activeTab === 'heart-bp' ? 2 : activeTab === 'sugar' ? 1 : 2;

  const filteredLogs = useMemo(() => {
    const items = vitals.filter((v) => {
      if (activeTab === 'all') return true;
      if (activeTab === 'heart-bp') return !v.category || v.category === 'bp' || v.category === 'hr';
      if (activeTab === 'sugar') return v.category === 'sugar';
      return v.category === 'spo2-temp';
    });
    return showAllHistory ? items : items.slice(0, 4);
  }, [activeTab, showAllHistory, vitals]);

  const formatLogRow = (v: VitalEntry) => {
    if (v.category === 'sugar') {
      return {
        title: `Blood Glucose • ${v.sugarFasting} mg/dL`,
        sub: `${v.sugarType ?? v.source ?? 'Fasting'} • ${v.recordedAt}`,
        badge: v.sugarFasting <= 105 ? 'Optimal' : 'Monitor',
        badgeClass:
          v.sugarFasting <= 105 ? 'bg-[#E3F6F0] text-[#046C4E]' : 'bg-[#FFF1E6] text-[#C2410C]',
      };
    }
    if (v.category === 'hr') {
      return {
        title: `Heart Rate • ${v.pulse} bpm`,
        sub: `${v.source ?? 'Smartwatch'} • ${v.recordedAt}`,
        badge: v.pulse >= 60 && v.pulse <= 100 ? 'Optimal' : 'Review',
        badgeClass: 'bg-[#EEF0FF] text-[#4F46E5]',
      };
    }
    if (v.category === 'spo2-temp') {
      return {
        title: `SpO2 ${v.spo2}% • Temp ${(v.temperature ?? 98.4).toFixed(1)}°F`,
        sub: `${v.source ?? 'Home Monitor'} • ${v.recordedAt}`,
        badge: 'Normal',
        badgeClass: 'bg-[#E3F6F0] text-[#046C4E]',
      };
    }
    const isClinic = (v.source ?? '').toLowerCase().includes('woodlands') || (v.source ?? '').toLowerCase().includes('opd');
    return {
      title: isClinic
        ? `OPD Vitals Check • BP ${v.bpSystolic}/${v.bpDiastolic}`
        : `Blood Pressure • ${v.bpSystolic}/${v.bpDiastolic} mmHg`,
      sub: `${v.source ?? 'Home Monitor'} • ${v.recordedAt}`,
      badge: isClinic ? 'Clinic' : v.bpSystolic < 130 ? 'Normal' : 'Elevated',
      badgeClass: isClinic
        ? 'bg-[#EAF3FF] text-[#1D63B8]'
        : v.bpSystolic < 130
          ? 'bg-[#E3F6F0] text-[#046C4E]'
          : 'bg-[#FFF1E6] text-[#C2410C]',
    };
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0D1B2A] flex flex-col pb-28">
      {/* Top Sticky Header */}
      <header className="sticky top-0 inset-x-0 z-40 bg-white border-b border-[#E5ECF4]/80">
        <div className="max-w-3xl mx-auto h-14 px-4 flex items-center gap-3">
          <button
            type="button"
            aria-label="Go back"
            onClick={onBack}
            className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center text-[#0D1B2A] hover:bg-[#EFF4FA] active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19.5px]">arrow_back</span>
          </button>
          <h1 className="text-[14.5px] font-bold text-[#0D1B2A] tracking-tight">Vital Tracker</h1>
        </div>
      </header>

      <div className="w-full max-w-3xl mx-auto">
        {/* Hero Heading & Overall Status Banner */}
        <div className="px-4 pt-4 pb-3 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[18.5px] font-extrabold text-[#0D1B2A] tracking-tight">
              Health Vitals
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold">
              <span className="material-symbols-outlined material-symbols-filled text-[12px]">
                verified
              </span>
              <span>Synced • Today</span>
            </span>
          </div>

          <div className="rounded-2xl bg-[#EFFAF5] border border-[#057A55]/25 p-3.5 flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#D1F5E5] text-[#046C4E] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined material-symbols-filled text-[20.5px]">
                  monitor_heart
                </span>
              </div>
              <div className="min-w-0">
                <span className="block text-[12.5px] font-extrabold uppercase tracking-wider text-[#046C4E]">
                  OVERALL STATUS
                </span>
                <p className="text-[13.5px] font-extrabold text-[#0D1B2A] leading-snug truncate">
                  {normalCount === 4 ? 'All 4 Vitals Normal' : `${normalCount} of 4 Vitals Normal`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenLogVital('bp')}
              className="h-10 px-4 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[12.5px] font-semibold flex items-center gap-1 shadow-sm active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px] font-bold">add</span>
              <span>Log Vital</span>
            </button>
          </div>
        </div>

        {/* Category Tabs Bar */}
        <div className="px-4 pt-2 bg-gradient-to-r from-[#EEF4FB] via-[#F1F3FC] to-[#FCEEEB] border-b border-[#D8E3EF]/60">
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'all' as VitalTab, label: 'All', icon: 'monitor_heart' },
              { id: 'heart-bp' as VitalTab, label: 'Heart & BP', icon: 'favorite' },
              { id: 'sugar' as VitalTab, label: 'Sugar', icon: 'water_drop' },
              { id: 'spo2-temp' as VitalTab, label: 'SpO2', icon: 'spo2' },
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
                    className={`material-symbols-outlined text-[17.5px] ${
                      active ? 'text-[#125db2]' : 'text-[#546882]'
                    }`}
                  >
                    {tab.icon}
                  </span>
                  <span
                    className={`text-[12.5px] leading-tight whitespace-nowrap truncate max-w-full ${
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

        {/* Metrics & Logs */}
        <main className="px-4 pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[13.5px] font-bold text-[#0D1B2A]">Today&apos;s Vitals</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold">
              {visibleMetricCount} {visibleMetricCount === 1 ? 'Metric' : 'Metrics'}
            </span>
          </div>

          <div className="space-y-3.5">
            {/* 1. Blood Pressure Card */}
            {(activeTab === 'all' || activeTab === 'heart-bp') && (
              <div
                onClick={() => onOpenLogVital('bp')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenLogVital('bp')}
                className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#FFF0F3] border border-[#FECDD3] text-[#E11D48] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19.5px]">monitor_heart</span>
                    </div>
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#FFE4E8] text-[#BE123C] text-[12.5px] font-bold uppercase tracking-wide">
                        BLOOD PRESSURE
                      </span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-[20.5px] font-extrabold text-[#0D1B2A] tabular-nums leading-none">
                          {latestBp.bpSystolic} / {latestBp.bpDiastolic}
                        </span>
                        <span className="text-[12.5px] font-medium text-[#64748B]">mmHg</span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold shrink-0">
                    <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                      check_circle
                    </span>
                    {bpNormal ? 'Normal' : 'Elevated'}
                  </span>
                </div>

                <div className="rounded-xl bg-[#FFF5F7] border border-[#FFE4E8] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <Sparkline color="#C5221F" points="4,22 24,18 44,20 64,14 84,18 104,15 118,16" />
                  <div className="text-right">
                    <p className="text-[12.5px] font-bold text-[#0D1B2A] tabular-nums">
                      7-Day Avg: {avgSys}/{avgDia}
                    </p>
                    <p className="text-[12.5px] text-[#64748B]">{latestBp.recordedAt}</p>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Heart Rate Card */}
            {(activeTab === 'all' || activeTab === 'heart-bp') && (
              <div
                onClick={() => onOpenLogVital('hr')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenLogVital('hr')}
                className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF0FF] border border-[#DCE1FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19.5px]">favorite</span>
                    </div>
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#E6E9FF] text-[#4338CA] text-[12.5px] font-bold uppercase tracking-wide">
                        HEART RATE
                      </span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-[20.5px] font-extrabold text-[#0D1B2A] tabular-nums leading-none">
                          {latestHr.pulse}
                        </span>
                        <span className="text-[12.5px] font-medium text-[#64748B]">bpm • Resting</span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold shrink-0">
                    <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                      check_circle
                    </span>
                    {hrNormal ? 'Optimal' : 'Check'}
                  </span>
                </div>

                <div className="rounded-xl bg-[#F5F6FF] border border-[#E6E9FF] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <Sparkline color="#4F46E5" points="4,18 24,22 44,15 64,18 84,13 104,17 118,15" />
                  <div className="text-right">
                    <p className="text-[12.5px] font-bold text-[#0D1B2A] tabular-nums">
                      Range: 64–88 bpm
                    </p>
                    <p className="text-[12.5px] text-[#64748B]">{latestHr.recordedAt}</p>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Blood Glucose Card */}
            {(activeTab === 'all' || activeTab === 'sugar') && (
              <div
                onClick={() => onOpenLogVital('sugar')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenLogVital('sugar')}
                className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#EAF3FF] border border-[#D3E6FF] text-[#1D63B8] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19.5px]">water_drop</span>
                    </div>
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#E1EFFD] text-[#1D63B8] text-[12.5px] font-bold uppercase tracking-wide">
                        BLOOD GLUCOSE
                      </span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-[20.5px] font-extrabold text-[#0D1B2A] tabular-nums leading-none">
                          {latestSugar.sugarFasting}
                        </span>
                        <span className="text-[12.5px] font-medium text-[#64748B]">
                          mg/dL • {latestSugar.sugarType ?? 'Fasting'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold shrink-0">
                    <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                      check_circle
                    </span>
                    {sugarNormal ? 'Normal' : 'Monitor'}
                  </span>
                </div>

                <div className="rounded-xl bg-[#F0F7FF] border border-[#DCEBFF] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <Sparkline color="#0284C7" points="4,22 24,19 44,17 64,20 84,15 104,16 118,13" />
                  <div className="text-right">
                    <p className="text-[12.5px] font-bold text-[#0D1B2A] tabular-nums">
                      Target: &lt;100 mg/dL
                    </p>
                    <p className="text-[12.5px] text-[#64748B]">{latestSugar.recordedAt}</p>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Oxygen & Temperature Card */}
            {(activeTab === 'all' || activeTab === 'spo2-temp') && (
              <div
                onClick={() => onOpenLogVital('spo2-temp')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenLogVital('spo2-temp')}
                className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold uppercase tracking-wide">
                    OXYGEN &amp; TEMPERATURE
                  </span>
                  <span className="text-[12.5px] font-medium text-[#64748B]">
                    {latestSpo2.recordedAt}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#EFFAF5] border border-[#A7F3D0]/70 p-3">
                    <div className="flex items-center justify-between">
                      <span className="material-symbols-outlined text-[17.5px] text-[#046C4E]">
                        spo2
                      </span>
                      <span className="text-[12.5px] font-bold text-[#046C4E]">SpO2</span>
                    </div>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-[20.5px] font-extrabold text-[#0D1B2A] tabular-nums leading-none">
                        {latestSpo2.spo2}
                      </span>
                      <span className="text-[12.5px] font-semibold text-[#64748B]">%</span>
                    </div>
                    <p className="text-[12.5px] font-semibold text-[#046C4E] mt-1">
                      Optimal (95–100%)
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FFF9EB] border border-[#FDE68A]/80 p-3">
                    <div className="flex items-center justify-between">
                      <span className="material-symbols-outlined text-[17.5px] text-[#B45309]">
                        device_thermostat
                      </span>
                      <span className="text-[12.5px] font-bold text-[#B45309]">Temp</span>
                    </div>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-[20.5px] font-extrabold text-[#0D1B2A] tabular-nums leading-none">
                        {(latestSpo2.temperature ?? 98.4).toFixed(1)}
                      </span>
                      <span className="text-[12.5px] font-semibold text-[#64748B]">°F</span>
                    </div>
                    <p className="text-[12.5px] font-semibold text-[#B45309] mt-1">Normal Range</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Recent Vital Logs */}
          <section className="pt-1 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[13.5px] font-bold text-[#0D1B2A]">Recent Vital Logs</h3>
              <button
                type="button"
                onClick={() => {
                  setShowAllHistory((s) => !s);
                  onNotify(showAllHistory ? 'Showing recent logs' : 'Showing full vital log history');
                }}
                className="text-[12.5px] font-semibold text-[#00695C] hover:underline cursor-pointer"
              >
                {showAllHistory ? 'Show Less' : 'History'}
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-[#E5ECF4] shadow-xs divide-y divide-[#EEF2F7]">
              {filteredLogs.length === 0 ? (
                <div className="p-5 text-center text-[12.5px] text-[#64748B]">
                  No readings logged in this category yet. Tap <strong>+ Log Vital</strong> to add one.
                </div>
              ) : (
                filteredLogs.map((entry) => {
                  const row = formatLogRow(entry);
                  return (
                    <div key={entry.id} className="p-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-bold text-[#0D1B2A] truncate">
                          {row.title}
                        </p>
                        <p className="text-[12.5px] text-[#64748B] mt-0.5 truncate">{row.sub}</p>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[12.5px] font-bold shrink-0 ${row.badgeClass}`}
                      >
                        {row.badge}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* Screen B: Log Vital Reading */
export function LogVitalScreen({
  patient,
  latestVital,
  initialTab = 'bp',
  onBack,
  onSaveVital,
}: {
  patient: PatientProfile;
  latestVital: VitalEntry;
  initialTab?: LogVitalTab;
  onBack: () => void;
  onSaveVital: (entry: VitalEntry) => void;
}) {
  const [activeTab, setActiveTab] = useState<LogVitalTab>(initialTab);
  const [systolic, setSystolic] = useState('118');
  const [diastolic, setDiastolic] = useState('78');
  const [pulse, setPulse] = useState('72');
  const [glucose, setGlucose] = useState('94');
  const [sugarType, setSugarType] = useState<'Fasting' | 'Post-Meal' | 'Random'>('Fasting');
  const [spo2, setSpo2] = useState('98');
  const [temperature, setTemperature] = useState('98.4');
  const [dateLabel, setDateLabel] = useState('15 Oct 2024');
  const [timeLabel, setTimeLabel] = useState('08:30 AM');
  const [source, setSource] = useState<DeviceSource>('Home Monitor');
  const [notes, setNotes] = useState('');

  const bpStatus =
    Number(systolic) < 120 && Number(diastolic) < 80
      ? { label: 'Normal', cls: 'bg-[#E3F6F0] text-[#046C4E]' }
      : Number(systolic) < 135
        ? { label: 'Elevated', cls: 'bg-[#FFF1E6] text-[#C2410C]' }
        : { label: 'High', cls: 'bg-[#FFE4E8] text-[#BE123C]' };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: VitalEntry = {
      id: `v-${Date.now()}`,
      recordedAt: `${dateLabel}, ${timeLabel}`,
      bpSystolic: activeTab === 'bp' ? Number(systolic) || 118 : latestVital.bpSystolic,
      bpDiastolic: activeTab === 'bp' ? Number(diastolic) || 78 : latestVital.bpDiastolic,
      pulse:
        activeTab === 'bp' || activeTab === 'hr'
          ? Number(pulse) || 72
          : latestVital.pulse,
      sugarFasting: activeTab === 'sugar' ? Number(glucose) || 94 : latestVital.sugarFasting,
      spo2: activeTab === 'spo2-temp' ? Number(spo2) || 98 : latestVital.spo2,
      temperature:
        activeTab === 'spo2-temp'
          ? Number(temperature) || 98.4
          : latestVital.temperature ?? 98.4,
      source,
      notes: notes.trim() || undefined,
      category: activeTab,
      sugarType,
    };
    onSaveVital(newEntry);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0D1B2A] flex flex-col pb-10">
      {/* Top Sticky Header */}
      <header className="sticky top-0 inset-x-0 z-40 bg-white border-b border-[#E5ECF4]/80">
        <div className="max-w-3xl mx-auto h-14 px-4 flex items-center gap-3">
          <button
            type="button"
            aria-label="Go back"
            onClick={onBack}
            className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center text-[#0D1B2A] hover:bg-[#EFF4FA] active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19.5px]">arrow_back</span>
          </button>
          <h1 className="text-[14.5px] font-bold text-[#0D1B2A] tracking-tight">
            Log Vital Reading
          </h1>
        </div>
      </header>

      <div className="w-full max-w-3xl mx-auto">
        {/* New Measurement Heading + Patient Pill */}
        <div className="px-4 pt-4 pb-3 flex items-center justify-between gap-2">
          <h2 className="text-[18.5px] font-extrabold text-[#0D1B2A] tracking-tight">
            New Measurement
          </h2>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF3FF] text-[#046C4E] text-[12.5px] font-semibold">
            <span className="material-symbols-outlined text-[13px] text-[#1D63B8]">
              account_circle
            </span>
            <span className="max-w-[130px] truncate">{patient.name}</span>
          </span>
        </div>

        {/* Category Tabs Bar */}
        <div className="px-4 pt-2 bg-gradient-to-r from-[#EEF4FB] via-[#F1F3FC] to-[#FCEEEB] border-b border-[#D8E3EF]/60">
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'bp' as LogVitalTab, label: 'BP', icon: 'monitor_heart' },
              { id: 'hr' as LogVitalTab, label: 'Pulse', icon: 'favorite' },
              { id: 'sugar' as LogVitalTab, label: 'Sugar', icon: 'water_drop' },
              { id: 'spo2-temp' as LogVitalTab, label: 'SpO2', icon: 'spo2' },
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
                    className={`material-symbols-outlined text-[17.5px] ${
                      active ? 'text-[#125db2]' : 'text-[#546882]'
                    }`}
                  >
                    {tab.icon}
                  </span>
                  <span
                    className={`text-[12.5px] leading-tight whitespace-nowrap truncate max-w-full ${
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="px-4 pt-4 space-y-4">
          {/* Dynamic Vital Value Card */}
          <section className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3.5">
            {activeTab === 'bp' && (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#FFF0F3] border border-[#FECDD3] text-[#E11D48] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19.5px]">monitor_heart</span>
                    </div>
                    <div>
                      <h3 className="text-[13.5px] font-bold text-[#0D1B2A]">Blood Pressure</h3>
                      <p className="text-[12.5px] text-[#64748B]">Normal target: &lt; 120 / 80 mmHg</p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[12.5px] font-bold shrink-0 ${bpStatus.cls}`}
                  >
                    <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                      check_circle
                    </span>
                    {bpStatus.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="rounded-xl bg-[#FFF6F7] border border-[#FECDD3]/80 p-3 block">
                    <span className="text-[12.5px] font-bold text-[#BE123C]">Systolic (Top)</span>
                    <div className="flex items-baseline justify-between gap-1 mt-1.5">
                      <input
                        type="number"
                        min={60}
                        max={240}
                        value={systolic}
                        onChange={(e) => setSystolic(e.target.value)}
                        className="w-full bg-transparent text-[20.5px] font-extrabold text-[#0D1B2A] focus:outline-none tabular-nums"
                      />
                      <span className="text-[12.5px] font-medium text-[#64748B] shrink-0">mmHg</span>
                    </div>
                  </label>
                  <label className="rounded-xl bg-[#FFF6F7] border border-[#FECDD3]/80 p-3 block">
                    <span className="text-[12.5px] font-bold text-[#BE123C]">Diastolic (Bottom)</span>
                    <div className="flex items-baseline justify-between gap-1 mt-1.5">
                      <input
                        type="number"
                        min={40}
                        max={150}
                        value={diastolic}
                        onChange={(e) => setDiastolic(e.target.value)}
                        className="w-full bg-transparent text-[20.5px] font-extrabold text-[#0D1B2A] focus:outline-none tabular-nums"
                      />
                      <span className="text-[12.5px] font-medium text-[#64748B] shrink-0">mmHg</span>
                    </div>
                  </label>
                </div>

                <label className="rounded-xl bg-[#F4F8FB] border border-[#E5ECF4] px-3.5 py-2.5 flex items-center justify-between gap-3">
                  <span className="text-[12.5px] font-semibold text-[#0D1B2A]">Pulse (Optional)</span>
                  <div className="flex items-baseline gap-1.5">
                    <input
                      type="number"
                      min={35}
                      max={200}
                      value={pulse}
                      onChange={(e) => setPulse(e.target.value)}
                      className="w-16 text-right bg-transparent text-[15.5px] font-extrabold text-[#005A52] focus:outline-none tabular-nums"
                    />
                    <span className="text-[12.5px] text-[#64748B] font-medium">bpm</span>
                  </div>
                </label>
              </>
            )}

            {activeTab === 'hr' && (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF0FF] border border-[#DCE1FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19.5px]">favorite</span>
                    </div>
                    <div>
                      <h3 className="text-[13.5px] font-bold text-[#0D1B2A]">Heart Rate</h3>
                      <p className="text-[12.5px] text-[#64748B]">Normal resting: 60 – 100 bpm</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold">
                    <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                      check_circle
                    </span>
                    Optimal
                  </span>
                </div>
                <label className="rounded-xl bg-[#F5F6FF] border border-[#DCE1FF] p-3.5 block">
                  <span className="text-[12.5px] font-bold text-[#4338CA]">Beats Per Minute</span>
                  <div className="flex items-baseline justify-between gap-2 mt-1.5">
                    <input
                      type="number"
                      min={35}
                      max={220}
                      value={pulse}
                      onChange={(e) => setPulse(e.target.value)}
                      className="w-full bg-transparent text-[22.5px] font-extrabold text-[#0D1B2A] focus:outline-none tabular-nums"
                    />
                    <span className="text-[12.5px] font-semibold text-[#64748B]">bpm</span>
                  </div>
                </label>
              </>
            )}

            {activeTab === 'sugar' && (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#EAF3FF] border border-[#D3E6FF] text-[#1D63B8] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19.5px]">water_drop</span>
                    </div>
                    <div>
                      <h3 className="text-[13.5px] font-bold text-[#0D1B2A]">Blood Glucose</h3>
                      <p className="text-[12.5px] text-[#64748B]">Fasting target: &lt; 100 mg/dL</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold">
                    <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                      check_circle
                    </span>
                    {Number(glucose) <= 110 ? 'Normal' : 'Monitor'}
                  </span>
                </div>
                <label className="rounded-xl bg-[#F0F7FF] border border-[#D3E6FF] p-3.5 block">
                  <span className="text-[12.5px] font-bold text-[#1D63B8]">Glucose Level</span>
                  <div className="flex items-baseline justify-between gap-2 mt-1.5">
                    <input
                      type="number"
                      min={40}
                      max={450}
                      value={glucose}
                      onChange={(e) => setGlucose(e.target.value)}
                      className="w-full bg-transparent text-[22.5px] font-extrabold text-[#0D1B2A] focus:outline-none tabular-nums"
                    />
                    <span className="text-[12.5px] font-semibold text-[#64748B]">mg/dL</span>
                  </div>
                </label>
                <div className="flex items-center gap-2">
                  {(['Fasting', 'Post-Meal', 'Random'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSugarType(t)}
                      className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                        sugarType === t
                          ? 'bg-[#00695C] text-white'
                          : 'bg-[#EFF4FA] text-[#475569] hover:bg-[#E2E8F0]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'spo2-temp' && (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#EFFAF5] border border-[#A7F3D0] text-[#046C4E] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19.5px]">spo2</span>
                    </div>
                    <div>
                      <h3 className="text-[13.5px] font-bold text-[#0D1B2A]">
                        Oxygen &amp; Temperature
                      </h3>
                      <p className="text-[12.5px] text-[#64748B]">Optimal: 95–100% • 97.8–99.1°F</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[12.5px] font-bold">
                    <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                      check_circle
                    </span>
                    Normal
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="rounded-xl bg-[#EFFAF5] border border-[#A7F3D0]/80 p-3 block">
                    <span className="text-[12.5px] font-bold text-[#046C4E]">SpO2 Oxygen</span>
                    <div className="flex items-baseline justify-between gap-1 mt-1.5">
                      <input
                        type="number"
                        min={70}
                        max={100}
                        value={spo2}
                        onChange={(e) => setSpo2(e.target.value)}
                        className="w-full bg-transparent text-[20.5px] font-extrabold text-[#0D1B2A] focus:outline-none tabular-nums"
                      />
                      <span className="text-[12.5px] font-medium text-[#64748B]">%</span>
                    </div>
                  </label>
                  <label className="rounded-xl bg-[#FFF9EB] border border-[#FDE68A]/80 p-3 block">
                    <span className="text-[12.5px] font-bold text-[#B45309]">Temperature</span>
                    <div className="flex items-baseline justify-between gap-1 mt-1.5">
                      <input
                        type="number"
                        step="0.1"
                        min={94}
                        max={106}
                        value={temperature}
                        onChange={(e) => setTemperature(e.target.value)}
                        className="w-full bg-transparent text-[20.5px] font-extrabold text-[#0D1B2A] focus:outline-none tabular-nums"
                      />
                      <span className="text-[12.5px] font-medium text-[#64748B]">°F</span>
                    </div>
                  </label>
                </div>
              </>
            )}
          </section>

          {/* Measurement Details Card */}
          <section className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3.5">
            <h3 className="text-[13px] font-bold text-[#0D1B2A]">Measurement Details</h3>

            <div className="grid grid-cols-2 gap-3">
              <label className="rounded-xl bg-[#F4F8FB] border border-[#E5ECF4] px-3 py-2.5 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[15px] text-[#00695C] shrink-0">
                  calendar_today
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium text-[#64748B]">Date</span>
                  <input
                    type="text"
                    value={dateLabel}
                    onChange={(e) => setDateLabel(e.target.value)}
                    className="w-full bg-transparent text-[12.5px] font-bold text-[#0D1B2A] focus:outline-none"
                  />
                </div>
              </label>

              <label className="rounded-xl bg-[#F4F8FB] border border-[#E5ECF4] px-3 py-2.5 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[15px] text-[#00695C] shrink-0">
                  schedule
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium text-[#64748B]">Time</span>
                  <input
                    type="text"
                    value={timeLabel}
                    onChange={(e) => setTimeLabel(e.target.value)}
                    className="w-full bg-transparent text-[12.5px] font-bold text-[#0D1B2A] focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <div>
              <p className="text-[12.5px] font-semibold text-[#475569] mb-2">Measured Using</p>
              <div className="flex items-center flex-wrap gap-2">
                {(['Home Monitor', 'Smartwatch', 'Hospital OPD'] as DeviceSource[]).map((dev) => {
                  const active = source === dev;
                  return (
                    <button
                      key={dev}
                      type="button"
                      onClick={() => setSource(dev)}
                      className={`px-3.5 py-2 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#005A52] text-white shadow-xs'
                          : 'bg-[#EFF4FA] text-[#475569] hover:bg-[#E2E8F0]'
                      }`}
                    >
                      {dev}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block">
              <span className="text-[12.5px] font-semibold text-[#475569]">Notes (Optional)</span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add symptoms, posture, or medication notes..."
                className="mt-1.5 w-full rounded-xl bg-[#F8FAFC] border border-[#94A3B8]/60 focus:border-[#00695C] focus:ring-2 focus:ring-[#00695C]/15 px-3.5 py-2.5 text-[12.5px] text-[#0D1B2A] placeholder:text-[#64748B] focus:outline-none resize-none"
              />
            </label>
          </section>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[12.5px] font-semibold flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17.5px]">check_circle</span>
            <span>Save Vital Reading</span>
          </button>
        </form>
      </div>
    </div>
  );
}
