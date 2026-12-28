import type { LucideIcon } from 'lucide-react';
import {
  Ambulance,
  Stethoscope,
  Pill,
  FileSearch,
  HeartHandshake,
  ShoppingBasket,
  Wrench,
  ReceiptText,
  Landmark,
  FileSignature,
  BriefcaseBusiness,
  PlaneTakeoff,
  TrainFront,
  Building2,
} from 'lucide-react';

export type ServiceCategoryId =
  | 'all'
  | 'health'
  | 'home'
  | 'office'
  | 'travel';

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  highlights: string[];
  icon: LucideIcon;
  tone: 'blue' | 'orange' | 'emerald' | 'indigo' | 'amber' | 'rose';
  popular?: boolean;
  defaultPrompt: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'all', label: 'All Services' },
  { id: 'health', label: 'Health & Hospital' },
  { id: 'home', label: 'Home & Daily' },
  { id: 'office', label: 'Bank & Office' },
  { id: 'travel', label: 'Airport & Station' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'opd-consultation',
    title: 'OPD Consultation Assistance',
    category: 'health',
    categoryLabel: 'Health & Hospital',
    shortDesc: 'Queue tokens, doctor room escort, prescription notes & live updates for family.',
    highlights: ['OPD registration & token handling', 'Notes of doctor instructions', 'Live WhatsApp updates'],
    icon: Stethoscope,
    tone: 'blue',
    popular: true,
    defaultPrompt: 'Hospital name, doctor/department, patient age, and OPD slot time',
  },
  {
    id: 'hospital-visit',
    title: 'Hospital Visit Companion',
    category: 'health',
    categoryLabel: 'Health & Hospital',
    shortDesc: 'Dedicated attendant for admissions, check-ups, billing desks, and discharge paperwork.',
    highlights: ['Wheelchair & floor navigation', 'Billing & TPA desk coordination', 'Calm, respectful care'],
    icon: Ambulance,
    tone: 'rose',
    popular: true,
    defaultPrompt: 'Hospital name, purpose of visit, and whether wheelchair support is needed',
  },
  {
    id: 'elderly-care',
    title: 'Elderly Care Companion',
    category: 'health',
    categoryLabel: 'Health & Hospital',
    shortDesc: 'Patient, verified helpers for walks, clinic trips, medication reminders & check-ins.',
    highlights: ['Photo updates to children/family', 'Gentle, trusted companions', 'Flexible hourly visits'],
    icon: HeartHandshake,
    tone: 'emerald',
    popular: true,
    defaultPrompt: 'Senior’s location, preferred visit duration, and assistance needed',
  },
  {
    id: 'medicine-delivery',
    title: 'Medicine & Pharmacy Run',
    category: 'health',
    categoryLabel: 'Health & Hospital',
    shortDesc: 'Exact prescription pickup with pharmacy bills shared on WhatsApp before dispatch.',
    highlights: ['Bill photo proof & MRP check', 'Urgent same-day pickup', 'Doorstep handover'],
    icon: Pill,
    tone: 'indigo',
    defaultPrompt: 'Medicine list or prescription readiness, preferred pharmacy & delivery area',
  },
  {
    id: 'report-collection',
    title: 'Lab Report Collection',
    category: 'health',
    categoryLabel: 'Health & Hospital',
    shortDesc: 'Pick up blood tests, scans, and diagnostic files and deliver safely home or to clinic.',
    highlights: ['Scan & lab counter follow-up', 'Digital photo sent instantly', 'Hardcopy home delivery'],
    icon: FileSearch,
    tone: 'blue',
    defaultPrompt: 'Diagnostic lab name, receipt/order number, and delivery address',
  },
  {
    id: 'grocery-shopping',
    title: 'Grocery & Market Shopping',
    category: 'home',
    categoryLabel: 'Home & Daily',
    shortDesc: 'Hand-picked vegetables, fruits, staples, and essentials from your trusted local stores.',
    highlights: ['Fresh quality hand-selection', 'Original store bills provided', 'Zero markup hassle'],
    icon: ShoppingBasket,
    tone: 'emerald',
    popular: true,
    defaultPrompt: 'Shopping list or preferred market/store and delivery time',
  },
  {
    id: 'home-emergency',
    title: 'Home Emergency Help',
    category: 'home',
    categoryLabel: 'Home & Daily',
    shortDesc: 'Rapid on-ground coordination for plumbers, electricians, lockouts, gas, or urgent runs.',
    highlights: ['Fast dispatch (8 AM – 10 PM)', 'Supervises repair vendors', 'Urgent home essentials'],
    icon: Wrench,
    tone: 'orange',
    popular: true,
    defaultPrompt: 'What urgent issue occurred, your address, and how soon you need help',
  },
  {
    id: 'bill-payment',
    title: 'Bill Payment & Utilities',
    category: 'home',
    categoryLabel: 'Home & Daily',
    shortDesc: 'Electricity, water, gas, property tax, and offline utility desk visits handled smoothly.',
    highlights: ['Queue & counter handling', 'Stamped receipts returned', 'Safe, documented handover'],
    icon: ReceiptText,
    tone: 'amber',
    defaultPrompt: 'Bill type (electricity/gas/tax), office location, and preferred day',
  },
  {
    id: 'bank-documentation',
    title: 'Bank & Documentation Help',
    category: 'office',
    categoryLabel: 'Bank & Office',
    shortDesc: 'KYC updates, passbook printing, cheque drops, pension forms, and branch follow-ups.',
    highlights: ['Form filling & photocopy prep', 'Branch queue assistance', 'Senior-friendly support'],
    icon: Landmark,
    tone: 'blue',
    popular: true,
    defaultPrompt: 'Bank branch name and task (KYC, passbook, cheque deposit, pension form, etc.)',
  },
  {
    id: 'office-business',
    title: 'Office & Business Tasks',
    category: 'office',
    categoryLabel: 'Bank & Office',
    shortDesc: 'Document couriers, client drop-offs, vendor coordination, printing & urgent errands.',
    highlights: ['Confidential file handling', 'Multi-stop city errands', 'Signed delivery proof'],
    icon: BriefcaseBusiness,
    tone: 'indigo',
    popular: true,
    defaultPrompt: 'Pickup point, drop/office task details, and deadline',
  },
  {
    id: 'government-office',
    title: 'Government Office Visits',
    category: 'office',
    categoryLabel: 'Bank & Office',
    shortDesc: 'On-ground help at municipal, Aadhaar, PAN, passport, RTO, or registry counters.',
    highlights: ['Checklist & queue management', 'Application status follow-up', 'Time saved from waiting'],
    icon: Building2,
    tone: 'amber',
    defaultPrompt: 'Office name (e.g., municipal/RTO/post office) and work required',
  },
  {
    id: 'paperwork-notary',
    title: 'Documentation & Notary',
    category: 'office',
    categoryLabel: 'Bank & Office',
    shortDesc: 'Stamp paper, notary coordination, courier dispatch, affidavits, and form submissions.',
    highlights: ['Doorstep document pickup', 'Accurate print & binding', 'Secure return delivery'],
    icon: FileSignature,
    tone: 'orange',
    defaultPrompt: 'Type of document/notary work and pickup/drop location',
  },
  {
    id: 'airport-pick-drop',
    title: 'Airport Pick & Drop Help',
    category: 'travel',
    categoryLabel: 'Airport & Station',
    shortDesc: 'Reliable meet-and-greet escort, luggage handling & smooth rides for family or guests.',
    highlights: ['Flight timing coordination', 'Luggage & terminal escort', 'Safe arrival confirmation'],
    icon: PlaneTakeoff,
    tone: 'blue',
    popular: true,
    defaultPrompt: 'Flight number, pickup/drop direction, terminal, date & passenger count',
  },
  {
    id: 'station-pick-drop',
    title: 'Train Station Pick & Drop',
    category: 'travel',
    categoryLabel: 'Airport & Station',
    shortDesc: 'Platform-side assistance for seniors, heavy luggage, and timely train arrival transfers.',
    highlights: ['Platform meet-and-greet', 'Coolie & cab coordination', 'Stress-free family updates'],
    icon: TrainFront,
    tone: 'emerald',
    popular: true,
    defaultPrompt: 'Train name/number, station, platform/time, and pickup or drop address',
  },
];

