import React, { useState } from 'react';
import { AppScreen } from '../types';

interface BottomNavProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  onNotify: (msg: string) => void;
}

export function BottomNavAndCallSheet({ currentScreen, onNavigate, onNotify }: BottomNavProps) {
  const [callOpen, setCallOpen] = useState(false);

  const isHome = currentScreen === 'dashboard';
  const isBookings = currentScreen === 'bookings-hub';
  const isRecords = currentScreen === 'clinical-records';
  const isBills = currentScreen === 'billing-wallet';

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 pointer-events-none pb-[max(0.5rem,env(safe-area-inset-bottom))] px-3">
      {/* Backdrop */}
      {callOpen && (
        <div
          onClick={() => setCallOpen(false)}
          className="fixed inset-0 bg-[#001630]/20 backdrop-blur-sm z-40 transition-opacity pointer-events-auto"
        />
      )}

      {/* Direct Hospital Helplines Sheet */}
      {callOpen && (
        <div className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] inset-x-3 max-w-md mx-auto z-50 pointer-events-auto transition-all duration-200">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-4 shadow-[0_20px_50px_rgba(11,43,78,0.25),0_1px_1px_rgba(255,255,255,0.8)_inset] border border-white/80 relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-[#D8E3EF]/60">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#125db2]/10 flex items-center justify-center text-[#125db2]">
                  <span className="material-symbols-outlined text-[15px]">support_agent</span>
                </div>
                <div>
                  <h4 className="text-[#001630] font-bold text-[12.5px] leading-tight">
                    Direct Hospital Helplines
                  </h4>
                  <p className="text-[#546882] text-[12.5px]">Woodlands Multispeciality Hospital</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close Helplines"
                onClick={() => setCallOpen(false)}
                className="w-7 h-7 rounded-full bg-[#eff3ff] hover:bg-[#d4e3ff] flex items-center justify-center text-[#546882] hover:text-[#001630] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-2.5 pt-3">
              <a
                href="tel:+913324567000"
                onClick={(e) => {
                  e.preventDefault();
                  setCallOpen(false);
                  onNotify('Calling OPD Appointment Desk (+91 33 2456 7000)');
                }}
                className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-[#F0F7FF] to-white border border-[#125db2]/20 shadow-xs hover:border-[#125db2] transition-all active:scale-[0.98] group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#125db2] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[17.5px]">call</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12.5px] font-bold text-[#001630]">OPD Appointment Desk</span>
                      <span className="px-1.5 py-0.5 rounded text-[12.5px] font-bold bg-[#125db2]/10 text-[#125db2]">
                        MON-SAT
                      </span>
                    </div>
                    <span className="text-[12.5px] text-[#546882]">8:00 AM - 8:00 PM • +91 33 2456 7000</span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#125db2] shadow-xs">
                  <span className="material-symbols-outlined text-[14px]">phone_in_talk</span>
                </div>
              </a>

              <a
                href="tel:1066"
                onClick={(e) => {
                  e.preventDefault();
                  setCallOpen(false);
                  onNotify('Connecting 24×7 Emergency & Trauma Desk (1066)');
                }}
                className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-[#FFF5F3] to-[#FFEAEA] border border-[#C5221F]/30 shadow-xs hover:border-[#C5221F] transition-all active:scale-[0.98] group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#C5221F] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[17.5px] animate-pulse">
                      e911_emergency
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12.5px] font-bold text-[#C5221F]">
                        Emergency &amp; Trauma (1066)
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[12.5px] font-bold bg-[#C5221F] text-white uppercase tracking-wider">
                        24x7
                      </span>
                    </div>
                    <span className="text-[12.5px] text-[#C5221F]/80 font-medium">
                      Instant Ambulance &amp; Critical Care
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#C5221F] shadow-xs">
                  <span className="material-symbols-outlined text-[14px]">call</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Glassmorphic Pill Bottom Nav */}
      <div className="max-w-md mx-auto pointer-events-auto">
        <div className="relative flex items-center justify-between h-[4rem] px-2 rounded-[26px] bg-white/85 backdrop-blur-2xl border border-white/80 shadow-[0_12px_40px_rgba(11,43,78,0.14),0_2px_10px_rgba(255,255,255,0.9)_inset]">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 active:scale-95 transition-all gap-0.5 cursor-pointer ${
              isHome ? 'text-[#125db2]' : 'text-[#546882] hover:text-[#125db2]'
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full ${
                isHome ? 'bg-[#125db2]/10' : ''
              }`}
            >
              <span
                className={`material-symbols-outlined text-[17.5px] ${
                  isHome ? 'material-symbols-filled' : ''
                }`}
              >
                home
              </span>
            </div>
            <span className={`text-[12.5px] leading-tight whitespace-nowrap ${isHome ? 'font-bold' : 'font-medium'}`}>
              Home
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('bookings-hub')}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 active:scale-95 transition-all gap-0.5 cursor-pointer ${
              isBookings ? 'text-[#125db2]' : 'text-[#546882] hover:text-[#125db2]'
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full ${
                isBookings ? 'bg-[#125db2]/10' : ''
              }`}
            >
              <span
                className={`material-symbols-outlined text-[17.5px] ${
                  isBookings ? 'material-symbols-filled' : ''
                }`}
              >
                calendar_month
              </span>
            </div>
            <span className={`text-[12.5px] leading-tight whitespace-nowrap ${isBookings ? 'font-bold' : 'font-medium'}`}>
              Bookings
            </span>
          </button>

          {/* Elevated Center Call Button */}
          <div className="relative flex flex-col items-center justify-center flex-1 -top-3 z-20">
            <button
              type="button"
              aria-label="Call Woodlands Hospital Helplines"
              onClick={() => setCallOpen((o) => !o)}
              className={`w-[3.25rem] h-[3.25rem] rounded-full bg-gradient-to-tr from-[#001630] via-[#0b2b4e] to-[#125db2] text-white shadow-[0_8px_20px_rgba(11,43,78,0.35),0_0_0_4px_rgba(255,255,255,0.95)] hover:shadow-[0_10px_24px_rgba(18,93,178,0.45),0_0_0_4px_rgba(255,255,255,1)] active:scale-90 transition-all flex items-center justify-center relative cursor-pointer ${
                callOpen ? 'rotate-45' : ''
              }`}
            >
              <span className="material-symbols-outlined text-[19.5px]">
                {callOpen ? 'close' : 'call'}
              </span>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#127A48] ring-2 ring-white animate-pulse" />
            </button>
            <span className="text-[12.5px] font-bold text-[#001630] mt-1 leading-none tracking-tight whitespace-nowrap">
              Call
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('clinical-records')}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 active:scale-95 transition-all gap-0.5 cursor-pointer ${
              isRecords ? 'text-[#125db2]' : 'text-[#546882] hover:text-[#125db2]'
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full ${
                isRecords ? 'bg-[#125db2]/10' : ''
              }`}
            >
              <span
                className={`material-symbols-outlined text-[17.5px] ${
                  isRecords ? 'material-symbols-filled' : ''
                }`}
              >
                folder_managed
              </span>
            </div>
            <span className={`text-[12.5px] leading-tight whitespace-nowrap ${isRecords ? 'font-bold' : 'font-medium'}`}>
              Reports
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('billing-wallet')}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 active:scale-95 transition-all gap-0.5 cursor-pointer ${
              isBills ? 'text-[#125db2]' : 'text-[#546882] hover:text-[#125db2]'
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full ${
                isBills ? 'bg-[#125db2]/10' : ''
              }`}
            >
              <span
                className={`material-symbols-outlined text-[17.5px] ${
                  isBills ? 'material-symbols-filled' : ''
                }`}
              >
                receipt_long
              </span>
            </div>
            <span className={`text-[12.5px] leading-tight whitespace-nowrap ${isBills ? 'font-bold' : 'font-medium'}`}>
              Bills
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
