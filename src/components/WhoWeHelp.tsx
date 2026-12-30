import React, { useState } from 'react';
import { ChevronDown, MapPin, Users } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { FAQS, WHO_WE_HELP } from '../data/services';

export const WhoWeHelp: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="bg-[#FFFDF9] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Who We Help */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#15803D]">
            <Users className="h-3.5 w-3.5" />
            Who Relies On OwnDuty
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1F44] sm:text-4xl">
            Extra Hands Whenever Life Gets Busy
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {WHO_WE_HELP.map((item) => (
            <div
              key={item.role}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
            >
              <div>
                <p className="font-display text-lg font-bold text-[#0B1F44]">
                  {item.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {item.quote}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <p className="text-xs font-bold text-[#1557C0]">{item.scenario}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Local Service Coverage (Madhyamgram & Greater Kolkata) */}
        <div
          id="areas"
          className="mt-16 rounded-3xl border border-blue-100 bg-gradient-to-br from-[#F4F8FF] via-white to-orange-50/50 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1557C0] shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-[#F97316]" />
                Service Areas
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0B1F44] sm:text-3xl">
                Serving Madhyamgram &amp; Across Kolkata
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Fast local dispatch from our Madhyamgram hub for hospital OPDs, senior care, bank errands, home emergencies, and Kolkata Airport (CCU) or train station transfers.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-lg lg:justify-end">
              {BUSINESS.servedAreas.map((area) => (
                <span
                  key={area}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    area === BUSINESS.primaryArea
                      ? 'bg-[#0B1F44] text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div id="faq" className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1557C0]">
              Common Questions
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1F44]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Everything you need to know about booking, safety, receipts, OPD visits, and airport or station pickups.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-btn-${idx}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-[15px] font-bold text-[#0B1F44] sm:text-base"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1557C0] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx}`}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
