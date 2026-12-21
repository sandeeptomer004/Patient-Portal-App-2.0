import React, { useMemo, useState } from 'react';
import {
  LabReportItem,
  PatientProfile,
  PrescriptionItem,
  WalletTransaction,
} from '../types';

export type BillingTab = 'hospital-bill' | 'receipts' | 'transactions';
type RecordsTab = 'diagnostic' | 'prescription' | 'discharge' | 'lab';
type DateFilter = '6m' | '2024' | 'all' | 'custom';

interface HospitalBillItem {
  id: string;
  billNo: string;
  category: 'OPD BILL' | 'CONSUMABLE BILL' | 'LAB BILL';
  department: string;
  title: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Due';
  location: string;
  lineItems: Array<{ name: string; qty: string; price: number }>;
}

const INITIAL_HOSPITAL_BILLS: HospitalBillItem[] = [
  {
    id: 'hb-1',
    billNo: 'WDL-CON-2024-3182',
    category: 'CONSUMABLE BILL',
    department: 'IPD Pharmacy & Consumables',
    title: 'Cardiac Monitoring & Sterile Consumables',
    date: '14 Oct 2024, 11:20 AM',
    amount: 1850,
    status: 'Paid',
    location: 'Tower B • Ward 304 • Alipore',
    lineItems: [
      { name: 'Disposable ECG Electrodes (Pack of 10)', qty: '1', price: 450 },
      { name: 'IV Cannula & Sterile Dressing Kit', qty: '2', price: 620 },
      { name: 'Oxygen Nasal Cannula & Tubing', qty: '1', price: 780 },
    ],
  },
  {
    id: 'hb-2',
    billNo: 'WDL-OPD-2024-8841',
    category: 'OPD BILL',
    department: 'Cardiology OPD',
    title: 'Dr. Atul Kumar Singh • Cardiology Consult',
    date: '12 Oct 2024, 10:40 AM',
    amount: 1200,
    status: 'Paid',
    location: 'Room 204, Tower B • Alipore',
    lineItems: [
      { name: 'Sr. Interventional Cardiologist Consultation', qty: '1', price: 1200 },
      { name: 'OPD Token & Vitals Screening', qty: '1', price: 0 },
    ],
  },
  {
    id: 'hb-3',
    billNo: 'WDL-LAB-2024-7704',
    category: 'LAB BILL',
    department: 'NABL Pathology',
    title: 'Executive Full Body Checkup (78 Params)',
    date: '02 Oct 2024, 08:30 AM',
    amount: 2499,
    status: 'Paid',
    location: 'NABL Pathology • Home Collection',
    lineItems: [
      { name: 'Woodlands Executive Full Body Package', qty: '1', price: 2499 },
      { name: 'Home Phlebotomist Collection Fee', qty: '1', price: 0 },
    ],
  },
];

