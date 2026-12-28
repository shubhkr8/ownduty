import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HeartPulse, ShoppingBag } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FeaturedSpotlightProps {
  onOpenBooking: (presetTitle: string, initialDetails?: string) => void;
}

export const FeaturedSpotlight: React.FC<FeaturedSpotlightProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative bg-[#F3F6FB] py-16 sm:py-22 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-soft-dots opacity-70" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Healthcare & OPD Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-card"
          >
            <div className="relative overflow-hidden">
              <img
                src="/images/service-hospital.jpg"
                alt="OwnDuty assistant calmly escorting a senior gentleman in a modern hospital OPD corridor"
                width={1024}
                height={768}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#1557C0] shadow-sm backdrop-blur-sm">
                <HeartPulse className="h-3.5 w-3.5 text-rose-500" />
                Most Requested by Families
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0B1F44]">
                OPD &amp; Hospital Companionship You Can Trust
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Cannot take leave from office or live in another city? Our patient, uniformed attendant escorts your loved ones right from doorstep pickup through registration, doctor consultation, billing, and return home.
              </p>

              <ul className="mt-5 grid gap-2.5 text-sm font-medium text-slate-700 sm:grid-cols-2">
                {[
                  'OPD tokens & queue waiting',
                  'Prescription & test notes',
                  'Wheelchair & floor support',
                  'Live updates to family',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => onOpenBooking('OPD Consultation Assistance')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1557C0] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B3B8C] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Book Hospital Assistant</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Daily Home & Errands Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-card"
          >
            <div className="relative overflow-hidden">
              <img
                src="/images/service-grocery.jpg"
                alt="OwnDuty personal assistant handing a paper bag of fresh groceries to a smiling Indian homeowner"
                width={1024}
                height={768}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#15803D] shadow-sm backdrop-blur-sm">
                <ShoppingBag className="h-3.5 w-3.5 text-[#F97316]" />
                Zero-Markup Transparency
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0B1F44]">
                Daily Groceries, Bank Runs &amp; Urgent Home Help
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Unlike impersonal delivery apps, OwnDuty sends a real human who shops from your preferred local market, fills out bank KYC forms, waits at utility counters, or supervises emergency repairs at home.
              </p>

              <ul className="mt-5 grid gap-2.5 text-sm font-medium text-slate-700 sm:grid-cols-2">
                {[
                  'Hand-picked fresh groceries',
                  'Original store & bank bills',
                  'Home repair supervision',
                  'Airport & station escort',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Grocery & Market Shopping')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-warm hover:bg-[#EA580C] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Book Daily Errand Help</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
