import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  FileCheck2,
  HeartHandshake,
  Home,
  Landmark,
  Pill,
  Plane,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { BUSINESS } from '../config/business';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface EcosystemBannerProps {
  onOpenBooking: (presetTitle: string) => void;
}

interface HubService {
  id: string;
  label: string;
  shortLabel: string;
  bookingTitle: string;
  caption: string;
  image: string;
  alt: string;
  ring: 'blue' | 'orange';
  icon: LucideIcon;
  desktopClass: string;
  orbitPos: { left: string; top: string };
}

const HUB_SERVICES: HubService[] = [
  {
    id: 'hospital',
    label: 'Hospital Companion',
    shortLabel: 'Hospital',
    bookingTitle: 'Hospital Visit Companion',
    caption: 'OPD escort, tokens & billing support',
    image: '/images/service-hospital.jpg',
    alt: 'OwnDuty assistant accompanying a senior man in a hospital OPD corridor',
    ring: 'blue',
    icon: Stethoscope,
    desktopClass: 'left-[2%] top-[16%]',
    orbitPos: { left: '12%', top: '36%' },
  },
  {
    id: 'medicine',
    label: 'Medicine Delivery',
    shortLabel: 'Medicine',
    bookingTitle: 'Medicine & Pharmacy Run',
    caption: 'Original pharmacy bill shared on WhatsApp',
    image: '/images/service-medicine.jpg',
    alt: 'OwnDuty assistant delivering prescription medicines to a senior gentleman',
    ring: 'orange',
    icon: Pill,
    desktopClass: 'left-[18%] top-[2%]',
    orbitPos: { left: '28%', top: '12%' },
  },
  {
    id: 'airport',
    label: 'Airport & Rail Pick & Drop',
    shortLabel: 'Airport/Rail',
    bookingTitle: 'Airport Pick & Drop Help',
    caption: 'CCU Airport, Barasat, Dum Dum & Sealdah',
    image: '/images/service-airport.jpg',
    alt: 'OwnDuty assistant helping a senior couple with luggage at airport arrivals',
    ring: 'orange',
    icon: Plane,
    desktopClass: 'left-[1%] top-[53%]',
    orbitPos: { left: '12%', top: '64%' },
  },
  {
    id: 'elderly',
    label: 'Elderly Care',
    shortLabel: 'Elderly Care',
    bookingTitle: 'Elderly Care Companion',
    caption: 'Patient check-ins & family photo updates',
    image: '/images/service-elderly.jpg',
    alt: 'Female OwnDuty assistant warmly supporting a smiling senior woman at home',
    ring: 'blue',
    icon: HeartHandshake,
    desktopClass: 'left-[18%] bottom-[2%]',
    orbitPos: { left: '28%', top: '88%' },
  },
  {
    id: 'grocery',
    label: 'Grocery Shopping',
    shortLabel: 'Grocery',
    bookingTitle: 'Grocery & Market Shopping',
    caption: 'Hand-picked essentials from local markets',
    image: '/images/service-grocery.jpg',
    alt: 'OwnDuty assistant delivering fresh groceries to a family home',
    ring: 'blue',
    icon: ShoppingCart,
    desktopClass: 'right-[18%] top-[2%]',
    orbitPos: { left: '72%', top: '12%' },
  },
  {
    id: 'bank',
    label: 'Bank & KYC Work',
    shortLabel: 'Bank Work',
    bookingTitle: 'Bank & Documentation Help',
    caption: 'Forms, passbook, cheques & branch visits',
    image: '/images/service-bank.jpg',
    alt: 'OwnDuty assistant helping a senior man with bank documentation forms',
    ring: 'orange',
    icon: Landmark,
    desktopClass: 'right-[2%] top-[16%]',
    orbitPos: { left: '88%', top: '36%' },
  },
  {
    id: 'bills',
    label: 'Bill Payment',
    shortLabel: 'Bills',
    bookingTitle: 'Bill Payment & Utilities',
    caption: 'Utility counters with stamped receipts',
    image: '/images/service-bills.jpg',
    alt: 'Happy homeowner seeing bill payment confirmation on her phone',
    ring: 'blue',
    icon: Zap,
    desktopClass: 'right-[1%] top-[53%]',
    orbitPos: { left: '88%', top: '64%' },
  },
  {
    id: 'reports',
    label: 'Report Collection',
    shortLabel: 'Reports',
    bookingTitle: 'Lab Report Collection',
    caption: 'Diagnostic pickup & instant PDF photo',
    image: '/images/service-reports.jpg',
    alt: 'Female OwnDuty assistant handing a medical report folder at home',
    ring: 'orange',
    icon: FileCheck2,
    desktopClass: 'right-[18%] bottom-[2%]',
    orbitPos: { left: '72%', top: '88%' },
  },
];

