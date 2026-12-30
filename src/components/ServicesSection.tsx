import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, PlusCircle, Search, Sparkles } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesSectionProps {
  onBookService: (service: ServiceItem) => void;
  onOpenCustomBooking: (initialDetails?: string) => void;
}

const TONE_STYLES: Record<ServiceItem['tone'], { bg: string; icon: string; badge: string }> = {
  blue: { bg: 'bg-blue-50', icon: 'text-[#1557C0]', badge: 'text-[#1557C0] bg-blue-50' },
  orange: { bg: 'bg-orange-50', icon: 'text-[#EA580C]', badge: 'text-[#C2410C] bg-orange-50' },
  emerald: { bg: 'bg-emerald-50', icon: 'text-[#15803D]', badge: 'text-[#15803D] bg-emerald-50' },
  indigo: { bg: 'bg-indigo-50', icon: 'text-indigo-700', badge: 'text-indigo-700 bg-indigo-50' },
  amber: { bg: 'bg-amber-50', icon: 'text-amber-700', badge: 'text-amber-800 bg-amber-50' },
  rose: { bg: 'bg-rose-50', icon: 'text-rose-600', badge: 'text-rose-700 bg-rose-50' },
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onBookService,
  onOpenCustomBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="services" className="relative py-16 sm:py-22 bg-[#FFFDF9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1557C0]">
            What We Do
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1F44] sm:text-4xl">
            Every Essential Errand, Handled With Care
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-[1.05rem]">
            Choose a service below to book an assistant instantly on WhatsApp—clear updates, original receipts, zero stress.
          </p>
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
            role="tablist"
            aria-label="Service categories"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative cursor-pointer shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border border-transparent text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#1557C0]/40 hover:text-[#1557C0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0B1F44] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search service (OPD, airport, bank...)"
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:border-[#1557C0] focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
            />
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((service, index) => {
            const Icon = service.icon;
            const tone = TONE_STYLES[service.tone];
            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.24) }}
                className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#1557C0]/30 hover:shadow-card-hover"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone.bg} transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className={`h-6 w-6 ${tone.icon}`} strokeWidth={2.1} />
                  </div>
                  {service.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]">
                      <Sparkles className="h-3 w-3" />
                      Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-[1.12rem] font-bold leading-snug text-[#0B1F44]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.shortDesc}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-600">
                  {service.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1557C0]/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => onBookService(service)}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#F3F6FB] px-4 py-2.5 text-sm font-bold text-[#0B1F44] transition-all group-hover:bg-[#16A34A] group-hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#16A34A] transition-colors group-hover:text-white" />
                    <span>Book Now</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}

          {/* Always-visible Custom Task Card */}
          <motion.article
            layout
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="flex h-full flex-col justify-between rounded-3xl border border-dashed border-[#F97316]/50 bg-gradient-to-br from-orange-50/80 via-white to-blue-50/60 p-5"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F97316]/15 text-[#EA580C]">
                <PlusCircle className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-[1.12rem] font-bold text-[#0B1F44]">
                Need Any Other Task?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                From parcel pickups and tailor drops to vendor supervision or event errands—tell us what you need done.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenCustomBooking(query || undefined)}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white shadow-warm hover:bg-[#EA580C] transition-colors"
            >
              <span>Request Custom Task</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.article>
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-base font-semibold text-[#0B1F44]">
              No exact match for &ldquo;{query}&rdquo; — we can still help!
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Send your custom requirement directly on WhatsApp and our team will confirm quickly.
            </p>
            <button
              type="button"
              onClick={() => onOpenCustomBooking(query)}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#16A34A] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#15803D]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book &ldquo;{query}&rdquo; on WhatsApp
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
