import React from 'react';
import { Sparkles } from 'lucide-react';

const TICKER_ITEMS = [
  'OPD Consultation Escort',
  'Kolkata Airport (CCU) Pick & Drop',
  'Hospital Visit Companion',
  'Madhyamgram • Barasat • Birati',
  'Bank KYC & Documentation',
  'Fresh Grocery Shopping',
  'Elderly Care Companionship',
  'Medicine & Lab Reports',
  'Home Emergency Help',
  'Dum Dum • Salt Lake • New Town',
  'Office & Business Errands',
  'Train Station Pick & Drop',
];

export const BrandMarquee: React.FC = () => {
  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-slate-200/80 bg-[#0B1F44] py-3.5 text-white select-none"
      aria-label="Key OwnDuty services and Kolkata coverage areas"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0B1F44] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0B1F44] to-transparent"
        aria-hidden="true"
      />

      <div className="animate-marquee items-center gap-8 pr-8">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-blue-50/90 sm:text-[13px]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
