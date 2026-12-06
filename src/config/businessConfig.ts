import type { LocalizedText } from '../types';

export interface OfficialPortalLink {
  id: string;
  name: LocalizedText;
  url: string;
}

export interface BusinessConfig {
  brandName: string;
  /**
   * Leave empty until the real business WhatsApp number is ready.
   * Can also be set via VITE_WHATSAPP_NUMBER environment variable.
   * Format when configured: country code + 10-digit number (e.g. "9198XXXXXXXX").
   */
  whatsappNumber: string;
  /**
   * Optional formatted display string for the configured WhatsApp number.
   * Leave empty while whatsappNumber is empty.
   */
  whatsappDisplay: string;
  /**
   * Leave null until official working hours are finalized.
   * Working hours are displayed only when configured.
   */
  workingHours: LocalizedText | null;
  serviceCoverage: LocalizedText;
}

const envWhatsApp =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.VITE_WHATSAPP_NUMBER === 'string'
    ? import.meta.env.VITE_WHATSAPP_NUMBER.trim()
    : '';

function formatWhatsAppDisplay(raw: string): string {
  if (!raw) return '';
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return raw;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'Digital Sahayak',
  whatsappNumber: envWhatsApp,
  whatsappDisplay: formatWhatsAppDisplay(envWhatsApp),
  workingHours: null,
  serviceCoverage: {
    en: 'Serving applicants across Gujarat.',
    gu: 'સમગ્ર ગુજરાતના અરજદારો માટે સેવા.',
    hi: 'पूरे गुजरात के आवेदकों के लिए सेवा।',
  },
};

export const OFFICIAL_GOVERNMENT_PORTALS: OfficialPortalLink[] = [
  {
    id: 'digital-gujarat',
    name: {
      en: 'Digital Gujarat Portal',
      gu: 'ડિજિટલ ગુજરાત પોર્ટલ (Digital Gujarat)',
      hi: 'डिजिटल गुजरात पोर्टल (Digital Gujarat)',
    },
    url: 'https://www.digitalgujarat.gov.in/',
  },
  {
    id: 'dcs-dof-gujarat',
    name: {
      en: 'Gujarat Food & Civil Supplies (Ration Card)',
      gu: 'ગુજરાત અન્ન અને નાગરિક પુરવઠા (રેશન કાર્ડ)',
      hi: 'गुजरात खाद्य एवं नागरिक आपूर्ति (राशन कार्ड)',
    },
    url: 'https://dcs-dof.gujarat.gov.in/',
  },
  {
    id: 'ojas-gujarat',
    name: {
      en: 'OJAS Gujarat Recruitment Portal',
      gu: 'OJAS ગુજરાત ભરતી પોર્ટલ',
      hi: 'OJAS गुजरात भर्ती पोर्टल',
    },
    url: 'https://ojas.gujarat.gov.in/',
  },
  {
    id: 'gsssb-gujarat',
    name: {
      en: 'GSSSB Gujarat Portal',
      gu: 'GSSSB ગુજરાત પોર્ટલ',
      hi: 'GSSSB गुजरात पोर्टल',
    },
    url: 'https://gsssb.gujarat.gov.in/',
  },
  {
    id: 'gpsc-gujarat',
    name: {
      en: 'GPSC Gujarat Portal',
      gu: 'GPSC ગુજરાત પોર્ટલ',
      hi: 'GPSC गुजरात पोर्टल',
    },
    url: 'https://gpsc.gujarat.gov.in/',
  },
  {
    id: 'nsp',
    name: {
      en: 'National Scholarship Portal (NSP)',
      gu: 'નેશનલ સ્કોલરશીપ પોર્ટલ (NSP)',
      hi: 'नेशनल स्कॉलरशिप पोर्टल (NSP)',
    },
    url: 'https://scholarships.gov.in/',
  },
];
