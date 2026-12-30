import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck2, Headphones, HeartHandshake } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/services';

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'ID-Verified Assistants',
    desc: 'Every helper completes government ID checks and in-person briefing before their first task.',
  },
  {
    icon: FileCheck2,
    title: 'Original Receipts & Proof',
    desc: 'Zero hidden markups. Get bill photos, stamped bank slips, and prescription updates on WhatsApp.',
  },
  {
    icon: Headphones,
    title: 'Direct Human Support',
    desc: 'No confusing bots or endless menus. Talk directly to our coordinator between 8 AM and 10 PM.',
  },
  {
    icon: HeartHandshake,
    title: 'Respectful Senior Etiquette',
    desc: 'Patient, polite assistance specially trained for elderly parents and hospital environments.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 sm:py-22 bg-[#FFFDF9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-orange-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1F44] sm:text-4xl">
            Book in Under 60 Seconds on WhatsApp
          </h2>
          <p className="mt-3 text-base text-slate-600">
            No app installs, no passwords, no complicated checkout. Just tell us what you need done.
          </p>
        </div>

        {/* 4 Steps with connecting desktop dashed rail */}
        <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-0.5 border-t-2 border-dashed border-[#1557C0]/25 lg:block"
            aria-hidden="true"
          />
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card transition-shadow duration-300 hover:border-[#1557C0]/30 hover:shadow-card-hover"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1F44] font-display text-base font-extrabold text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F97316]">
                {item.step}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-[#0B1F44]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* High-Trust Navy Promise Panel */}
        <div className="mt-14 overflow-hidden rounded-[2.25rem] bg-[#0B1F44] p-7 text-white shadow-xl sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <span className="inline-flex rounded-full bg-[#F97316]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
                Safety &amp; Trust Promise
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                Built So Families Feel Safe Handing Over Important Tasks
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/80 sm:text-[15px]">
                Whether it is your parents&rsquo; health file, a bank cheque, or an airport arrival, we treat every duty like our own.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {TRUST_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F97316]/20 text-orange-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-3.5 font-display text-base font-bold text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-blue-100/75">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
