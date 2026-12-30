import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Heart,
  Phone,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { BUSINESS } from '../config/business';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  onOpenBooking: (presetTitle?: string, initialDetails?: string) => void;
}

const QUICK_CHIPS = [
  'OPD Consultation Assistance',
  'Hospital Visit Companion',
  'Grocery & Market Shopping',
  'Bank & Documentation Help',
  'Airport Pick & Drop Help',
  'Home Emergency Help',
];

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [customTask, setCustomTask] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customTask.trim();
    if (trimmed) {
      onOpenBooking('Custom Home or Work Task', trimmed);
    } else {
      onOpenBooking();
    }
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFFDF9] pb-14 pt-12 sm:pb-18 sm:pt-16"
    >
      {/* Subtle layered architectural accents */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#1557C0]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-hero-grid opacity-60 [mask-image:linear-gradient(to_bottom,white,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1557C0]/20 bg-blue-50/70 px-3.5 py-1.5 text-xs font-semibold text-[#1557C0] sm:text-[13px]">
              <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
              <span>Why Families Trust OwnDuty</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0B1F44] sm:text-4xl lg:text-[2.75rem]">
              Real Human Help,{' '}
              <span className="relative inline-block text-[#F97316]">
                Right at Your Doorstep.
                <svg
                  viewBox="0 0 320 14"
                  className="absolute -bottom-1.5 left-0 w-full text-[#F97316]/35"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C75 3.5 220 2 317 9.5"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[1.1rem]">
              Hire trusted, ID-verified personal assistants in{' '}
              <strong className="font-semibold text-[#0B1F44]">
                Madhyamgram &amp; Kolkata
              </strong>{' '}
              for{' '}
              <strong className="font-semibold text-[#0B1F44]">
                OPD &amp; hospital visits, groceries, bank documentation, home emergencies, office errands,
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-[#0B1F44]">
                airport or train station pick &amp; drop.
              </strong>
            </p>

            {/* Primary Action Row */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#16A34A] px-7 py-4 text-base font-bold text-white shadow-wa hover:bg-[#15803D] transition-all active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Book on WhatsApp</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0B1F44]/15 bg-white px-6 py-3.5 text-base font-semibold text-[#0B1F44] hover:border-[#1557C0]/40 hover:bg-blue-50/60 transition-colors"
              >
                <span>View Services</span>
                <ArrowDown className="h-4 w-4 text-[#1557C0]" />
              </a>

              <a
                href={BUSINESS.phoneTel}
                className="inline-flex items-center justify-center gap-2 px-2 py-2 text-sm font-semibold text-[#1557C0] hover:text-[#0B3B8C] sm:hidden"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>

            {/* Trust Pillars */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1557C0]/10 text-[#1557C0]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                ID-Verified Team
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F97316]/12 text-[#EA580C]">
                  <Clock className="h-4 w-4" />
                </span>
                On-Time Dispatch
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#15803D]">
                  <Heart className="h-4 w-4" />
                </span>
                Caring Support
              </div>
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Subtle brand curve backdrop */}
            <div
              className="absolute -bottom-4 -right-4 h-[85%] w-[88%] rounded-[2.25rem] bg-gradient-to-br from-[#1557C0] to-[#0B3B8C] opacity-95"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-2 -left-3 h-28 w-28 rounded-[1.75rem] bg-[#F97316]"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-slate-100 shadow-2xl">
              <img
                src="/images/hero-assistant.jpg"
                alt="Smiling OwnDuty personal assistant accompanying a senior Indian woman at home"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1F44]/40 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Clean corner badge — positioned clear of faces */}
            <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
              <div className="sm:absolute sm:-left-6 sm:top-6 flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-card backdrop-blur-md">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#16A34A]/12 text-[#16A34A]">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#0B1F44]">Live WhatsApp Updates</p>
                  <p className="text-[11px] font-medium text-slate-500">Photos &amp; bill proof shared</p>
                </div>
              </div>

              <div className="sm:absolute sm:-bottom-5 sm:right-5 flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-4 py-2.5 shadow-card backdrop-blur-md">
                <div className="leading-tight">
                  <div className="flex items-center gap-0.5 text-[#F97316]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#F97316]" />
                    ))}
                  </div>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-600">
                    Trusted by local families
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Quick Task Booking Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-12 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-card sm:mt-16 sm:p-6"
        >
          <form onSubmit={handleQuickSubmit} className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex-1">
              <label htmlFor="quick-task-input" className="sr-only">
                Describe the task you need help with
              </label>
              <input
                id="quick-task-input"
                type="text"
                value={customTask}
                onChange={(e) => setCustomTask(e.target.value)}
                placeholder="What task do you need help with today? (e.g. Mom's OPD visit tomorrow, bank KYC, airport pickup...)"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10 sm:text-[15px]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-warm hover:bg-[#EA580C] transition-all active:scale-[0.98] sm:text-[15px]"
            >
              <span>Book Assistant</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Popular:</span>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => onOpenBooking(chip)}
                className="cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-[#1557C0]/40 hover:bg-blue-50 hover:text-[#1557C0] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
