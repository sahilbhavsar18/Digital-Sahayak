import type { Language, ServiceCategory, ServiceItem } from '../types';

const DISALLOWED_PLACEHOLDER_DIGITS = new Set([
  '919800000000',
  '9800000000',
  '0000000000',
  '910000000000',
]);

const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  gu: 'ગુજરાતી (Gujarati)',
  hi: 'हिन्दी (Hindi)',
};

/**
 * Normalize a search query by trimming whitespace and lowercasing.
 */
export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

/**
 * Strip non-digit characters from a phone number string.
 */
export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Returns true only when a real, non-placeholder WhatsApp phone number is configured.
 */
export function isWhatsAppConfigured(phone: string | null | undefined): boolean {
  if (!phone) return false;
  const digits = sanitizePhoneDigits(phone);
  if (digits.length < 10 || digits.length > 15) {
    return false;
  }
  if (DISALLOWED_PLACEHOLDER_DIGITS.has(digits)) {
    return false;
  }
  return true;
}

/**
 * Filter services by category and cross-language search query.
 * Searches English, Gujarati, and Hindi titles, short descriptions, explanations, and keywords.
 * Ranks title matches ahead of description/keyword matches.
 */
export function filterServices(
  services: ServiceItem[],
  query: string,
  category: ServiceCategory
): ServiceItem[] {
  const normalized = normalizeQuery(query);

  const filtered = services.filter((service) => {
    if (category !== 'all' && service.category !== category) {
      return false;
    }

    if (!normalized) {
      return true;
    }

    const haystack = [
      service.title.en,
      service.title.gu,
      service.title.hi,
      service.shortDescription.en,
      service.shortDescription.gu,
      service.shortDescription.hi,
      service.whatIsThisService.en,
      service.whatIsThisService.gu,
      service.whatIsThisService.hi,
      ...service.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });

  if (!normalized) {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const aTitleMatch = [a.title.en, a.title.gu, a.title.hi]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
    const bTitleMatch = [b.title.en, b.title.gu, b.title.hi]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
    if (aTitleMatch === bTitleMatch) return 0;
    return aTitleMatch ? -1 : 1;
  });
}

/**
 * Find a service by its URL slug/id.
 */
export function findServiceById(
  services: ServiceItem[],
  serviceId: string | null
): ServiceItem | null {
  if (!serviceId) return null;
  return services.find((service) => service.id === serviceId) ?? null;
}

/**
 * Build a WhatsApp click-to-chat URL if the phone number is valid and configured.
 * Returns null if unconfigured so callers never render a broken link.
 */
export function buildWhatsAppUrl(
  phone: string | null | undefined,
  message: string
): string | null {
  if (!isWhatsAppConfigured(phone)) {
    return null;
  }
  const cleanedDigits = sanitizePhoneDigits(phone!);
  const internationalDigits =
    cleanedDigits.length === 10 ? `91${cleanedDigits}` : cleanedDigits;
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${internationalDigits}?text=${encodedMessage}`;
}

/**
 * Generate a polite localized WhatsApp enquiry message that automatically includes
 * the selected service name, selected language, and a request for application assistance.
 */
export function getWhatsAppEnquiryMessage(lang: Language, service?: ServiceItem): string {
  const langLabel = LANGUAGE_LABELS[lang];

  if (!service) {
    if (lang === 'gu') {
      return `નમસ્તે Digital Sahayak (ભાષા: ${langLabel}). મને ઓનલાઈન અરજી અને જરૂરી દસ્તાવેજો માટે સહાય જોઈએ છે.`;
    }
    if (lang === 'hi') {
      return `नमस्ते Digital Sahayak (भाषा: ${langLabel})। मुझे ऑनलाइन आवेदन और ज़रूरी दस्तावेज़ों के लिए सहायता चाहिए।`;
    }
    return `Hello Digital Sahayak (Language: ${langLabel}). I need online application assistance and guidance on required documents.`;
  }

  if (lang === 'gu') {
    return `નમસ્તે Digital Sahayak (ભાષા: ${langLabel}). મને ${service.title.gu} (${service.title.en}) માટે અરજી સહાય અને નવીનતમ દસ્તાવેજોની માહિતી જોઈએ છે.`;
  }
  if (lang === 'hi') {
    return `नमस्ते Digital Sahayak (भाषा: ${langLabel})। मुझे ${service.title.hi} (${service.title.en}) के लिए आवेदन सहायता और नवीनतम दस्तावेज़ों की जानकारी चाहिए।`;
  }
  const article = /^[aeiou]/i.test(service.title.en) ? 'an' : 'a';
  return `Hello Digital Sahayak (Language: ${langLabel}). I need application assistance with ${article} ${service.title.en} application.`;
}