export const ENGAGEMENT_MODES = [
  {
    id: 'quick-task',
    title: 'Single Quick Task',
    subtitle: 'Best for 1–2 hour errands',
    description: 'Ideal for medicine runs, bill payments, cheque drops, courier errands, or grocery shopping.',
    features: ['Assigned on WhatsApp in minutes', 'Live photo & receipt updates', 'Pay only after completion'],
    cta: 'Book Quick Task',
    recommended: false,
  },
  {
    id: 'half-day',
    title: 'Half-Day Assistant',
    subtitle: 'Up to 4 hours dedicated',
    description: 'Perfect for hospital OPD visits, bank KYC documentation, government counters, or multi-stop errands.',
    features: ['Same helper stays with you', 'Queue & paperwork handling', 'Ideal for parents & clinics'],
    cta: 'Book Half-Day Help',
    recommended: true,
  },
  {
    id: 'full-day',
    title: 'Full-Day / Travel Escort',
    subtitle: 'Up to 8 hours or event day',
    description: 'Complete support for hospital discharges, airport/station pick & drop, office tasks, or shifting prep.',
    features: ['Priority verified attendant', 'Flexible start time (8 AM–10 PM)', 'Dedicated coordinator call'],
    cta: 'Book Full-Day Help',
    recommended: false,
  },
  {
    id: 'family-care',
    title: 'Monthly Family Retainer',
    subtitle: 'For regular & senior care',
    description: 'Consistent weekly check-ins, refills, banking & errands for parents living independently.',
    features: ['Familiar trusted assistant', 'Scheduled monthly routine', 'Family WhatsApp summary'],
    cta: 'Ask About Monthly Plan',
    recommended: false,
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Task',
    desc: 'Pick any service above or describe your custom home, hospital, bank, office, or travel task.',
  },
  {
    step: '02',
    title: 'Confirm on WhatsApp',
    desc: 'Your booking details open pre-filled in WhatsApp. Get instant availability and a clear quote.',
  },
  {
    step: '03',
    title: 'Verified Helper Arrives',
    desc: 'A background-checked OwnDuty assistant reaches on time with live phone & photo updates.',
  },
  {
    step: '04',
    title: 'Task Done, Pay Peacefully',
    desc: 'Receive original receipts, prescription photos, or drop confirmation — pay after completion.',
  },
];

