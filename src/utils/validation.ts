export const DAY_ORDER: Record<string, number> = {
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
  Sunday: 7,
};

/**
 * Normalizes and validates a Sri Lankan mobile number (e.g. 0770154169, +94770154169, 077 015 4169).
 */
export function isValidSriLankanPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '');
  if (/^07\d{8}$/.test(digits)) return true;
  if (/^\+947\d{8}$/.test(digits)) return true;
  if (/^947\d{8}$/.test(digits)) return true;
  if (/^0\d{9}$/.test(digits)) return true;
  return false;
}

export function formatWhatsAppUrl(rawNumber: string, message?: string): string {
  let digits = rawNumber.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    digits = `94${digits.slice(1)}`;
  } else if (!digits.startsWith('94') && digits.length === 9) {
    digits = `94${digits}`;
  }
  const base = `https://wa.me/${digits || '94770154169'}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

/**
 * Blocks javascript:, data:, vbscript: and other unsafe URL schemes.
 * Allows relative paths starting with "/" and http(s) URLs.
 */
export function sanitizeSafeUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Extracts a safe YouTube video ID from standard watch, youtu.be, shorts, or embed URLs.
 */
export function extractYoutubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') && parts[1]) {
        return /^[a-zA-Z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeText(raw: string, maxLength: number): string {
  return raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, maxLength);
}

export interface RegistrationFormInput {
  fullName: string;
  mobile: string;
  email: string;
  school: string;
  grade: string;
  classType: 'physical' | 'online';
  preferredClassName: string;
  additionalInfo?: string;
}

export interface ValidationErrors {
  [field: string]: string;
}

export function validateRegistrationForm(input: RegistrationFormInput): ValidationErrors {
  const errors: ValidationErrors = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the student’s full name (at least 2 characters).';
  } else if (input.fullName.trim().length > 120) {
    errors.fullName = 'Full name must be under 120 characters.';
  }
  if (!isValidSriLankanPhone(input.mobile)) {
    errors.mobile = 'Please enter a valid Sri Lankan mobile number (e.g. 077 015 4169).';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.school.trim().length < 2) {
    errors.school = 'Please enter the student’s school name.';
  }
  if (!input.grade.trim()) {
    errors.grade = 'Please select a grade.';
  }
  if (input.classType !== 'physical' && input.classType !== 'online') {
    errors.classType = 'Please choose Physical or Online classes.';
  }
  if (input.preferredClassName.trim().length < 2) {
    errors.preferredClassName = 'Please specify a preferred class or institute.';
  }
  if ((input.additionalInfo || '').trim().length > 600) {
    errors.additionalInfo = 'Additional notes must be under 600 characters.';
  }
  return errors;
}

export function validateContactForm(input: {
  name: string;
  mobile: string;
  email?: string;
  message: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidSriLankanPhone(input.mobile)) {
    errors.mobile = 'Please enter a valid Sri Lankan phone or WhatsApp number.';
  }
  if (input.email && input.email.trim().length > 0 && !isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 5) {
    errors.message = 'Please enter a short message (at least 5 characters).';
  }
  return errors;
}

function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = (match[3] || '').toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function sortTimetableByDay<T extends { day: string; startTime: string; sortOrder?: number }>(
  items: T[]
): T[] {
  return [...items].sort((a, b) => {
    const dayDiff = (DAY_ORDER[a.day] ?? 99) - (DAY_ORDER[b.day] ?? 99);
    if (dayDiff !== 0) return dayDiff;
    const timeDiff = parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime);
    if (timeDiff !== 0) return timeDiff;
    return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
  });
}

export function formatCurrencyLkr(amount: number): string {
  return `LKR ${new Intl.NumberFormat('en-LK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}
