import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Phone, ShieldCheck, X } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type BookingPayload } from '../config/business';
import { ENGAGEMENT_MODES, SERVICES } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface BookingModalState {
  isOpen: boolean;
  serviceTitle: string;
  category?: string;
  plan?: string;
  initialDetails?: string;
}

interface BookingModalProps {
  state: BookingModalState;
  onClose: () => void;
}

const TIME_SLOTS = [
  'As Soon As Possible',
  'Morning (8 AM – 12 PM)',
  'Afternoon (12 PM – 4 PM)',
  'Evening (4 PM – 7 PM)',
  'Night (7 PM – 10 PM)',
];

const URGENCY_OPTIONS: NonNullable<BookingPayload['urgency']>[] = [
  'Standard',
  'Same-Day Urgent',
  'Scheduled',
];

export const BookingModal: React.FC<BookingModalProps> = ({ state, onClose }) => {
  const [serviceTitle, setServiceTitle] = useState(state.serviceTitle);
  const [plan, setPlan] = useState(state.plan ?? 'Single Quick Task');
  const [urgency, setUrgency] = useState<NonNullable<BookingPayload['urgency']>>('Standard');
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [location, setLocation] = useState('');
  const [taskDetails, setTaskDetails] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (state.isOpen) {
      setServiceTitle(state.serviceTitle || 'OPD Consultation Assistance');
      setPlan(state.plan ?? 'Single Quick Task');
      setTaskDetails(state.initialDetails ?? '');
      setSubmittedUrl(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [state]);

  useEffect(() => {
    if (!state.isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.isOpen, onClose]);

  const matchedService = useMemo(
    () => SERVICES.find((s) => s.title === serviceTitle),
    [serviceTitle]
  );

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        serviceTitle,
        category: matchedService?.categoryLabel ?? state.category,
        plan,
        urgency,
        preferredDate: preferredDate || undefined,
        timeSlot,
        location,
        taskDetails,
        customerName,
        customerPhone,
      }),
    [
      serviceTitle,
      matchedService,
      state.category,
      plan,
      urgency,
      preferredDate,
      timeSlot,
      location,
      taskDetails,
      customerName,
      customerPhone,
    ]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmittedUrl(whatsappUrl);
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <AnimatePresence>
      {state.isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#071530]/65 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-[#0B1F44] to-[#1557C0] px-5 py-4 text-white sm:px-6 sm:py-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-orange-300">
                  Instant WhatsApp Booking
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1 font-display text-xl font-extrabold sm:text-2xl"
                >
                  Book Your OwnDuty Assistant
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                aria-label="Close booking modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              {submittedUrl ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B1F44]">
                    Redirecting to WhatsApp!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Your task details for <strong>{serviceTitle}</strong> are pre-filled. Just tap Send in WhatsApp ({BUSINESS.phoneDisplay}) and our team will confirm immediately.
                  </p>

                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-bold text-white shadow-wa hover:bg-[#15803D]"
                    >
                      <WhatsAppIcon className="h-4.5 w-4.5" />
                      Open WhatsApp Again
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href={BUSINESS.phoneTel}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-[#0B1F44] hover:bg-slate-50"
                    >
                      <Phone className="h-4 w-4 text-[#1557C0]" />
                      Call {BUSINESS.phoneDisplay}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="mt-5 cursor-pointer text-xs font-semibold text-slate-500 underline hover:text-[#0B1F44]"
                  >
                    Edit booking details
                  </button>
                </div>
              ) : (
                <form id="ownduty-booking-form" onSubmit={handleSubmit} className="space-y-4">
                  {/* Service & Plan */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-service" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Service Needed
                      </label>
                      <select
                        id="bk-service"
                        value={serviceTitle}
                        onChange={(e) => setServiceTitle(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-[#0B1F44] focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Custom Home or Work Task">Custom Home or Work Task</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bk-plan" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Booking Mode
                      </label>
                      <select
                        id="bk-plan"
                        value={plan}
                        onChange={(e) => setPlan(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-[#0B1F44] focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                      >
                        {ENGAGEMENT_MODES.map((m) => (
                          <option key={m.id} value={m.title}>
                            {m.title} ({m.subtitle})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Priority Pills */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Priority
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {URGENCY_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setUrgency(opt)}
                          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                            urgency === opt
                              ? opt === 'Same-Day Urgent'
                                ? 'bg-[#F97316] text-white'
                                : 'bg-[#0B1F44] text-white'
                              : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & Time Slot */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-date" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Preferred Date
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        min={todayIso}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0B1F44] focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-slot" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Time Slot
                      </label>
                      <select
                        id="bk-slot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0B1F44] focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label htmlFor="bk-location" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Area / Pickup Address
                    </label>
                    <input
                      id="bk-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Landmark, locality, hospital, station, or office address"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                    />
                  </div>

                  {/* Details */}
                  <div>
                    <label htmlFor="bk-details" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Task Details
                    </label>
                    <textarea
                      id="bk-details"
                      rows={3}
                      value={taskDetails}
                      onChange={(e) => setTaskDetails(e.target.value)}
                      placeholder={
                        matchedService?.defaultPrompt ??
                        'Briefly describe what you need help with (items, doctor/bank name, flight/train no., etc.)'
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                    />
                  </div>

                  {/* Contact Info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Your Name
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Rajesh Sharma"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="For quick callback"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0B1F44] placeholder:text-slate-400 focus:border-[#1557C0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1557C0]/10"
                      />
                    </div>
                  </div>

                  {/* Subtle reassurance + expandable message preview */}
                  <div className="rounded-2xl bg-blue-50/70 px-3.5 py-3 text-xs leading-relaxed text-slate-700">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1557C0]" />
                      <span>
                        Clicking below opens <strong>WhatsApp ({BUSINESS.phoneDisplay})</strong> with these exact details ready to send. No advance payment required on the website.
                      </span>
                    </div>
                    <details className="mt-2 ml-6">
                      <summary className="cursor-pointer font-semibold text-[#1557C0] hover:underline">
                        Preview WhatsApp message
                      </summary>
                      <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-blue-100 bg-white p-2.5 font-sans text-[11.5px] leading-relaxed text-slate-700">
                        {decodeURIComponent(whatsappUrl.split('text=')[1] ?? '')}
                      </pre>
                    </details>
                  </div>
                </form>
              )}
            </div>

            {/* Sticky Footer Submit */}
            {!submittedUrl && (
              <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-4 sm:px-6">
                <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={BUSINESS.phoneTel}
                    className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200/60"
                  >
                    <Phone className="h-4 w-4 text-[#1557C0]" />
                    Prefer to call? {BUSINESS.phoneDisplay}
                  </a>
                  <button
                    type="submit"
                    form="ownduty-booking-form"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#16A34A] px-7 py-3.5 text-sm font-bold text-white shadow-wa hover:bg-[#15803D] transition-all active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Send Booking on WhatsApp</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
