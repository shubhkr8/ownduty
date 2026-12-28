import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppProps {
  onOpenBooking: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onOpenBooking }) => {
  return (
    <>
      {/* Desktop Floating Pill */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <button
          type="button"
          onClick={onOpenBooking}
          className="group flex cursor-pointer items-center gap-2.5 rounded-full bg-[#16A34A] px-5 py-3.5 text-sm font-bold text-white shadow-wa hover:bg-[#15803D] transition-all hover:scale-[1.03] active:scale-[0.98]"
          aria-label="Book an assistant on WhatsApp"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Book on WhatsApp</span>
        </button>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-6px_24px_rgba(11,31,68,0.1)] md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS.phoneTel}
            className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-3 text-sm font-bold text-[#0B1F44]"
          >
            <Phone className="h-4 w-4 text-[#1557C0]" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="flex items-center justify-center gap-2 rounded-full bg-[#16A34A] py-3 text-sm font-bold text-white shadow-wa"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            <span>Book Now</span>
          </button>
        </div>
      </div>
    </>
  );
};