const RIBBON_ITEMS = [
  { icon: Home, label: 'For Families' },
  { icon: HeartHandshake, label: 'For Elders' },
  { icon: ShieldCheck, label: 'Verified Assistants' },
  { icon: Clock, label: 'Save Time, Every Day' },
];

export const EcosystemBanner: React.FC<EcosystemBannerProps> = ({ onOpenBooking }) => {
  const [activeId, setActiveId] = useState<string>(HUB_SERVICES[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const activeService = HUB_SERVICES.find((s) => s.id === activeId) ?? HUB_SERVICES[0];

  // Auto-cycle showcase gently through all 8 services until user interacts
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = HUB_SERVICES.findIndex((s) => s.id === prev);
        return HUB_SERVICES[(idx + 1) % HUB_SERVICES.length].id;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#FFFDF9] to-[#F4F8FF] pb-12 pt-5 sm:pb-14 sm:pt-7 lg:pt-8"
    >
      {/* Subtle architectural wave tints echoing OwnDuty brand */}
      <div
        className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-[#F97316]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-16 h-96 w-96 rounded-full bg-[#1557C0]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Hero Header — crisp H1 + Madhyamgram locality + instant dual CTA */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#F97316]/25 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2410C] shadow-xs sm:text-xs">
            <span className="animate-live-dot h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
            <span>{BUSINESS.primaryArea}, {BUSINESS.city}</span>
            <span className="text-[#F97316]/50" aria-hidden="true">•</span>
            <span>{BUSINESS.hoursDisplay}, Every Day</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-3 font-display text-[1.95rem] font-extrabold leading-[1.08] tracking-tight text-[#0B1F44] sm:text-4xl lg:text-[2.85rem]"
          >
            Your Daily Tasks,{' '}
            <span className="text-[#F97316]">Our Responsibility.</span>
          </h1>

          <p className="mx-auto mt-2.5 max-w-2xl text-xs font-semibold uppercase tracking-[0.16em] text-[#1557C0] sm:text-[13px]">
            One Platform · Every Daily Task · Done For You on WhatsApp
          </p>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Tap any task around the phone to book an ID-verified assistant for OPD &amp; hospital visits, groceries, bank KYC, home emergencies, or airport &amp; station transfers.
          </p>
        </div>

        {/* Desktop Interactive Radial Ecosystem */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="relative mx-auto mt-6 hidden min-h-[580px] max-w-[1160px] items-center justify-center lg:flex"
        >
          {/* Gently Rotating Concentric Orbit Rings */}
          <svg
            viewBox="0 0 960 640"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <g className="animate-orbit-slow">
              <circle
                cx="480"
                cy="320"
                r="235"
                stroke="#1557C0"
                strokeOpacity="0.2"
                strokeWidth="1.5"
                strokeDasharray="6 10"
              />
            </g>
            <g className="animate-orbit-reverse">
              <circle
                cx="480"
                cy="320"
                r="310"
                stroke="#F97316"
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="5 12"
              />
            </g>
            <circle cx="480" cy="320" r="195" stroke="#1557C0" strokeOpacity="0.08" strokeWidth="20" />
            <circle cx="480" cy="320" r="150" stroke="#F97316" strokeOpacity="0.08" strokeWidth="2" />
          </svg>

          {/* 8 Orbiting Service Bubbles */}
          {HUB_SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            const isSelected = svc.id === activeId;
            const ringColor = svc.ring === 'blue' ? 'border-[#1557C0]' : 'border-[#F97316]';
            const badgeBg = svc.ring === 'blue' ? 'bg-[#1557C0]' : 'bg-[#F97316]';

            return (
              <motion.button
                key={svc.id}
                type="button"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.38, delay: idx * 0.035 }}
                onMouseEnter={() => setActiveId(svc.id)}
                onFocus={() => setActiveId(svc.id)}
                onClick={() => {
                  setActiveId(svc.id);
                  onOpenBooking(svc.bookingTitle);
                }}
                aria-label={`Book ${svc.label} on WhatsApp`}
                className={`group absolute ${svc.desktopClass} z-10 flex w-[178px] cursor-pointer flex-col items-center text-center focus:outline-none`}
              >
                <div
                  className="animate-float-soft relative"
                  style={{ animationDelay: `${idx * 0.45}s`, animationDuration: `${5 + (idx % 3) * 0.8}s` }}
                >
                  {isSelected && (
                    <span
                      className={`animate-wa-pulse pointer-events-none absolute -inset-1 rounded-full border-2 ${
                        svc.ring === 'blue' ? 'border-[#1557C0]/50' : 'border-[#F97316]/50'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`h-[124px] w-[124px] overflow-hidden rounded-full border-[4px] ${ringColor} bg-white p-1 shadow-card transition-all duration-300 ${
                      isSelected
                        ? 'scale-105 shadow-card-hover ring-4 ring-[#1557C0]/15'
                        : 'group-hover:scale-105 group-hover:shadow-card-hover'
                    }`}
                  >
                    <img
                      src={svc.image}
                      alt={svc.alt}
                      width={400}
                      height={400}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  </div>
                  <span
                    className={`absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white ${badgeBg} text-white shadow-md`}
                  >
                    <Icon className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </span>
                </div>

                <span
                  className={`mt-2.5 inline-block rounded-full border px-3 py-1 text-xs font-bold leading-tight shadow-xs transition-colors ${
                    isSelected
                      ? 'border-[#0B1F44] bg-[#0B1F44] text-white'
                      : 'border-slate-200/90 bg-white text-[#0B1F44] group-hover:border-[#1557C0]/40'
                  }`}
                >
                  {svc.label}
                </span>
              </motion.button>
            );
          })}

          {/* Center Interactive OwnDuty Quick-Book Phone */}
          <PhoneHubCard activeService={activeService} onSelect={setActiveId} onOpenBooking={onOpenBooking} />
        </div>

        {/* Tablet & Mobile Orbital Circle Around Smaller Phone */}
        <div
          className="mt-7 lg:hidden"
          onTouchStart={() => setIsPaused(true)}
        >
          <div className="relative mx-auto h-[396px] w-full max-w-[356px] sm:h-[510px] sm:max-w-[540px]">
            {/* Concentric Rotating Orbit Rings behind mobile hub */}
            <svg
              viewBox="0 0 360 396"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <g className="animate-orbit-slow">
                <circle
                  cx="180"
                  cy="198"
                  r="146"
                  stroke="#1557C0"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                  strokeDasharray="5 7"
                />
              </g>
              <g className="animate-orbit-reverse">
                <circle
                  cx="180"
                  cy="198"
                  r="112"
                  stroke="#F97316"
                  strokeOpacity="0.22"
                  strokeWidth="1.25"
                  strokeDasharray="4 8"
                />
              </g>
              <circle cx="180" cy="198" r="78" stroke="#1557C0" strokeOpacity="0.08" strokeWidth="14" />
            </svg>

            {/* 8 Orbiting Circular Bubbles */}
            {HUB_SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              const isSelected = svc.id === activeId;
              const ringColor = svc.ring === 'blue' ? 'border-[#1557C0]' : 'border-[#F97316]';
              const badgeBg = svc.ring === 'blue' ? 'bg-[#1557C0]' : 'bg-[#F97316]';

              return (
                <motion.button
                  key={svc.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.32, delay: idx * 0.025 }}
                  style={{ left: svc.orbitPos.left, top: svc.orbitPos.top }}
                  onClick={() => {
                    setActiveId(svc.id);
                    onOpenBooking(svc.bookingTitle);
                  }}
                  aria-label={`Book ${svc.label} on WhatsApp`}
                  className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center text-center focus:outline-none"
                >
                  <div className="relative">
                    <div
                      className={`h-[56px] w-[56px] overflow-hidden rounded-full border-[3px] ${ringColor} bg-white p-0.5 shadow-card transition-all sm:h-[78px] sm:w-[78px] sm:border-[3.5px] ${
                        isSelected ? 'scale-105 ring-4 ring-[#1557C0]/20' : 'active:scale-95'
                      }`}
                    >
                      <img
                        src={svc.image}
                        alt={svc.alt}
                        width={400}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded-full object-cover object-top"
                      />
                    </div>
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 flex h-5.5 w-5.5 items-center justify-center rounded-full border-[1.5px] border-white ${badgeBg} text-white shadow-sm sm:h-7 sm:w-7`}
                    >
                      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2.3} />
                    </span>
                  </div>
                  <span
                    className={`mt-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9.5px] font-bold leading-tight shadow-xs transition-colors sm:mt-1.5 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                      isSelected
                        ? 'border-[#0B1F44] bg-[#0B1F44] text-white'
                        : 'border-slate-200/90 bg-white/95 text-[#0B1F44]'
                    }`}
                  >
                    {svc.shortLabel}
                  </span>
                </motion.button>
              );
            })}

            {/* Smaller Center Phone Mockup */}
            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <MiniPhoneCard activeService={activeService} onOpenBooking={onOpenBooking} />
            </div>
          </div>

          {/* Comfortable thumb-tap CTA card right below the mobile orbit */}
          <div className="mx-auto mt-4 flex max-w-[356px] items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-card sm:max-w-[460px]">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-extrabold text-[#0B1F44]">
                {activeService.label}
              </p>
              <p className="truncate text-[11.5px] font-medium text-slate-500">
                {activeService.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking(activeService.bookingTitle)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white shadow-wa active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Book</span>
            </button>
          </div>
        </div>

        {/* Signature Navy Trust Ribbon echoing attached poster */}
        <div className="mx-auto mt-7 max-w-4xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#0B1F44] via-[#1557C0] to-[#0B1F44] p-4 shadow-xl sm:mt-8 sm:rounded-full sm:px-8 sm:py-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-white/20">
            {RIBBON_ITEMS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-2.5 text-white sm:px-3"
              >
                <Icon className="h-5 w-5 shrink-0 text-orange-300" />
                <span className="text-xs font-bold leading-tight sm:text-[13px]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface MiniPhoneCardProps {
  activeService: HubService;
  onOpenBooking: (presetTitle: string) => void;
}

const MiniPhoneCard: React.FC<MiniPhoneCardProps> = ({ activeService, onOpenBooking }) => {
  const ActiveIcon = activeService.icon;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="w-[122px] rounded-[1.55rem] border-[4.5px] border-[#0B1F44] bg-white px-2.5 pb-2.5 pt-2 shadow-[0_18px_36px_-14px_rgba(11,31,68,0.42)] sm:w-[168px] sm:rounded-[2rem] sm:border-[5.5px] sm:px-3.5 sm:pb-3.5 sm:pt-2.5"
    >
      {/* Dynamic island */}
      <div
        className="mx-auto mb-1.5 h-2 w-10 rounded-full bg-[#0B1F44] sm:mb-2 sm:h-2.5 sm:w-14"
        aria-hidden="true"
      />

      <div className="flex flex-col items-center text-center">
        <span className="font-display text-[13px] font-extrabold leading-none tracking-tight sm:text-base">
          <span className="text-[#0B1F44]">Own</span>
          <span className="text-[#F97316]">Duty</span>
        </span>
        <p className="mt-1 text-[9.5px] font-bold text-slate-500 sm:text-[11px]">
          Namaste! 🙏
        </p>

        {/* Highlighted Active Service with smooth crossfade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="mt-2 flex flex-col items-center sm:mt-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#1557C0] sm:h-11 sm:w-11">
              <ActiveIcon className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5" strokeWidth={2.2} />
            </div>
            <p className="mt-1.5 line-clamp-1 w-full text-[9.5px] font-extrabold text-[#0B1F44] sm:text-xs">
              {activeService.shortLabel}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Compact Book Button */}
      <button
        type="button"
        onClick={() => onOpenBooking(activeService.bookingTitle)}
        className="btn-sheen mt-2 flex w-full cursor-pointer items-center justify-center gap-1 rounded-full bg-[#F97316] px-2 py-1.5 text-[9.5px] font-extrabold text-white shadow-sm active:scale-95 sm:mt-2.5 sm:py-2 sm:text-[11px]"
      >
        <WhatsAppIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span>Book</span>
        <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
      </button>

      <p className="mt-1.5 flex items-center justify-center gap-1 text-[7.5px] font-semibold text-slate-400 sm:text-[9px]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
        <span>WhatsApp Booking</span>
      </p>
    </motion.div>
  );
};

interface PhoneHubCardProps {
  activeService: HubService;
  onSelect: (id: string) => void;
  onOpenBooking: (presetTitle: string) => void;
}

const PhoneHubCard: React.FC<PhoneHubCardProps> = ({
  activeService,
  onSelect,
  onOpenBooking,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-20 w-[292px] rounded-[2.6rem] border-[7px] border-[#0B1F44] bg-white p-4 shadow-[0_28px_60px_-20px_rgba(11,31,68,0.38)] sm:w-[308px]"
    >
      {/* Subtle dynamic island */}
      <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#0B1F44]" aria-hidden="true" />

      <div className="flex flex-col items-center text-center">
        <BrandLogo size="sm" />
        <p className="mt-2.5 text-sm font-extrabold text-[#0B1F44]">Namaste! 🙏</p>
        <p className="text-xs font-medium text-slate-500">How can we help you today?</p>
      </div>

      {/* 8 Live Selectable Service Tiles */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        {HUB_SERVICES.map((svc) => {
          const Icon = svc.icon;
          const isSelected = svc.id === activeService.id;
          return (
            <button
              key={svc.id}
              type="button"
              onClick={() => onSelect(svc.id)}
              className={`flex cursor-pointer flex-col items-center rounded-xl border p-1.5 transition-all ${
                isSelected
                  ? 'border-[#1557C0] bg-blue-50 text-[#1557C0] shadow-xs'
                  : 'border-slate-100 bg-slate-50/80 text-slate-600 hover:border-slate-200 hover:bg-white'
              }`}
              aria-pressed={isSelected}
              title={svc.label}
            >
              <Icon className="h-4.5 w-4.5" strokeWidth={2} />
              <span className="mt-1 line-clamp-1 text-[9.5px] font-bold leading-none">
                {svc.shortLabel.split('/')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Service Preview with smooth animated transition */}
      <div className="mt-3.5 min-h-[60px] overflow-hidden rounded-2xl border border-slate-100 bg-[#F3F6FB] px-3 py-2.5 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <p className="text-xs font-extrabold text-[#0B1F44]">{activeService.label}</p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-600">{activeService.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Real Action Button → Opens WhatsApp Booking */}
      <button
        type="button"
        onClick={() => onOpenBooking(activeService.bookingTitle)}
        className="btn-sheen mt-3.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F97316] px-4 py-3 text-xs font-extrabold text-white shadow-warm hover:bg-[#EA580C] transition-all active:scale-[0.98]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Book {activeService.shortLabel}</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      {/* Honest footer pill — replaces fake mobile app tabs */}
      <div className="mt-3 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-2.5 text-[10.5px] font-semibold text-slate-500">
        <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
        <span>WhatsApp Booking · No App Needed</span>
      </div>
    </motion.div>
  );
};
