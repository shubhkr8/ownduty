import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ENGAGEMENT_MODES } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

interface EngagementPlansProps {
  onSelectPlan: (planTitle: string) => void;
}

export const EngagementPlans: React.FC<EngagementPlansProps> = ({ onSelectPlan }) => {
  return (
    <section id="plans" className="bg-[#F3F6FB] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1557C0] shadow-xs">
            Flexible Booking
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1F44] sm:text-4xl">
            Hire For One Errand or Regular Care
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Clear quotes shared upfront on WhatsApp based on task duration &amp; distance—zero surprise fees.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT_MODES.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`relative flex h-full flex-col rounded-3xl p-6 transition-all ${
                plan.recommended
                  ? 'border-2 border-[#F97316] bg-white shadow-card-hover'
                  : 'border border-slate-200/90 bg-white shadow-card'
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-6 rounded-full bg-[#F97316] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                  Most Popular
                </span>
              )}

              <p className="text-xs font-bold uppercase tracking-wider text-[#1557C0]">
                {plan.subtitle}
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-[#0B1F44]">
                {plan.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {plan.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm font-medium text-slate-700">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#16A34A]/12 text-[#16A34A]">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.title)}
                  className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                    plan.recommended
                      ? 'bg-[#16A34A] text-white shadow-wa hover:bg-[#15803D]'
                      : 'bg-[#0B1F44] text-white hover:bg-[#1557C0]'
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
