/**
 * Single source of truth for OwnDuty contact & WhatsApp booking settings.
 * Update WHATSAPP_NUMBER (country code + 10 digits, no spaces/plus) whenever needed.
 */
export const BUSINESS = {
  brandName: 'OwnDuty',
  tagline: 'Your Daily Tasks, Our Responsibility.',
  subTagline: 'Always By Your Side',
  domain: 'www.ownduty.com',
  email: 'hello@ownduty.com',
  phoneDisplay: '90936 46687',
  phoneDigits: '9093646687',
  phoneTel: 'tel:+919093646687',
  whatsappNumber: '919093646687',
  hoursDisplay: '8 AM – 10 PM',
  daysDisplay: 'Open Every Day',
  primaryArea: 'Madhyamgram',
  city: 'Kolkata',
  state: 'West Bengal',
  serviceAreaLabel: 'Madhyamgram, Kolkata & Nearby Areas',
  servedAreas: [
    'Madhyamgram',
    'Barasat',
    'Hridaypur',
    'New Barrackpore',
    'Birati',
    'Kolkata Airport (CCU)',
    'Dum Dum',
    'Sodepur',
    'Jessore Road',
    'Salt Lake',
    'New Town / Rajarhat',
    'Sealdah & Howrah Transfers',
  ],
} as const;

export interface BookingPayload {
  serviceTitle: string;
  category?: string;
  taskDetails?: string;
  location?: string;
  preferredDate?: string;
  timeSlot?: string;
  urgency?: 'Standard' | 'Same-Day Urgent' | 'Scheduled';
  customerName?: string;
  customerPhone?: string;
  plan?: string;
}

export function buildWhatsAppUrl(payload: BookingPayload): string {
  const lines: string[] = [
    `Hi ${BUSINESS.brandName}, I would like to book an assistant:`,
    '',
    `*Service:* ${payload.serviceTitle}`,
  ];

  if (payload.plan) {
    lines.push(`*Booking Mode:* ${payload.plan}`);
  }
  if (payload.category) {
    lines.push(`*Category:* ${payload.category}`);
  }
  if (payload.urgency) {
    lines.push(`*Priority:* ${payload.urgency}`);
  }
  if (payload.preferredDate || payload.timeSlot) {
    const when = [payload.preferredDate, payload.timeSlot].filter(Boolean).join(' • ');
    lines.push(`*Preferred Time:* ${when}`);
  }
  if (payload.location?.trim()) {
    lines.push(`*Area / Address:* ${payload.location.trim()}`);
  }
  if (payload.taskDetails?.trim()) {
    lines.push(`*Task Details:* ${payload.taskDetails.trim()}`);
  }
  if (payload.customerName?.trim()) {
    lines.push(`*Name:* ${payload.customerName.trim()}`);
  }
  if (payload.customerPhone?.trim()) {
    lines.push(`*Contact No.:* ${payload.customerPhone.trim()}`);
  }

  lines.push('', 'Please share availability and charges. Thank you!');

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export function buildQuickWhatsAppUrl(message?: string): string {
  const defaultMsg = `Hi ${BUSINESS.brandName}! I need help booking a personal assistant for a daily task. Could you share availability?`;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message ?? defaultMsg)}`;
}