export const WHO_WE_HELP = [
  {
    role: 'Working Families & Out-of-City Children',
    quote: 'When you cannot leave work or live in another city, OwnDuty accompanies your parents to OPD appointments, collects reports, and shares every update directly with you.',
    scenario: 'Hospital OPD • Elder Care • Medicine Refills',
  },
  {
    role: 'Senior Citizens Living Independently',
    quote: 'Skip long bank queues, heavy grocery bags, and stressful train station platforms. Our polite assistants help patiently from your doorstep and back.',
    scenario: 'Bank KYC • Groceries • Station Pick & Drop',
  },
  {
    role: 'Founders & Busy Offices',
    quote: 'Offload time-consuming field errands—client document drops, notary work, municipal office runs, printing, and vendor coordination—without pulling staff off core work.',
    scenario: 'Office Errands • Documentation • Couriers',
  },
];

export const FAQS = [
  {
    q: 'How do I book an assistant on OwnDuty?',
    a: 'Simply click any "Book on WhatsApp" button, fill in optional task details (date, area, instructions), and tap Send. It redirects straight to our official WhatsApp (90936 46687) with everything pre-filled—no app download or password needed.',
  },
  {
    q: 'Can I hire someone for a task not listed on the website?',
    a: 'Yes! Use the "Custom Task" box or booking form to describe any safe, legal home or work-related task—from supervising a plumber to picking up a parcel or escorting guests—and we will confirm availability on WhatsApp.',
  },
  {
    q: 'Are OwnDuty assistants safe and trustworthy for senior citizens?',
    a: 'Every OwnDuty assistant is ID-verified, personally briefed on respectful etiquette, and stays connected to our coordinator team during the entire task. For elderly care and hospital visits, we share regular WhatsApp updates and photos with family members.',
  },
  {
    q: 'How are charges calculated and when do I pay?',
    a: 'Charges depend on task duration, distance, and urgency. We share a clear, upfront quote on WhatsApp before assigning anyone—no hidden markups on groceries, medicines, or utility bills (original receipts are always handed over).',
  },
  {
    q: 'What are your working hours and how early should I book?',
    a: 'We operate 8 AM to 10 PM, every day including weekends. For scheduled hospital OPDs or airport/train pickups, booking a day prior guarantees your preferred slot. For urgent errands, WhatsApp or call us directly for fastest dispatch.',
  },
  {
    q: 'Can you handle airport and train station pick & drop with luggage?',
    a: 'Yes. Our assistant coordinates with your flight or train timing, meets passengers at the gate or platform, helps with luggage and cab coordination, and sends an arrival confirmation to your family on WhatsApp.',
  },
  {
    q: 'Which areas in Kolkata does OwnDuty cover?',
    a: 'Our primary hub is Madhyamgram, Kolkata, with regular service across Barasat, Hridaypur, New Barrackpore, Birati, Dum Dum, Kolkata Airport (CCU), Sodepur, Jessore Road, Salt Lake, New Town / Rajarhat, and Sealdah or Howrah station transfers.',
  },
];
