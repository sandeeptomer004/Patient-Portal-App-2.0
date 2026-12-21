import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  MpinEntryScreen,
  MobileLoginScreen,
  OtpVerificationScreen,
  RegistrationScreen,
  SetMpinScreen,
} from './components/AuthScreens';
import {
  BookAppointmentScreen,
  BookingConfirmedScreen,
  DoctorSelectionScreen,
  SelectSpecialtyScreen,
} from './components/BookingFlowScreens';
import {
  BillingTab,
  BillingWalletScreen,
  MedicalRecordsScreen,
} from './components/BillingAndRecordsScreens';
import {
  BookTestPackagesScreen,
  LabBookingConfirmedScreen,
  LabBookingPayload,
} from './components/BookTestPackagesScreen';
import { BottomNavAndCallSheet } from './components/BottomNavAndCallSheet';
import { SafeImage } from './components/BrandMark';
import { DashboardScreen } from './components/DashboardScreen';
import { NavigationDrawer } from './components/NavigationDrawer';
import { SplashScreen } from './components/SplashScreen';
import { LogVitalScreen, VitalTrackerScreen } from './components/VitalTrackerScreens';
import {
  BookingsHubView,
  FamilyMembersView,
  HelpSupportView,
  IpCareView,
  SettingsSecurityView,
} from './components/SecondaryViews';
import {
  DOCTORS_LIST,
  HOSPITAL_CAMPUSES,
  INITIAL_APPOINTMENTS,
  INITIAL_LAB_REPORTS,
  INITIAL_PATIENT_PROFILES,
  INITIAL_PRESCRIPTIONS,
  INITIAL_TRANSACTIONS,
  INITIAL_VITALS,
} from './data/hospitalData';
import {
  APP_THEMES,
  DEFAULT_THEME_ID,
  THEME_STORAGE_KEY,
  isValidThemeId,
} from './data/themes';
import {
  AppScreen,
  AppThemeId,
  AppointmentRecord,
  ConsultationMode,
  DoctorItem,
  LabBookingRecord,
  LabReportItem,
  LanguageCode,
  PatientProfile,
  PrescriptionItem,
  VitalEntry,
  WalletTransaction,
} from './types';

const BOTTOM_NAV_SCREENS: AppScreen[] = [
  'dashboard',
  'bookings-hub',
  'clinical-records',
  'billing-wallet',
  'vital-tracker',
  'ip-care',
  'family-members',
  'settings-security',
  'help-support',
];

const GUEST_PROFILE: PatientProfile = {
  id: 'guest-visitor',
  title: '',
  name: 'Guest Visitor',
  relation: 'Guest',
  uhid: 'Guest',
  age: 0,
  gender: 'Other',
  phone: '',
  dob: '',
  pincode: '',
  cityState: 'Kolkata, WB',
  abhaId: '',
  address: '',
  avatarUrl: '',
  bloodGroup: '',
};

