export type AppScreen =
  | 'mobile-login'
  | 'mpin-login'
  | 'otp-verify'
  | 'register'
  | 'set-mpin'
  | 'dashboard'
  | 'select-specialty'
  | 'select-doctor'
  | 'book-appointment'
  | 'booking-confirmed'
  | 'lab-booking-confirmed'
  | 'bookings-hub'
  | 'clinical-records'
  | 'billing-wallet'
  | 'vital-tracker'
  | 'log-vital'
  | 'health-packages'
  | 'ip-care'
  | 'family-members'
  | 'settings-security'
  | 'help-support';

export type LanguageCode = 'en' | 'bn' | 'hi';

export type AppThemeId = 'blue' | 'teal' | 'indigo' | 'emerald' | 'plum';

export type ConsultationMode = 'opd' | 'tele';

export interface PatientProfile {
  id: string;
  title: string;
  name: string;
  relation: string;
  uhid: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  dob: string;
  pincode: string;
  cityState: string;
  abhaId: string;
  address: string;
  avatarUrl: string;
  bloodGroup: string;
}

export interface SpecialtyItem {
  id: string;
  name: string;
  shortName: string;
  doctorsCount: number;
  badge?: {
    label: string;
    tone: 'hot' | 'top' | 'care';
  };
  iconBg: string;
  iconColor: string;
  keywords: string[];
}

export interface DoctorItem {
  id: string;
  name: string;
  specialty: string;
  title: string;
  experienceYears: number;
  rating: number;
  reviewCount: string;
  opdFee: number;
  teleFee: number;
  nextSlotLabel: string;
  availableToday: boolean;
  topRated: boolean;
  location: string;
  campus: string;
  photoUrl: string;
  qualifications: string;
  languages: string[];
  bio: string;
  modes: ConsultationMode[];
}

export interface TimeSlotItem {
  time: string;
  session: 'morning' | 'evening';
  status: 'available' | 'fast-filling' | 'booked' | 'recommended';
}

export interface AppointmentRecord {
  id: string;
  ref: string;
  tokenNumber: string;
  queueAhead: number;
  doctor: DoctorItem;
  patient: PatientProfile;
  mode: ConsultationMode;
  dateLabel: string;
  timeSlot: string;
  feePaid: number;
  symptoms: string[];
  notes: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  txnId: string;
  invoiceNo: string;
  bookedAt: string;
  paidViaWallet: boolean;
}

export interface LabReportItem {
  id: string;
  title: string;
  category: string;
  date: string;
  orderedBy: string;
  status: 'New' | 'Reviewed';
  summary: string;
  metrics: Array<{ label: string; value: string; range: string; flag?: 'normal' | 'high' | 'low' }>;
}

export interface PrescriptionItem {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  refillDue: boolean;
  medications: Array<{ name: string; dosage: string; duration: string }>;
}

export interface VitalEntry {
  id: string;
  recordedAt: string;
  bpSystolic: number;
  bpDiastolic: number;
  sugarFasting: number;
  pulse: number;
  spo2: number;
  temperature?: number;
  source?: string;
  notes?: string;
  category?: 'bp' | 'hr' | 'sugar' | 'spo2-temp';
  sugarType?: 'Fasting' | 'Post-Meal' | 'Random';
}

export interface WalletTransaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: 'debit' | 'credit';
  date: string;
  ref: string;
}

export interface HealthPackageItem {
  id: string;
  title: string;
  subtitle: string;
  testsCount: number;
  originalPrice: number;
  offerPrice: number;
  badge: string;
  fastingRequired: boolean;
}

export type LabItemCategory = 'test' | 'profile' | 'packages';

export interface LabBookedItemSummary {
  id: string;
  title: string;
  category: LabItemCategory;
  parametersCount: number;
  offerPrice: number;
  reportTime: string;
}

export interface LabBookingRecord {
  id: string;
  ref: string;
  title: string;
  items: LabBookedItemSummary[];
  primaryCategory: LabItemCategory;
  collectionType: 'home' | 'hospital';
  locationLabel: string;
  dateLabel: string;
  timeSlot: string;
  patient: PatientProfile;
  totalPaid: number;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  txnId: string;
  invoiceNo: string;
  paidViaWallet: boolean;
  bookedAt: string;
}

