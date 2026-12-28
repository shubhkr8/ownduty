import React from 'react';
import { Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onOpenBooking: (presetTitle?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-[#071530] text-white pb-24 md:pb-0">
      {/* Final Conversion Banner — clean, no duplicate phone numbers */}
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#1557C0] via-[#0F4299] to-[#0B1F44] px-6 py-10 shadow-2xl sm:px-10 sm:py-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-orange-200">
                <Clock className="h-3.5 w-3.5" />
                {BUSINESS.hoursDisplay} · {BUSINESS.daysDisplay}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Have a Task Waiting Today?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-100/85 sm:text-base">
                Send your requirement on WhatsApp or call us directly—we assign a verified OwnDuty assistant and keep you updated until completion.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#16A34A] px-7 py-4 text-base font-bold text-white shadow-wa hover:bg-[#15803D] transition-all active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Book on WhatsApp</span>
              </button>
              <a
                href={BUSINESS.phoneTel}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F97316] px-7 py-4 text-base font-bold text-white shadow-warm hover:bg-[#EA580C] transition-all active:scale-[0.98]"
              >
                <Phone className="h-5 w-5" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-blue-100/70">
              {BUSINESS.tagline} Reliable daily personal assistants for families, seniors, and busy offices.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>ID-Verified &amp; Background Checked</span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Popular Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/75">
              {[
                'OPD Consultation Assistance',
                'Hospital Visit Companion',
                'Grocery & Market Shopping',
                'Bank & Documentation Help',
                'Home Emergency Help',
                'Airport Pick & Drop Help',
              ].map((svc) => (
                <li key={svc}>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(svc)}
                    className="cursor-pointer text-left hover:text-orange-300 transition-colors"
                  >
                    {svc}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/75">
              <li>
                <a href="#services" className="hover:text-orange-300 transition-colors">
                  All Services
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-orange-300 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#plans" className="hover:text-orange-300 transition-colors">
                  Flexible Booking Modes
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-orange-300 transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking('Custom Home or Work Task')}
                  className="cursor-pointer hover:text-orange-300 transition-colors"
                >
                  Request Custom Task
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Reach Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-blue-100/80">
              <li>
                <a href={BUSINESS.phoneTel} className="flex items-center gap-2.5 hover:text-orange-300">
                  <Phone className="h-4 w-4 text-[#F97316]" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="flex cursor-pointer items-center gap-2.5 hover:text-emerald-300"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#22C55E]" />
                  <span>WhatsApp Booking Desk</span>
                </button>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#F97316]" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-orange-300">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#F97316]" />
                <span>{BUSINESS.serviceAreaLabel}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#F97316]" />
                <span>{BUSINESS.domain}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#F97316]" />
                <span>
                  {BUSINESS.hoursDisplay} · {BUSINESS.daysDisplay}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-blue-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.brandName} — {BUSINESS.tagline}
          </p>
          <p>{BUSINESS.subTagline}</p>
        </div>
      </div>
    </footer>
  );
};