/* Screen C: Bills & Payments (Billing & WalleTree) */
export function BillingWalletScreen({
  patient,
  walletBalance,
  transactions,
  initialTab = 'transactions',
  onBack,
  onOpenTopUp,
  onNotify,
}: {
  patient: PatientProfile;
  walletBalance: number;
  transactions: WalletTransaction[];
  initialTab?: BillingTab;
  onBack: () => void;
  onOpenTopUp: () => void;
  onNotify: (msg: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<BillingTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [autoPay, setAutoPay] = useState(true);
  const [txFilter, setTxFilter] = useState<'all' | 'credit' | 'debit'>('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<{
    title: string;
    ref: string;
    date: string;
    amount: number;
    mode: string;
    status: string;
    details: Array<{ name: string; price: number }>;
  } | null>(null);

  const q = searchQuery.trim().toLowerCase();

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      if (txFilter !== 'all' && tx.type !== txFilter) return false;
      if (!q) return true;
      return (
        tx.title.toLowerCase().includes(q) ||
        tx.subtitle.toLowerCase().includes(q) ||
        tx.ref.toLowerCase().includes(q)
      );
    });
  }, [q, transactions, txFilter]);

  const filteredBills = useMemo(() => {
    return INITIAL_HOSPITAL_BILLS.filter((b) => {
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.billNo.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.department.toLowerCase().includes(q)
      );
    });
  }, [q]);

  const receiptsList = useMemo(() => {
    return transactions
      .filter((tx) => tx.type === 'debit')
      .filter((tx) => {
        if (!q) return true;
        return (
          tx.title.toLowerCase().includes(q) ||
          tx.ref.toLowerCase().includes(q) ||
          tx.subtitle.toLowerCase().includes(q)
        );
      });
  }, [q, transactions]);

  const downloadSlip = (title: string, ref: string, amount: number, date: string) => {
    const content = [
      'WOODLANDS MULTISPECIALITY HOSPITAL - OFFICIAL BILLING SLIP',
      `Patient: ${patient.name} (UHID: ${patient.uhid})`,
      `Description: ${title}`,
      `Reference: ${ref}`,
      `Date: ${date}`,
      `Amount: ₹${amount.toLocaleString('en-IN')}.00`,
      'Status: Settled / Verified by Woodlands Alipore Accounts',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${ref}-Receipt.txt`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded receipt slip (${ref})`);
  };

  const getTxVisuals = (tx: WalletTransaction) => {
    if (tx.type === 'credit') {
      return {
        tag: 'WALLETREE CREDIT',
        tagCls: 'bg-[#E3F6F0] text-[#046C4E]',
        sourceTag: 'UPI',
        icon: 'south_west',
        iconBox: 'bg-[#E3F6F0] text-[#046C4E]',
        status: 'Success',
        footerLeft: 'Credited to WalleTree Balance',
        actionLabel: 'Download Slip',
        actionIcon: 'download',
      };
    }
    const isLab =
      tx.title.toLowerCase().includes('lab') ||
      tx.title.toLowerCase().includes('lipid') ||
      tx.title.toLowerCase().includes('checkup') ||
      tx.title.toLowerCase().includes('package') ||
      tx.subtitle.toLowerCase().includes('nabl');
    if (isLab) {
      return {
        tag: 'LAB & PACKAGE',
        tagCls: 'bg-[#EEF0FF] text-[#4F46E5]',
        sourceTag: 'WalleTree',
        icon: 'biotech',
        iconBox: 'bg-[#EEF0FF] text-[#4F46E5]',
        status: 'Settled',
        footerLeft: tx.subtitle,
        actionLabel: 'View Receipt',
        actionIcon: 'visibility',
      };
    }
    return {
      tag: 'OPD PAYMENT',
      tagCls: 'bg-[#EAF3FF] text-[#1D63B8]',
      sourceTag: 'WalleTree',
      icon: 'north_east',
      iconBox: 'bg-[#EAF3FF] text-[#1D63B8]',
      status: 'Settled',
      footerLeft: tx.subtitle,
      actionLabel: 'View Receipt',
      actionIcon: 'visibility',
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
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <h1 className="text-[13.5px] font-bold text-[#0D1B2A] tracking-tight">
            Bills &amp; Payments
          </h1>
        </div>
      </header>

      <div className="w-full max-w-3xl mx-auto">
        {/* Heading + WalleTree Gold Card + Search */}
        <div className="px-4 pt-4 pb-3 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px] font-extrabold text-[#0D1B2A] tracking-tight">
              Billing &amp; WalleTree
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF3FF] text-[#046C4E] text-[11.5px] font-bold font-mono">
              <span className="material-symbols-outlined material-symbols-filled text-[11px] text-[#057A55]">
                verified
              </span>
              <span>UHID: {patient.uhid}</span>
            </span>
          </div>

          {/* Warm Gold WalleTree Privilege Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#FFFDF7] via-[#FFF9EB] to-[#FFF2D6] border border-[#F3D58D] p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#FDE68A]/80 text-[#92400E] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined material-symbols-filled text-[18px]">
                    account_balance_wallet
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#92400E]">
                      MY WALLETREE
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold">
                      Active
                    </span>
                  </div>
                  <p className="text-[17.5px] font-extrabold text-[#0D1B2A] tabular-nums leading-tight mt-0.5 truncate">
                    ₹{walletBalance.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenTopUp}
                className="h-10 px-4 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center gap-1 shadow-sm active:scale-95 transition-all shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[13px] font-bold">add</span>
                <span>Top Up</span>
              </button>
            </div>

            <div className="pt-2.5 border-t border-[#F3D58D]/60 flex items-center justify-between gap-2 text-[11.5px]">
              <span className="flex items-center gap-1 text-[#546882] font-medium truncate">
                <span className="material-symbols-outlined text-[12px] text-[#D97706]">bolt</span>
                <span>Instant cashless OPD &amp; IPD settlement</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setAutoPay((v) => {
                    const next = !v;
                    onNotify(next ? 'WalleTree Auto-Pay enabled' : 'WalleTree Auto-Pay paused');
                    return next;
                  });
                }}
                className="font-bold text-[#00695C] hover:underline shrink-0 cursor-pointer"
              >
                {autoPay ? 'Auto-Pay On' : 'Auto-Pay Off'}
              </button>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="relative">
            <div className="flex items-center h-12 rounded-2xl bg-white border border-[#94A3B8]/60 focus-within:border-[#057A55] focus-within:ring-2 focus-within:ring-[#057A55]/15 px-3.5 gap-2.5 shadow-xs transition-all">
              <span className="material-symbols-outlined text-[16px] text-[#334155]">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search transactions, bills, receipts..."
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
                aria-label="Filter transactions"
                onClick={() => setShowFilterMenu((v) => !v)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  txFilter !== 'all'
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
                <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] py-1.5 z-30">
                  {[
                    { id: 'all' as const, label: 'All Entries' },
                    { id: 'credit' as const, label: 'Credits / Top-Ups' },
                    { id: 'debit' as const, label: 'Hospital Payments' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setTxFilter(opt.id);
                        setShowFilterMenu(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-[11.5px] font-semibold flex items-center justify-between hover:bg-[#F5F8FC] cursor-pointer ${
                        txFilter === opt.id ? 'text-[#125db2] bg-[#EBF3FC]' : 'text-[#001630]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {txFilter === opt.id && (
                        <span className="material-symbols-outlined text-[13px]">check</span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* 3-Tab Bar */}
        <div className="px-4 pt-2 bg-gradient-to-r from-[#EEF4FB] via-[#F1F3FC] to-[#FCEEEB] border-b border-[#D8E3EF]/60">
          <div className="grid grid-cols-3 gap-1">
            {[
              { id: 'hospital-bill' as BillingTab, label: 'Bills', icon: 'receipt_long' },
              { id: 'receipts' as BillingTab, label: 'Receipts', icon: 'verified' },
              { id: 'transactions' as BillingTab, label: 'Transactions', icon: 'swap_horiz' },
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

        {/* Tab Contents */}
        <main className="px-4 pt-4 space-y-3.5">
          {activeTab === 'transactions' && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-[12.5px] font-bold text-[#0D1B2A]">Latest Transactions</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold">
                  {filteredTransactions.length}{' '}
                  {filteredTransactions.length === 1 ? 'Entry' : 'Entries'}
                </span>
              </div>

              <div className="space-y-3">
                {filteredTransactions.map((tx) => {
                  const meta = getTxVisuals(tx);
                  return (
                    <article
                      key={tx.id}
                      className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBox}`}
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              {meta.icon}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center flex-wrap gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[11.5px] font-bold uppercase tracking-wide ${meta.tagCls}`}
                              >
                                {meta.tag}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-[#F5F8FC] text-[#546882] text-[11.5px] font-semibold">
                                {meta.sourceTag}
                              </span>
                            </div>
                            <h4 className="text-[12px] font-bold text-[#001630] truncate mt-1">
                              {tx.title}
                            </h4>
                            <p className="text-[11.5px] text-[#546882] font-mono mt-0.5 truncate">
                              {tx.ref} • {tx.date}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p
                            className={`text-[12.5px] font-extrabold tabular-nums ${
                              tx.type === 'credit' ? 'text-[#057A55]' : 'text-[#0D1B2A]'
                            }`}
                          >
                            {tx.type === 'credit' ? '+ ' : '- '}₹{tx.amount.toLocaleString('en-IN')}
                          </p>
                          <span className="text-[11.5px] font-bold text-[#057A55]">{meta.status}</span>
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-[#EEF2F7] flex items-center justify-between gap-2 text-[11.5px]">
                        <span className="text-[#64748B] truncate">{meta.footerLeft}</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (tx.type === 'credit') {
                              downloadSlip(tx.title, tx.ref, tx.amount, tx.date);
                            } else {
                              setSelectedReceipt({
                                title: tx.title,
                                ref: tx.ref,
                                date: tx.date,
                                amount: tx.amount,
                                mode: 'WalleTree 1-Tap Settlement',
                                status: 'Settled',
                                details: [{ name: tx.title, price: tx.amount }],
                              });
                            }
                          }}
                          className="inline-flex items-center gap-1 font-bold text-[#00695C] hover:underline shrink-0 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[12px]">
                            {meta.actionIcon}
                          </span>
                          <span>{meta.actionLabel}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'hospital-bill' && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-[12.5px] font-bold text-[#0D1B2A]">
                  Hospital &amp; Consumable Bills
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold">
                  {filteredBills.length} Bills
                </span>
              </div>

              <div className="space-y-3">
                {filteredBills.map((bill) => (
                  <article
                    key={bill.id}
                    className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-[#FFF7E6] text-[#D97706] flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[17px]">
                            receipt_long
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center flex-wrap gap-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[11.5px] font-bold uppercase tracking-wide">
                              {bill.category}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#F5F8FC] text-[#546882] text-[11.5px] font-semibold truncate max-w-full">
                              {bill.department}
                            </span>
                          </div>
                          <h4 className="text-[12px] font-bold text-[#001630] mt-1 leading-snug">
                            {bill.title}
                          </h4>
                          <p className="text-[11.5px] text-[#546882] font-mono mt-0.5 truncate">
                            {bill.billNo} • {bill.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[12.5px] font-extrabold text-[#0D1B2A] tabular-nums">
                          ₹{bill.amount.toLocaleString('en-IN')}
                        </p>
                        <span className="text-[11.5px] font-bold text-[#057A55]">{bill.status}</span>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-[#EEF2F7] flex items-center justify-between gap-2 text-[11.5px]">
                      <span className="text-[#64748B] truncate">{bill.location}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedReceipt({
                            title: bill.title,
                            ref: bill.billNo,
                            date: bill.date,
                            amount: bill.amount,
                            mode: 'Woodlands WalleTree Settlement',
                            status: bill.status,
                            details: bill.lineItems.map((l) => ({
                              name: `${l.name} (x${l.qty})`,
                              price: l.price,
                            })),
                          })
                        }
                        className="inline-flex items-center gap-1 font-bold text-[#00695C] hover:underline shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[12px]">visibility</span>
                        <span>View Itemized Bill</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {activeTab === 'receipts' && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-[12.5px] font-bold text-[#0D1B2A]">Official Receipts</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-[11.5px] font-bold">
                  {receiptsList.length} Receipts
                </span>
              </div>

              <div className="space-y-3">
                {receiptsList.map((rcp) => (
                  <article
                    key={rcp.id}
                    className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[17px]">verified</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="inline-block px-2 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold uppercase tracking-wide">
                            VERIFIED RECEIPT
                          </span>
                          <h4 className="text-[12px] font-bold text-[#001630] mt-1 truncate">
                            {rcp.title}
                          </h4>
                          <p className="text-[11.5px] text-[#546882] font-mono mt-0.5 truncate">
                            {rcp.ref} • {rcp.date}
                          </p>
                        </div>
                      </div>
                      <p className="text-[12.5px] font-extrabold text-[#005A52] tabular-nums shrink-0">
                        ₹{rcp.amount.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedReceipt({
                            title: rcp.title,
                            ref: rcp.ref,
                            date: rcp.date,
                            amount: rcp.amount,
                            mode: 'WalleTree 1-Tap',
                            status: 'Paid in Full',
                            details: [{ name: rcp.title, price: rcp.amount }],
                          })
                        }
                        className="h-9 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[13px]">visibility</span>
                        <span>View Receipt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSlip(rcp.title, rcp.ref, rcp.amount, rcp.date)}
                        className="h-9 rounded-xl bg-[#EAF3FF] hover:bg-[#dcebfa] text-[#0D1B2A] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[13px] text-[#1D63B8]">
                          download
                        </span>
                        <span>Download PDF</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* PCI-DSS Footer */}
          <div className="pt-4 pb-2 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#E3F6F0] text-[#00695C] flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-[16px]">lock</span>
            </div>
            <p className="text-[11.5px] font-bold text-[#475569]">
              256-bit PCI-DSS encrypted hospital billing
            </p>
            <p className="text-[11.5px] text-[#64748B] max-w-[300px] mt-0.5 leading-relaxed">
              All WalleTree deposits and hospital receipts are verified by Woodlands Alipore Accounts.
            </p>
          </div>
        </main>
      </div>

      {/* Receipt / Itemized Bill Preview Modal */}
      {selectedReceipt && (
        <div
          onClick={() => setSelectedReceipt(null)}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/55 backdrop-blur-sm p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E5ECF4]">
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#046C4E]">
                  Woodlands Alipore Accounts
                </span>
                <h3 className="text-[13px] font-bold text-[#0D1B2A]">{selectedReceipt.title}</h3>
                <p className="text-[11.5px] text-[#64748B] font-mono">
                  {selectedReceipt.ref} • {selectedReceipt.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="w-8 h-8 rounded-full bg-[#EFF4FA] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>

            <div className="rounded-xl bg-[#F4F8FB] p-3.5 space-y-2 text-[11.5px]">
              {selectedReceipt.details.map((d, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2">
                  <span className="text-[#475569]">{d.name}</span>
                  <span className="font-bold text-[#0D1B2A] tabular-nums shrink-0">
                    ₹{d.price.toLocaleString('en-IN')}.00
                  </span>
                </div>
              ))}
              <div className="pt-2 border-t border-dashed border-[#CBD5E1] flex items-center justify-between font-bold text-[#0D1B2A]">
                <span>Total ({selectedReceipt.status})</span>
                <span className="text-[13px] text-[#005A52] tabular-nums">
                  ₹{selectedReceipt.amount.toLocaleString('en-IN')}.00
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  downloadSlip(
                    selectedReceipt.title,
                    selectedReceipt.ref,
                    selectedReceipt.amount,
                    selectedReceipt.date
                  )
                }
                className="h-10 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">download</span>
                <span>Download Slip</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="h-10 rounded-xl bg-[#EFF4FA] text-[#0D1B2A] text-[11.5px] font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* Screen D: Medical Records (Health Vault) */
const DIAGNOSTIC_SCANS = [
  {
    id: 'diag-1',
    title: '2D Echocardiography & Color Doppler',
    subTag: 'Cardiology Imaging',
    orderedBy: 'Dr. Atul Kumar Singh',
    date: '14 Sep 2024',
    statusLabel: 'Verified • Normal LVEF 62%',
    facility: 'Woodlands Non-Invasive Cardiac Lab • 1.4 MB',
    summary:
      'Normal LV chamber dimensions and systolic function (LVEF 62%). No regional wall motion abnormality or pericardial effusion.',
  },
  {
    id: 'diag-2',
    title: 'Digital Chest X-Ray (PA View)',
    subTag: 'Radiology',
    orderedBy: 'Dr. Rajesh Sengupta',
    date: '28 Aug 2024',
    statusLabel: 'Verified • Clear Lung Fields',
    facility: 'Woodlands Radiology Suite • 980 KB',
    summary:
      'Both lung fields are clear. Cardiothoracic ratio within normal limits. No active pulmonary consolidation or pleural effusion.',
  },
];

const DISCHARGE_SUMMARIES = [
  {
    id: 'dis-1',
    title: 'Daycare Cardiac Evaluation & Observation',
    subTag: 'IPD Summary',
    orderedBy: 'Dr. Atul Kumar Singh',
    date: '14 Sep 2024',
    statusLabel: 'Signed • Discharged Stable',
    facility: 'Tower A, Cardiac Daycare • 740 KB',
    summary:
      'Admitted for routine stress cardiac evaluation and Holter review. Hemodynamically stable throughout stay. Discharged with preventive statin & antihypertensive regimen.',
  },
];

export function MedicalRecordsScreen({
  patient,
  allPatients,
  onSwitchPatient,
  reports,
  prescriptions,
  onBack,
  onMarkReportRead,
  onRequestRefill,
  onNotify,
}: {
  patient: PatientProfile;
  allPatients: PatientProfile[];
  onSwitchPatient: (id: string) => void;
  reports: LabReportItem[];
  prescriptions: PrescriptionItem[];
  onBack: () => void;
  onMarkReportRead: (id: string) => void;
  onRequestRefill: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<RecordsTab>('lab');
  const [dateFilter, setDateFilter] = useState<DateFilter>('6m');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPatientPicker, setShowPatientPicker] = useState(false);
  const [viewerModal, setViewerModal] = useState<{
    badge: string;
    title: string;
    doctor: string;
    date: string;
    summary: string;
    rows: Array<{ label: string; value: string; note?: string; high?: boolean }>;
  } | null>(null);

  const q = searchQuery.trim().toLowerCase();

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.orderedBy.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });
  }, [q, reports]);

  const filteredDiagnostics = useMemo(() => {
    return DIAGNOSTIC_SCANS.filter((d) => {
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.orderedBy.toLowerCase().includes(q) ||
        d.subTag.toLowerCase().includes(q)
      );
    });
  }, [q]);

  const filteredPrescriptions = useMemo(() => {
    return prescriptions.filter((rx) => {
      if (!q) return true;
      return (
        rx.doctorName.toLowerCase().includes(q) ||
        rx.specialty.toLowerCase().includes(q) ||
        rx.medications.some((m) => m.name.toLowerCase().includes(q))
      );
    });
  }, [prescriptions, q]);

  const filteredDischarges = useMemo(() => {
    return DISCHARGE_SUMMARIES.filter((ds) => {
      if (!q) return true;
      return ds.title.toLowerCase().includes(q) || ds.orderedBy.toLowerCase().includes(q);
    });
  }, [q]);

  const downloadRecordPdf = (title: string, summary: string) => {
    const content = [
      'WOODLANDS MULTISPECIALITY HOSPITAL - ABHA HEALTH VAULT RECORD',
      `Patient: ${patient.name} (UHID: ${patient.uhid} | ABHA: ${patient.abhaId})`,
      `Document: ${title}`,
      `Summary: ${summary}`,
      'Verified by Woodlands Hospital NABL / Clinical Records Department',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.replace(/[^a-zA-Z0-9]+/g, '-')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded "${title}"`);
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
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <h1 className="text-[13.5px] font-bold text-[#0D1B2A] tracking-tight">Medical Records</h1>
        </div>
      </header>

      <div className="w-full max-w-3xl mx-auto">
        {/* Health Vault Header + Patient Switcher + Search */}
        <div className="px-4 pt-4 pb-3 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px] font-extrabold text-[#0D1B2A] tracking-tight">
              Health Vault
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold">
              <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                verified
              </span>
              <span>ABHA Linked • Alipore</span>
            </span>
          </div>

          {/* Patient Switcher Strip */}
          <div className="bg-white rounded-2xl p-3 border border-[#E5ECF4] shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#EAF3FF] text-[#1D63B8] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">account_circle</span>
              </div>
              <div className="min-w-0">
                <span className="block text-[11.5px] text-[#64748B] font-medium">
                  Showing records for
                </span>
                <p className="text-[11.5px] font-bold text-[#0D1B2A] truncate">
                  {patient.name} ({patient.relation})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPatientPicker(true)}
              className="h-9 px-3.5 rounded-full bg-[#EAF3FF] hover:bg-[#dcebfa] text-[#0D1B2A] text-[11.5px] font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <span>Switch</span>
              <span className="material-symbols-outlined text-[12px] text-[#1D63B8]">
                swap_horiz
              </span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex items-center h-12 rounded-2xl bg-white border border-[#E2E8F0] focus-within:border-[#057A55] focus-within:ring-2 focus-within:ring-[#057A55]/15 px-3.5 gap-2.5 shadow-xs transition-all">
            <span className="material-symbols-outlined text-[16px] text-[#334155]">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tests, doctors, scans, RX..."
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
              aria-label="Toggle date range"
              onClick={() =>
                setDateFilter((d) => (d === '6m' ? '2024' : d === '2024' ? 'all' : '6m'))
              }
              className="w-8 h-8 rounded-lg bg-[#EAF3FF] text-[#1D63B8] hover:bg-[#dcebfa] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">tune</span>
            </button>
          </div>
        </div>

        {/* 4-Tab Bar */}
        <div className="px-4 pt-2 bg-gradient-to-r from-[#EEF4FB] via-[#F1F3FC] to-[#FCEEEB] border-b border-[#D8E3EF]/60">
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'lab' as RecordsTab, label: 'Lab', icon: 'biotech' },
              { id: 'diagnostic' as RecordsTab, label: 'Scans', icon: 'radiology' },
              { id: 'prescription' as RecordsTab, label: 'Rx', icon: 'prescriptions' },
              { id: 'discharge' as RecordsTab, label: 'Summary', icon: 'assignment_turned_in' },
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

        {/* Date Filter Pills + Content */}
        <main className="px-4 pt-4 space-y-3.5">
          {/* Date Range Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <span className="material-symbols-outlined text-[15px] text-[#475569] shrink-0">
              calendar_month
            </span>
            {[
              { id: '6m' as DateFilter, label: 'Last 6 Months' },
              { id: '2024' as DateFilter, label: 'Year 2024' },
              { id: 'all' as DateFilter, label: 'All Time' },
              { id: 'custom' as DateFilter, label: 'Custom Range' },
            ].map((chip) => {
              const active = dateFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setDateFilter(chip.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#005A52] text-white shadow-xs'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#EFF4FA]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Lab Reports Tab */}
          {activeTab === 'lab' && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-[12.5px] font-bold text-[#0D1B2A]">Lab Reports</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold">
                  {filteredReports.length}{' '}
                  {filteredReports.length === 1 ? 'Report' : 'Reports'}
                </span>
              </div>

              <div className="space-y-3.5">
                {filteredReports.map((rep) => (
                  <article
                    key={rep.id}
                    className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-[#EBF3FC] border border-[#D8E3EF] text-[#125db2] flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[17px]">biotech</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center flex-wrap gap-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-[#EBF3FC] text-[#125db2] text-[11.5px] font-bold uppercase tracking-wide">
                              LAB REPORT
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#F5F8FC] text-[#546882] text-[11.5px] font-semibold truncate max-w-full">
                              {rep.category.split('•')[0].trim()}
                            </span>
                          </div>
                          <h4 className="text-[12px] font-bold text-[#001630] mt-1 leading-snug">
                            {rep.title}
                          </h4>
                          <p className="text-[11.5px] text-[#546882] mt-0.5 truncate">
                            Ordered by {rep.orderedBy}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label="Share report"
                        onClick={() => onNotify(`Shared "${rep.title}" link with care team`)}
                        className="text-[#546882] hover:text-[#001630] p-1 shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[15px]">more_vert</span>
                      </button>
                    </div>

                    <div className="flex items-center flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EBF3FC] text-[#125db2] text-[11.5px] font-semibold">
                        <span className="material-symbols-outlined text-[11px]">schedule</span>
                        <span>{rep.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-semibold">
                        <span className="material-symbols-outlined material-symbols-filled text-[11px]">
                          check_circle
                        </span>
                        <span>
                          {rep.status === 'New' ? 'NABL Ready' : 'Verified'}
                        </span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onMarkReportRead(rep.id);
                          setViewerModal({
                            badge: 'NABL LAB REPORT',
                            title: rep.title,
                            doctor: `Ordered by ${rep.orderedBy}`,
                            date: rep.date,
                            summary: rep.summary,
                            rows: rep.metrics.map((m) => ({
                              label: m.label,
                              value: m.value,
                              note: `Ref: ${m.range}`,
                              high: m.flag === 'high',
                            })),
                          });
                        }}
                        className="h-10 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px]">visibility</span>
                        <span>View Report</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadRecordPdf(rep.title, rep.summary)}
                        className="h-10 rounded-xl bg-[#EAF3FF] hover:bg-[#dcebfa] text-[#0D1B2A] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px] text-[#1D63B8]">
                          download
                        </span>
                        <span>Download PDF</span>
                      </button>
                    </div>

                    <div className="pt-2 border-t border-[#EEF2F7] flex items-center justify-between gap-2 text-[11.5px]">
                      <span className="text-[#64748B]">Woodlands Pathology Lab • 620 KB</span>
                      <button
                        type="button"
                        onClick={() =>
                          onNotify(`"${rep.title}" shared securely with ${rep.orderedBy}`)
                        }
                        className="inline-flex items-center gap-1 font-bold text-[#00695C] hover:underline cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[12px]">share</span>
                        <span>Share with Doctor</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* Diagnostic Scans Tab */}
          {activeTab === 'diagnostic' && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-[12.5px] font-bold text-[#0D1B2A]">Diagnostic Scans</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold">
                  {filteredDiagnostics.length} Scans
                </span>
              </div>
              <div className="space-y-3.5">
                {filteredDiagnostics.map((scan) => (
                  <article
                    key={scan.id}
                    className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#EFFAF5] border border-[#A7F3D0] text-[#046C4E] flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[17px]">radiology</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span className="px-2 py-0.5 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-bold uppercase">
                            DIAGNOSTIC
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#EEF2F7] text-[#475569] text-[11.5px] font-semibold">
                            {scan.subTag}
                          </span>
                        </div>
                        <h4 className="text-[12px] font-bold text-[#0D1B2A] mt-1">{scan.title}</h4>
                        <p className="text-[11.5px] text-[#64748B]">Ordered by {scan.orderedBy}</p>
                      </div>
                    </div>
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF3FF] text-[#1D63B8] text-[11.5px] font-semibold">
                        <span className="material-symbols-outlined text-[10px]">schedule</span>
                        <span>{scan.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-semibold">
                        <span className="material-symbols-outlined material-symbols-filled text-[10px]">
                          check_circle
                        </span>
                        <span>{scan.statusLabel}</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setViewerModal({
                            badge: 'DIAGNOSTIC IMAGING',
                            title: scan.title,
                            doctor: `Ordered by ${scan.orderedBy}`,
                            date: scan.date,
                            summary: scan.summary,
                            rows: [{ label: 'Clinical Impression', value: scan.statusLabel }],
                          })
                        }
                        className="h-10 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px]">visibility</span>
                        <span>View Scan</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadRecordPdf(scan.title, scan.summary)}
                        className="h-10 rounded-xl bg-[#EAF3FF] hover:bg-[#dcebfa] text-[#0D1B2A] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px] text-[#1D63B8]">
                          download
                        </span>
                        <span>Download PDF</span>
                      </button>
                    </div>
                    <div className="pt-2 border-t border-[#EEF2F7] flex items-center justify-between text-[11.5px]">
                      <span className="text-[#64748B] truncate">{scan.facility}</span>
                      <button
                        type="button"
                        onClick={() => onNotify(`Shared "${scan.title}" with ${scan.orderedBy}`)}
                        className="inline-flex items-center gap-1 font-bold text-[#00695C] hover:underline shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[12px]">share</span>
                        <span>Share with Doctor</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* Prescriptions Tab */}
          {activeTab === 'prescription' && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-[12.5px] font-bold text-[#0D1B2A]">E-Prescriptions</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-[11.5px] font-bold">
                  {filteredPrescriptions.length} Active
                </span>
              </div>
              <div className="space-y-3.5">
                {filteredPrescriptions.map((rx) => (
                  <article
                    key={rx.id}
                    className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-2xl bg-[#EEF0FF] border border-[#DCE1FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[17px]">
                            prescriptions
                          </span>
                        </div>
                        <div className="min-w-0">
                          <span className="px-2 py-0.5 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-[11.5px] font-bold uppercase">
                            E-PRESCRIPTION
                          </span>
                          <h4 className="text-[12px] font-bold text-[#0D1B2A] mt-1">
                            {rx.doctorName}
                          </h4>
                          <p className="text-[11.5px] text-[#64748B]">
                            {rx.specialty} • {rx.date}
                          </p>
                        </div>
                      </div>
                      {rx.refillDue && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FFF1E6] text-[#C2410C] text-[11.5px] font-bold shrink-0">
                          Refill Due
                        </span>
                      )}
                    </div>

                    <div className="rounded-xl bg-[#F4F8FB] p-3 space-y-1.5">
                      {rx.medications.map((m) => (
                        <div
                          key={m.name}
                          className="flex items-center justify-between gap-2 text-[11.5px]"
                        >
                          <span className="font-semibold text-[#0D1B2A] truncate">• {m.name}</span>
                          <span className="text-[11.5px] text-[#64748B] shrink-0">{m.duration}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onRequestRefill(rx.id)}
                        className="h-10 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px]">local_pharmacy</span>
                        <span>{rx.refillDue ? 'Order Refill' : 'Refill Ordered'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadRecordPdf(
                            `Prescription-${rx.doctorName}`,
                            rx.medications.map((m) => `${m.name} (${m.dosage})`).join('; ')
                          )
                        }
                        className="h-10 rounded-xl bg-[#EAF3FF] hover:bg-[#dcebfa] text-[#0D1B2A] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px] text-[#1D63B8]">
                          download
                        </span>
                        <span>Download Rx</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* Discharge Summary Tab */}
          {activeTab === 'discharge' && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-[12.5px] font-bold text-[#0D1B2A]">Discharge Summaries</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[11.5px] font-bold">
                  {filteredDischarges.length} Summary
                </span>
              </div>
              <div className="space-y-3.5">
                {filteredDischarges.map((ds) => (
                  <article
                    key={ds.id}
                    className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,43,78,0.05)] border border-[#E5ECF4]/90 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#FFF7E6] border border-[#FDE68A] text-[#D97706] flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[17px]">
                          assignment_turned_in
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[11.5px] font-bold uppercase">
                          {ds.subTag}
                        </span>
                        <h4 className="text-[12px] font-bold text-[#0D1B2A] mt-1">{ds.title}</h4>
                        <p className="text-[11.5px] text-[#64748B]">Attending: {ds.orderedBy}</p>
                      </div>
                    </div>
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF3FF] text-[#1D63B8] text-[11.5px] font-semibold">
                        <span className="material-symbols-outlined text-[10px]">schedule</span>
                        <span>{ds.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F6F0] text-[#046C4E] text-[11.5px] font-semibold">
                        <span className="material-symbols-outlined material-symbols-filled text-[10px]">
                          check_circle
                        </span>
                        <span>{ds.statusLabel}</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setViewerModal({
                            badge: 'IPD DISCHARGE SUMMARY',
                            title: ds.title,
                            doctor: `Attending: ${ds.orderedBy}`,
                            date: ds.date,
                            summary: ds.summary,
                            rows: [
                              { label: 'Discharge Status', value: 'Stable' },
                              { label: 'Follow-up Review', value: 'After 4 Weeks' },
                            ],
                          })
                        }
                        className="h-10 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px]">visibility</span>
                        <span>View Summary</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadRecordPdf(ds.title, ds.summary)}
                        className="h-10 rounded-xl bg-[#EAF3FF] hover:bg-[#dcebfa] text-[#0D1B2A] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px] text-[#1D63B8]">
                          download
                        </span>
                        <span>Download PDF</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* Encrypted Records Footer */}
          <div className="pt-4 pb-2 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#E3F6F0] text-[#00695C] flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-[16px]">lock</span>
            </div>
            <p className="text-[11.5px] font-bold text-[#475569]">
              End-to-end 256-bit encrypted healthcare records
            </p>
            <p className="text-[11.5px] text-[#64748B] max-w-[300px] mt-0.5 leading-relaxed">
              Protected under HIPAA and Indian Digital Personal Data Protection guidelines.
            </p>
          </div>
        </main>
      </div>

      {/* Patient Switcher Modal */}
      {showPatientPicker && (
        <div
          onClick={() => setShowPatientPicker(false)}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/55 backdrop-blur-sm p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-[#E5ECF4]">
              <h3 className="text-[13px] font-bold text-[#0D1B2A]">Switch Patient Records</h3>
              <button
                type="button"
                onClick={() => setShowPatientPicker(false)}
                className="w-8 h-8 rounded-full bg-[#EFF4FA] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {allPatients.map((p) => {
                const selected = p.id === patient.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSwitchPatient(p.id);
                      setShowPatientPicker(false);
                      onNotify(`Showing health vault for ${p.name}`);
                    }}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between cursor-pointer ${
                      selected
                        ? 'bg-[#EBF3FC] border-[#125db2]'
                        : 'bg-white border-[#D8E3EF] hover:bg-[#F5F8FC]'
                    }`}
                  >
                    <div>
                      <p className="text-[11.5px] font-bold text-[#0D1B2A]">
                        {p.name}{' '}
                        <span className="text-[11.5px] font-semibold text-[#046C4E]">
                          ({p.relation})
                        </span>
                      </p>
                      <p className="text-[11.5px] text-[#64748B] font-mono">UHID: {p.uhid}</p>
                    </div>
                    {selected && (
                      <span className="material-symbols-outlined material-symbols-filled text-[#057A55]">
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Report / Scan / Summary Detail Modal */}
      {viewerModal && (
        <div
          onClick={() => setViewerModal(null)}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/55 backdrop-blur-sm p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[85vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E5ECF4]">
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#046C4E]">
                  {viewerModal.badge}
                </span>
                <h3 className="text-[13px] font-bold text-[#0D1B2A]">{viewerModal.title}</h3>
                <p className="text-[11.5px] text-[#64748B]">
                  {viewerModal.doctor} • {viewerModal.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewerModal(null)}
                className="w-8 h-8 rounded-full bg-[#EFF4FA] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>

            <div className="py-4 space-y-3 overflow-y-auto flex-1 min-h-0">
              <div className="rounded-xl bg-[#F4F8FB] p-3 text-[11.5px] text-[#334155]">
                {viewerModal.summary}
              </div>
              <div className="divide-y divide-[#EEF2F7]">
                {viewerModal.rows.map((r, i) => (
                  <div key={i} className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11.5px] font-semibold text-[#0D1B2A]">{r.label}</p>
                      {r.note && <p className="text-[11.5px] text-[#64748B]">{r.note}</p>}
                    </div>
                    <span
                      className={`text-[11.5px] font-bold tabular-nums ${
                        r.high ? 'text-[#C5221F]' : 'text-[#046C4E]'
                      }`}
                    >
                      {r.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => downloadRecordPdf(viewerModal.title, viewerModal.summary)}
                className="h-10 rounded-xl bg-[#00695C] hover:bg-[#00554A] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">download</span>
                <span>Download PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setViewerModal(null)}
                className="h-10 rounded-xl bg-[#EFF4FA] text-[#0D1B2A] text-[11.5px] font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