const AUTH_REQUIRED_PROMPTS: Partial<Record<AppScreen, { title: string; message: string }>> = {
  'bookings-hub': {
    title: 'Sign In to View Your Bookings',
    message:
      'Log in with your mobile number or 4-digit mPIN to view upcoming appointments, digital tokens, and past hospital visits.',
  },
  'clinical-records': {
    title: 'Sign In to View Lab Reports & Records',
    message:
      'Your NABL diagnostic reports, clinical summaries, and e-prescriptions are private. Sign in to access them securely.',
  },
  'billing-wallet': {
    title: 'Sign In to Access My WalleTree & Bills',
    message:
      'Log in to check your WalleTree balance, download hospital invoices, and make instant 1-tap OPD & lab payments.',
  },
  'vital-tracker': {
    title: 'Sign In to Track Health Vitals',
    message:
      'Sign in to log and monitor your personal blood pressure, blood sugar, heart rate, and SpO2 history.',
  },
  'log-vital': {
    title: 'Sign In to Log Vital Readings',
    message:
      'Sign in to record your blood pressure, heart rate, blood sugar, and SpO2 measurements.',
  },
  'ip-care': {
    title: 'Sign In to Track In-Patient Care',
    message:
      'Log in to track admitted patient updates, ward status, and daily clinical rounds at Woodlands Hospital.',
  },
  'family-members': {
    title: 'Sign In to Manage Family Members',
    message:
      'Log in to link family UHIDs, switch patient profiles, and book appointments for your loved ones.',
  },
  'settings-security': {
    title: 'Sign In to Manage Account Settings',
    message:
      'Log in to configure your 4-digit mPIN, biometric sign-in, and patient portal security preferences.',
  },
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [screen, setScreen] = useState<AppScreen>('mobile-login');
  const [prevAuthScreen, setPrevAuthScreen] = useState<AppScreen>('mobile-login');
  const [familyReturnScreen, setFamilyReturnScreen] = useState<AppScreen>('dashboard');
  const [isGuest, setIsGuest] = useState(false);
  const [postLoginScreen, setPostLoginScreen] = useState<AppScreen>('dashboard');
  const [loginPrompt, setLoginPrompt] = useState<{
    title: string;
    message: string;
    returnScreen?: AppScreen;
  } | null>(null);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);
  const [otpFlow, setOtpFlow] = useState<'login' | 'forgot-mpin'>('login');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [theme, setTheme] = useState<AppThemeId>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return isValidThemeId(saved) ? saved : DEFAULT_THEME_ID;
    } catch {
      return DEFAULT_THEME_ID;
    }
  });
  const [mobileNumber, setMobileNumber] = useState('9830144820');
  const [savedMpin, setSavedMpin] = useState('2840');
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [campus, setCampus] = useState(HOSPITAL_CAMPUSES[0]);

  const [patients, setPatients] = useState<PatientProfile[]>(INITIAL_PATIENT_PROFILES);
  const [activePatientId, setActivePatientId] = useState<string>(INITIAL_PATIENT_PROFILES[0].id);

  const [walletBalance, setWalletBalance] = useState<number>(1050000);
  const [transactions, setTransactions] = useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [labBookings, setLabBookings] = useState<LabBookingRecord[]>([]);
  const [reports, setReports] = useState<LabReportItem[]>(INITIAL_LAB_REPORTS);
  const [prescriptions, setPrescriptions] = useState<PrescriptionItem[]>(INITIAL_PRESCRIPTIONS);
  const [vitals, setVitals] = useState<VitalEntry[]>(INITIAL_VITALS);

  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('Cardiology');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorItem>(DOCTORS_LIST[0]);
  const [preferredMode, setPreferredMode] = useState<ConsultationMode>('opd');
  const [confirmedAppointment, setConfirmedAppointment] = useState<AppointmentRecord>(
    INITIAL_APPOINTMENTS[0]
  );
  const [confirmedLabBooking, setConfirmedLabBooking] = useState<LabBookingRecord | null>(null);
  const [logVitalTab, setLogVitalTab] = useState<'bp' | 'hr' | 'sugar' | 'spo2-temp'>('bp');
  const [billingInitialTab, setBillingInitialTab] = useState<BillingTab>('transactions');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [qrPassOpen, setQrPassOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screen]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  const activePatient =
    patients.find((p) => p.id === activePatientId) ?? patients[0];
  const displayPatient = isGuest ? GUEST_PROFILE : activePatient;

  const upcomingCount =
    appointments.filter((a) => a.status === 'Confirmed').length +
    labBookings.filter((b) => b.status === 'Scheduled').length;
  const newReportsCount = reports.filter((r) => r.status === 'New').length;

  const promptLogin = (title: string, message: string, returnScreen?: AppScreen) => {
    setLoginPrompt({ title, message, returnScreen });
  };

  const completeLogin = () => {
    setIsGuest(false);
    const target = postLoginScreen;
    setPostLoginScreen('dashboard');
    setScreen(target);
  };

  const handleNavigate = (
    nextScreen: AppScreen,
    opts?: { flow?: 'login' | 'forgot-mpin'; specialty?: string }
  ) => {
    if (isGuest) {
      const authPrompt = AUTH_REQUIRED_PROMPTS[nextScreen];
      if (authPrompt) {
        promptLogin(authPrompt.title, authPrompt.message, nextScreen);
        return;
      }
    }
    if (nextScreen === 'otp-verify') {
      setPrevAuthScreen(screen);
      setOtpFlow(opts?.flow ?? 'login');
    }
    if (nextScreen === 'family-members') {
      setFamilyReturnScreen('dashboard');
    }
    if (nextScreen === 'billing-wallet') {
      setBillingInitialTab('transactions');
    }
    if (opts?.specialty) {
      setSelectedSpecialty(opts.specialty);
    }
    setScreen(nextScreen);
  };

  const handleGuestContinue = () => {
    setIsGuest(true);
    setPostLoginScreen('dashboard');
    notify('Browsing Woodlands Hospital as Guest');
    setScreen('dashboard');
  };

  const handleConfirmBooking = (details: {
    mode: ConsultationMode;
    dateLabel: string;
    longDateLabel: string;
    timeSlot: string;
    symptoms: string[];
    notes: string;
    useWallet: boolean;
    fee: number;
  }) => {
    if (isGuest) {
      promptLogin(
        'Sign In to Confirm Appointment',
        `Log in or register to confirm your ${details.mode === 'opd' ? 'OPD' : 'video'} slot with ${selectedDoctor.name} and generate your hospital token.`,
        'book-appointment'
      );
      return;
    }

    const canDebitWallet = details.useWallet && walletBalance >= details.fee;
    if (details.useWallet && !canDebitWallet) {
      notify('Insufficient WalleTree balance; processed via UPI / Card instead.');
    }

    const txnId = `TXN-WDL-${Math.floor(98213000 + Math.random() * 8999)}`;
    const refCode = `WDL-APT-${Math.floor(89412 + Math.random() * 500)}`;
    const invoiceNo = `WDL-INV-2024-${Math.floor(88492 + Math.random() * 400)}`;
    const tokenNum = `#${14 + appointments.length}`;

    const newRecord: AppointmentRecord = {
      id: `apt-${Date.now()}`,
      ref: refCode,
      tokenNumber: tokenNum,
      queueAhead: 2,
      doctor: selectedDoctor,
      patient: activePatient,
      mode: details.mode,
      dateLabel: details.dateLabel,
      timeSlot: details.timeSlot,
      feePaid: details.fee,
      symptoms: details.symptoms,
      notes: details.notes,
      status: 'Confirmed',
      txnId,
      invoiceNo,
      bookedAt: 'Just now',
      paidViaWallet: canDebitWallet,
    };

    if (canDebitWallet) {
      setWalletBalance((prev) => prev - details.fee);
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          title: `${details.mode === 'opd' ? 'OPD Consultation' : 'Video Consult'} — ${selectedDoctor.name}`,
          subtitle: `WalleTree 1-Tap • Ref ${refCode}`,
          amount: details.fee,
          type: 'debit',
          date: details.dateLabel,
          ref: txnId,
        },
        ...prev,
      ]);
    }

    setAppointments((prev) => [newRecord, ...prev]);
    setConfirmedAppointment(newRecord);
    notify(`Appointment confirmed with ${selectedDoctor.name}`);
    setScreen('booking-confirmed');
  };

  const handleTopUp = (amount: number) => {
    if (amount <= 0) return;
    setWalletBalance((prev) => prev + amount);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: 'WalleTree Instant Top-Up',
        subtitle: 'UPI / NetBanking Credit',
        amount,
        type: 'credit',
        date: 'Just now',
        ref: `TXN-WDL-${Math.floor(98220000 + Math.random() * 9000)}`,
      },
      ...prev,
    ]);
    setTopUpOpen(false);
    notify(`₹${amount.toLocaleString('en-IN')} added to My WalleTree`);
  };

  const handleBookPackage = (payload: LabBookingPayload) => {
    if (isGuest) {
      promptLogin(
        'Sign In to Book Health Package',
        `Log in or register to book ${payload.title} and schedule your NABL lab sample collection.`,
        'health-packages'
      );
      return;
    }
    if (walletBalance < payload.totalPrice) {
      notify('Insufficient WalleTree balance. Please top up first.');
      setTopUpOpen(true);
      return;
    }
    const txnId = `TXN-WDL-${Math.floor(98230000 + Math.random() * 9000)}`;
    const refCode = `WDL-LAB-${Math.floor(42100 + Math.random() * 5000)}`;
    const invoiceNo = `WDL-LAB-INV-2024-${Math.floor(61200 + Math.random() * 900)}`;

    const newLabBooking: LabBookingRecord = {
      id: `lab-${Date.now()}`,
      ref: refCode,
      title: payload.title,
      items: payload.items,
      primaryCategory: payload.primaryCategory,
      collectionType: payload.collectionType,
      locationLabel: payload.locationLabel,
      dateLabel: payload.dateLabel,
      timeSlot: payload.timeSlot,
      patient: activePatient,
      totalPaid: payload.totalPrice,
      status: 'Scheduled',
      txnId,
      invoiceNo,
      paidViaWallet: true,
      bookedAt: 'Just now',
    };

    setWalletBalance((prev) => prev - payload.totalPrice);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: payload.title,
        subtitle: `${payload.locationLabel} • WalleTree 1-Tap`,
        amount: payload.totalPrice,
        type: 'debit',
        date: payload.dateLabel,
        ref: txnId,
      },
      ...prev,
    ]);
    setLabBookings((prev) => [newLabBooking, ...prev]);
    setConfirmedLabBooking(newLabBooking);
    notify(`${payload.title} confirmed for ${payload.dateLabel}!`);
    setScreen('lab-booking-confirmed');
  };

  const isAuthScreen = [
    'mobile-login',
    'mpin-login',
    'otp-verify',
    'register',
    'set-mpin',
  ].includes(screen);

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#0b1c31] antialiased selection:bg-[#125db2]/15">
      {/* 0. Animated Brand Splash Screen */}
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      {/* 1. Authentication & Onboarding Flows */}
      {screen === 'mobile-login' && (
        <MobileLoginScreen
          language={language}
          onLanguageChange={setLanguage}
          mobileNumber={mobileNumber}
          onMobileChange={setMobileNumber}
          onNavigate={handleNavigate}
          onGuestContinue={handleGuestContinue}
          onNotify={notify}
        />
      )}

      {screen === 'mpin-login' && (
        <MpinEntryScreen
          language={language}
          onLanguageChange={setLanguage}
          mobileNumber={mobileNumber}
          savedMpin={savedMpin}
          onNavigate={handleNavigate}
          onSuccessLogin={completeLogin}
          onGuestContinue={handleGuestContinue}
          onNotify={notify}
        />
      )}

      {screen === 'otp-verify' && (
        <OtpVerificationScreen
          language={language}
          onLanguageChange={setLanguage}
          mobileNumber={mobileNumber}
          flow={otpFlow}
          onBack={() => setScreen(prevAuthScreen)}
          onNavigate={(s) => setScreen(s)}
          onVerifiedLogin={completeLogin}
          onNotify={notify}
        />
      )}

      {screen === 'register' && (
        <RegistrationScreen
          language={language}
          onLanguageChange={setLanguage}
          onBack={() => setScreen('mobile-login')}
          onCompleteRegistration={(newProfile) => {
            setIsGuest(false);
            setPatients((prev) => [newProfile, ...prev]);
            setActivePatientId(newProfile.id);
            const digits = newProfile.phone.replace(/\D/g, '').slice(-10);
            if (digits.length === 10) setMobileNumber(digits);
            notify(`UHID ${newProfile.uhid} generated for ${newProfile.name}`);
            setScreen('set-mpin');
          }}
          onNotify={notify}
        />
      )}

      {screen === 'set-mpin' && (
        <SetMpinScreen
          language={language}
          onLanguageChange={setLanguage}
          patient={activePatient}
          onBack={() =>
            setScreen(otpFlow === 'forgot-mpin' ? 'mpin-login' : 'register')
          }
          onConfirmMpin={(newPin, bio) => {
            setSavedMpin(newPin);
            setBiometricsEnabled(bio);
            notify('4-Digit mPIN activated • Welcome to Woodlands Portal');
            completeLogin();
          }}
          onSkipToDashboard={() => {
            notify('You can configure your mPIN anytime from Settings');
            completeLogin();
          }}
          onNotify={notify}
        />
      )}

      {/* 2. Patient Portal Dashboard */}
      {screen === 'dashboard' && (
        <DashboardScreen
          isGuest={isGuest}
          activePatient={activePatient}
          allPatients={patients}
          onSwitchPatient={setActivePatientId}
          campus={campus}
          onCampusChange={setCampus}
          walletBalance={walletBalance}
          appointments={appointments}
          labBookings={labBookings}
          newReportsCount={newReportsCount}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={handleNavigate}
          onOpenConsumableBill={() => {
            if (isGuest) {
              promptLogin(
                'Sign In to View Consumable Bills',
                'Log in to review itemized hospital consumable bills, receipts, and WalleTree payments.',
                'billing-wallet'
              );
              return;
            }
            setBillingInitialTab('hospital-bill');
            setScreen('billing-wallet');
          }}
          onPromptLogin={promptLogin}
          onViewPass={(apt) => {
            setConfirmedAppointment(apt);
            setScreen('booking-confirmed');
          }}
          onViewLabPass={(booking) => {
            setConfirmedLabBooking(booking);
            setScreen('lab-booking-confirmed');
          }}
          onOpenTopUp={() => {
            if (isGuest) {
              promptLogin(
                'Sign In to Access My WalleTree',
                'Log in to view your hospital wallet balance, top up funds, and enable 1-tap OPD & lab payments.',
                'billing-wallet'
              );
              return;
            }
            setTopUpOpen(true);
          }}
          onNotify={notify}
        />
      )}

      {/* 3. End-to-End Appointment Booking Flow */}
      {screen === 'select-specialty' && (
        <SelectSpecialtyScreen
          patient={displayPatient}
          onBack={() => setScreen('dashboard')}
          onSelectSpecialty={(specName) => {
            setSelectedSpecialty(specName);
            setScreen('select-doctor');
          }}
          onNotify={notify}
        />
      )}

      {screen === 'select-doctor' && (
        <DoctorSelectionScreen
          patient={displayPatient}
          specialty={selectedSpecialty}
          campus={campus}
          onBack={() => setScreen('select-specialty')}
          onChangeSpecialty={() => setScreen('select-specialty')}
          onSelectDoctor={(doctor, mode) => {
            setSelectedDoctor(doctor);
            setPreferredMode(mode ?? 'opd');
            setScreen('book-appointment');
          }}
        />
      )}

      {screen === 'book-appointment' && (
        <BookAppointmentScreen
          isGuest={isGuest}
          doctor={selectedDoctor}
          patient={displayPatient}
          allPatients={patients}
          onSwitchPatient={setActivePatientId}
          onManageFamilyMembers={() => {
            if (isGuest) {
              promptLogin(
                'Sign In to Manage Family Members',
                'Log in to link family profiles and book consultations for your loved ones.',
                'family-members'
              );
              return;
            }
            setFamilyReturnScreen('book-appointment');
            setScreen('family-members');
          }}
          onPromptLogin={(title, message) => promptLogin(title, message, 'book-appointment')}
          initialMode={preferredMode}
          walletBalance={walletBalance}
          campus={campus}
          onBack={() => setScreen('select-doctor')}
          onConfirmBooking={handleConfirmBooking}
          onNotify={notify}
        />
      )}

      {screen === 'booking-confirmed' && (
        <BookingConfirmedScreen
          appointment={confirmedAppointment}
          walletBalance={walletBalance}
          onNavigate={handleNavigate}
          onNotify={notify}
        />
      )}

      {screen === 'lab-booking-confirmed' && confirmedLabBooking && (
        <LabBookingConfirmedScreen
          booking={confirmedLabBooking}
          walletBalance={walletBalance}
          onNavigate={handleNavigate}
          onNotify={notify}
        />
      )}

      {/* 4. Secondary Portal Hub Views */}
      {screen === 'bookings-hub' && (
        <BookingsHubView
          patient={activePatient}
          appointments={appointments}
          labBookings={labBookings}
          onBack={() => setScreen('dashboard')}
          onOpenDrawer={() => setDrawerOpen(true)}
          onViewPass={(apt) => {
            setConfirmedAppointment(apt);
            setScreen('booking-confirmed');
          }}
          onViewLabPass={(booking) => {
            setConfirmedLabBooking(booking);
            setScreen('lab-booking-confirmed');
          }}
          onCancelAppointment={(id) => {
            setAppointments((prev) =>
              prev.map((item) =>
                item.id === id ? { ...item, status: 'Cancelled' } : item
              )
            );
            notify('Appointment slot cancelled. Refund initiated to WalleTree.');
          }}
          onCancelLabBooking={(id) => {
            setLabBookings((prev) =>
              prev.map((item) =>
                item.id === id ? { ...item, status: 'Cancelled' } : item
              )
            );
            notify('Lab booking cancelled. Refund initiated to WalleTree.');
          }}
          onBookNew={() => setScreen('select-specialty')}
          onBookLab={() => setScreen('health-packages')}
        />
      )}

      {screen === 'clinical-records' && (
        <MedicalRecordsScreen
          patient={activePatient}
          allPatients={patients}
          onSwitchPatient={setActivePatientId}
          reports={reports}
          prescriptions={prescriptions}
          onBack={() => setScreen('dashboard')}
          onMarkReportRead={(id) => {
            setReports((prev) =>
              prev.map((r) => (r.id === id ? { ...r, status: 'Reviewed' } : r))
            );
          }}
          onRequestRefill={(id) => {
            setPrescriptions((prev) =>
              prev.map((rx) => (rx.id === id ? { ...rx, refillDue: false } : rx))
            );
            notify('Pharmacy refill request placed for home delivery.');
          }}
          onNotify={notify}
        />
      )}

      {screen === 'billing-wallet' && (
        <BillingWalletScreen
          key={billingInitialTab}
          patient={activePatient}
          walletBalance={walletBalance}
          transactions={transactions}
          initialTab={billingInitialTab}
          onBack={() => setScreen('dashboard')}
          onOpenTopUp={() => setTopUpOpen(true)}
          onNotify={notify}
        />
      )}

      {screen === 'vital-tracker' && (
        <VitalTrackerScreen
          patient={activePatient}
          vitals={vitals}
          onBack={() => setScreen('dashboard')}
          onOpenLogVital={(tab) => {
            setLogVitalTab(tab ?? 'bp');
            setScreen('log-vital');
          }}
          onNotify={notify}
        />
      )}

      {screen === 'log-vital' && (
        <LogVitalScreen
          patient={activePatient}
          latestVital={vitals[0]}
          initialTab={logVitalTab}
          onBack={() => setScreen('vital-tracker')}
          onSaveVital={(entry) => {
            setVitals((prev) => [entry, ...prev]);
            notify('New vital reading saved to your health log');
            setScreen('vital-tracker');
          }}
        />
      )}

      {screen === 'health-packages' && (
        <BookTestPackagesScreen
          isGuest={isGuest}
          patient={displayPatient}
          campus={campus}
          onBack={() => setScreen('dashboard')}
          onBookPackage={handleBookPackage}
          onPromptLogin={promptLogin}
        />
      )}

      {screen === 'ip-care' && (
        <IpCareView
          patient={activePatient}
          onBack={() => setScreen('dashboard')}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNotify={notify}
        />
      )}

      {screen === 'family-members' && (
        <FamilyMembersView
          activePatient={activePatient}
          allPatients={patients}
          onSwitchPatient={setActivePatientId}
          onAddFamilyMember={(member) => {
            setPatients((prev) => [...prev, member]);
            setActivePatientId(member.id);
          }}
          onRemoveFamilyMember={(id) => {
            setPatients((prev) => {
              const remaining = prev.filter((p) => p.id !== id);
              if (activePatientId === id && remaining.length > 0) {
                setActivePatientId(remaining[0].id);
              }
              return remaining;
            });
          }}
          onBack={() => setScreen(familyReturnScreen)}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNotify={notify}
        />
      )}

      {screen === 'settings-security' && (
        <SettingsSecurityView
          patient={activePatient}
          biometricsEnabled={biometricsEnabled}
          onToggleBiometrics={() => {
            setBiometricsEnabled((b) => {
              const next = !b;
              notify(
                next
                  ? 'Biometric Face ID / Fingerprint enabled'
                  : 'Biometric sign-in disabled'
              );
              return next;
            });
          }}
          onNavigate={(s) => setScreen(s)}
          onBack={() => setScreen('dashboard')}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
      )}

      {screen === 'help-support' && (
        <HelpSupportView
          patient={displayPatient}
          onBack={() => setScreen('dashboard')}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNotify={notify}
        />
      )}

      {/* Slide-Over Navigation Drawer */}
      {!isAuthScreen && (
        <NavigationDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          isGuest={isGuest}
          activePatient={activePatient}
          walletBalance={walletBalance}
          upcomingCount={upcomingCount}
          newReportsCount={newReportsCount}
          familyCount={patients.length}
          theme={theme}
          onThemeChange={(nextTheme) => {
            setTheme(nextTheme);
            const label = APP_THEMES.find((t) => t.id === nextTheme)?.label ?? nextTheme;
            notify(`App theme changed to ${label}`);
          }}
          onNavigate={handleNavigate}
          onSignIn={() =>
            promptLogin(
              'Sign In to Woodlands Portal',
              'Log in with Mobile OTP, 4-Digit mPIN, or register as a new patient to access your personal healthcare dashboard.',
              'dashboard'
            )
          }
          onOpenQrPass={() => {
            if (isGuest) {
              promptLogin(
                'Sign In for Digital Hospital QR Pass',
                'Log in to view your ABDM-synced UHID QR pass for zero-queue OPD and lab check-in.',
                'dashboard'
              );
              return;
            }
            setQrPassOpen(true);
          }}
          onOpenEditProfile={() => {
            if (isGuest) {
              promptLogin(
                'Sign In to Edit Patient Profile',
                'Log in to view and update your personal details and UHID information.',
                'dashboard'
              );
              return;
            }
            setEditProfileOpen(true);
          }}
          onLogout={() => {
            setDrawerOpen(false);
            setIsGuest(false);
            setPostLoginScreen('dashboard');
            notify('Signed out of Woodlands Patient Portal');
            setScreen('mobile-login');
          }}
          onNotify={notify}
        />
      )}

      {/* Floating Glassmorphic Bottom Navigation + Direct Helpline Sheet */}
      {BOTTOM_NAV_SCREENS.includes(screen) && (
        <BottomNavAndCallSheet
          currentScreen={screen}
          onNavigate={handleNavigate}
          onNotify={notify}
        />
      )}

      {/* WalleTree Top-Up Modal */}
      {topUpOpen && (
        <WalletTopUpModal
          currentBalance={walletBalance}
          onClose={() => setTopUpOpen(false)}
          onConfirmTopUp={handleTopUp}
        />
      )}

      {/* Digital Hospital QR Pass Modal */}
      {qrPassOpen && (
        <DigitalQrPassModal
          patient={activePatient}
          onClose={() => setQrPassOpen(false)}
          onNotify={notify}
        />
      )}

      {/* Edit Profile Modal */}
      {editProfileOpen && (
        <EditProfileModal
          patient={activePatient}
          onClose={() => setEditProfileOpen(false)}
          onSave={(updated) => {
            setPatients((prev) =>
              prev.map((p) => (p.id === updated.id ? updated : p))
            );
            setEditProfileOpen(false);
            notify('Patient profile details updated');
          }}
        />
      )}

      {/* Contextual Guest Login Prompt Modal */}
      {loginPrompt && (
        <LoginPromptModal
          title={loginPrompt.title}
          message={loginPrompt.message}
          onClose={() => setLoginPrompt(null)}
          onChooseAuth={(targetAuth) => {
            const returnTo = loginPrompt.returnScreen ?? 'dashboard';
            setPostLoginScreen(returnTo);
            setLoginPrompt(null);
            setScreen(targetAuth);
          }}
        />
      )}

      {/* Global Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-[110] px-4 py-2.5 rounded-full bg-[#001630] text-white text-[12.5px] font-semibold shadow-xl flex items-center gap-2 max-w-[92vw]"
        >
          <span className="material-symbols-outlined text-[14px] text-emerald-400 shrink-0">
            check_circle
          </span>
          <span className="truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}

function LoginPromptModal({
  title,
  message,
  onClose,
  onChooseAuth,
}: {
  title: string;
  message: string;
  onClose: () => void;
  onChooseAuth: (screen: 'mobile-login' | 'mpin-login' | 'register') => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-[#001630]/55 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-[#D8E3EF]/60">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#D8E3EF]/80">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#eff3ff] text-[#125db2] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20.5px]">verified_user</span>
            </div>
            <div className="min-w-0">
              <span className="inline-block text-[12.5px] font-bold uppercase tracking-wider text-[#125db2]">
                Patient Login Required
              </span>
              <h3 className="text-[14px] font-bold text-[#001630] leading-snug">{title}</h3>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close login prompt"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] hover:bg-[#dfe9ff] shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">close</span>
          </button>
        </div>

        <p className="text-[12.5px] text-[#546882] leading-relaxed py-4">{message}</p>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => onChooseAuth('mobile-login')}
            className="w-full h-11 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[12.5px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">sms</span>
            <span>Login with Mobile OTP</span>
          </button>

          <button
            type="button"
            onClick={() => onChooseAuth('mpin-login')}
            className="w-full h-11 rounded-xl bg-[#eff3ff] hover:bg-[#e1ecff] text-[#125db2] text-[12.5px] font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">dialpad</span>
            <span>Login with 4-Digit mPIN</span>
          </button>

          <button
            type="button"
            onClick={() => onChooseAuth('register')}
            className="w-full h-10 rounded-xl border border-[#D8E3EF] bg-white hover:bg-[#F5F8FC] text-[#001630] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px] text-[#125db2]">person_add</span>
            <span>New to Woodlands? Sign Up Now</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full pt-1 text-[12.5px] font-semibold text-[#546882] hover:text-[#001630] transition-colors cursor-pointer"
          >
            Continue Browsing as Guest
          </button>
        </div>
      </div>
    </div>
  );
}

function WalletTopUpModal({
  currentBalance,
  onClose,
  onConfirmTopUp,
}: {
  currentBalance: number;
  onClose: () => void;
  onConfirmTopUp: (amount: number) => void;
}) {
  const [amount, setAmount] = useState('5000');
  const presets = [1000, 5000, 10000, 25000];

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/50 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E3EF]">
          <div>
            <h3 className="text-[14px] font-bold text-[#001630]">Top Up My WalleTree</h3>
            <p className="text-[12.5px] text-[#546882] tabular-nums">
              Current Balance: ₹{currentBalance.toLocaleString('en-IN')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">close</span>
          </button>
        </div>

        <div className="py-4 space-y-4">
          <div className="grid grid-cols-4 gap-2">
            {presets.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setAmount(String(val))}
                className={`h-10 rounded-xl text-[12.5px] font-bold tabular-nums border transition-all cursor-pointer ${
                  Number(amount) === val
                    ? 'bg-[#001630] text-white border-[#001630]'
                    : 'bg-[#F5F8FC] text-[#001630] border-[#D8E3EF] hover:bg-[#eff3ff]'
                }`}
              >
                +₹{val.toLocaleString('en-IN')}
              </button>
            ))}
          </div>

          <label className="block">
            <span className="text-[12.5px] font-semibold text-[#546882]">
              Or enter custom amount (INR)
            </span>
            <div className="mt-1.5 flex items-center h-12 rounded-xl border border-[#D8E3EF] px-3.5 bg-[#F5F8FC] focus-within:bg-white focus-within:border-[#125db2]">
              <span className="font-bold text-[#001630] mr-1.5">₹</span>
              <input
                type="number"
                min={100}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-transparent font-bold text-[14px] text-[#001630] focus:outline-none tabular-nums"
              />
            </div>
          </label>
        </div>

        <button
          type="button"
          onClick={() => onConfirmTopUp(Math.max(0, Number(amount) || 0))}
          className="w-full h-11 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
        >
          <span>Add ₹{(Number(amount) || 0).toLocaleString('en-IN')} via UPI</span>
          <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}

function DigitalQrPassModal({
  patient,
  onClose,
  onNotify,
}: {
  patient: PatientProfile;
  onClose: () => void;
  onNotify: (msg: string) => void;
}) {
  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/55 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E3EF]">
          <div>
            <h3 className="text-[14px] font-bold text-[#001630]">Digital Hospital QR Pass</h3>
            <p className="text-[12.5px] text-[#127A48] font-semibold">ABDM Synced • Active</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">close</span>
          </button>
        </div>

        <div className="py-4 flex flex-col items-center text-center">
          <div className="flex items-center gap-3 w-full bg-[#F5F8FC] rounded-2xl p-3 mb-4 text-left">
            <SafeImage
              src={patient.avatarUrl}
              alt={patient.name}
              className="w-12 h-12 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[12.5px] font-bold text-[#001630] truncate">{patient.name}</p>
              <p className="text-[12.5px] text-[#546882] font-mono">UHID: {patient.uhid}</p>
              <p className="text-[12.5px] text-[#125db2] font-semibold">
                ABHA: {patient.abhaId} • Blood Group: {patient.bloodGroup}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#eff3ff] border border-[#D8E3EF]">
            <svg className="w-36 h-36 text-[#001630]" viewBox="0 0 33 33" fill="currentColor">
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
          <p className="text-[12.5px] text-[#546882] mt-3">
            Scan at OPD Reception, Pharmacy &amp; NABL Lab Kiosks for zero-queue check-in.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(patient.uhid).catch(() => {});
              onNotify(`UHID ${patient.uhid} copied`);
            }}
            className="h-10 rounded-xl bg-[#eff3ff] text-[#125db2] text-[12.5px] font-semibold cursor-pointer"
          >
            Copy UHID
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-xl bg-[#001630] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function EditProfileModal({
  patient,
  onClose,
  onSave,
}: {
  patient: PatientProfile;
  onClose: () => void;
  onSave: (updated: PatientProfile) => void;
}) {
  const [name, setName] = useState(patient.name);
  const [phone, setPhone] = useState(patient.phone);
  const [address, setAddress] = useState(patient.address);
  const [bloodGroup, setBloodGroup] = useState(patient.bloodGroup);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...patient,
      name: name.trim() || patient.name,
      phone: phone.trim() || patient.phone,
      address: address.trim() || patient.address,
      bloodGroup,
    });
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-[#001630]/50 backdrop-blur-sm p-0 sm:p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E3EF]">
          <div>
            <h3 className="text-[14px] font-bold text-[#001630]">Edit Patient Profile</h3>
            <p className="text-[12.5px] text-[#546882] font-mono">UHID: {patient.uhid}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#eff3ff] flex items-center justify-center text-[#546882] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">close</span>
          </button>
        </div>

        <div className="space-y-3">
          <label className="block text-[12.5px] font-semibold text-[#546882]">
            Full Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px] font-semibold text-[#001630]"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-[12.5px] font-semibold text-[#546882]">
              Phone Number
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px] font-semibold text-[#001630]"
              />
            </label>
            <label className="block text-[12.5px] font-semibold text-[#546882]">
              Blood Group
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px] font-semibold text-[#001630]"
              >
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block text-[12.5px] font-semibold text-[#546882]">
            Street Address
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full h-10 rounded-xl border border-[#D8E3EF] px-3 text-[12.5px] font-semibold text-[#001630]"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-xl bg-[#eff3ff] text-[#001630] text-[12.5px] font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 rounded-xl bg-[#001630] hover:bg-[#125db2] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
