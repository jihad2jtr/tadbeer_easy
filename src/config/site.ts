export type Language = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface SiteConfig {
  /** Canonical production origin, no trailing slash. Used for canonical + og:url. */
  siteUrl: string;
  brand: {
    nameAr: string;
    nameEn: string;
    tagline: LocalizedText;
    licenseStatus: LocalizedText;
  };
  contact: {
    /** Temporary placeholder phone number — update ONLY here when ready */
    phoneDisplay: string;
    /** Used for tel: links */
    phoneHref: string;
    /** Digits only for wa.me Click-to-Chat links */
    whatsappDigits: string;
    /** Optional email — leave empty until confirmed */
    email: string;
    address: LocalizedText;
    workingHours: LocalizedText;
    /** Optional map embed URL — set only when exact office coordinates are confirmed */
    mapEmbedUrl: string;
  };
  social: {
    instagram: string;
    facebook: string;
    tiktok: string;
    linkedin: string;
  };
  features: {
    /** Keep hidden until real verified customer testimonials are provided */
    showTestimonialsSection: boolean;
    /**
     * 'live'    → publish only verified profiles (default). The directory shows an
     *             honest empty state until real profiles are added via /admin.
     * 'preview' → show sample profiles for design review, with clear preview labels.
     */
    workerProfilesMode: 'live' | 'preview';
  };
}

/**
 * Central phone configuration (temporary number).
 * To change the phone & WhatsApp number across the entire site, edit ONLY this constant.
 */
const CENTRAL_PHONE_RAW = '+9710547343728';

function toWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  const normalized = digits.startsWith('00') ? digits.slice(2) : digits.replace(/^0+/, '');
  return normalized.startsWith('9710') ? `971${normalized.slice(4)}` : normalized;
}

export const SITE_CONFIG: SiteConfig = {
  siteUrl: 'https://tadbeereasy.ae',
  brand: {
    nameAr: 'تدبير إيزي',
    nameEn: 'Tadbeer Easy',
    tagline: {
      ar: 'مكتب مرخص لاستقدام وتوفير العمالة المنزلية',
      en: 'Licensed Domestic Workers Recruitment Office',
    },
    licenseStatus: {
      ar: 'مكتب مرخص',
      en: 'Licensed Office',
    },
  },
  contact: {
    phoneDisplay: CENTRAL_PHONE_RAW,
    phoneHref: `tel:${CENTRAL_PHONE_RAW}`,
    whatsappDigits: toWhatsappDigits(CENTRAL_PHONE_RAW),
    email: '',
    address: {
      ar: 'دبي – القرهود – الإمارات العربية المتحدة',
      en: 'Al Garhoud, Dubai, United Arab Emirates',
    },
    workingHours: {
      ar: 'يرجى التواصل عبر الهاتف أو واتساب لمعرفة أوقات العمل المحدثة',
      en: 'Please contact us by phone or WhatsApp for updated working hours',
    },
    mapEmbedUrl: '',
  },
  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
    linkedin: '',
  },
  features: {
    showTestimonialsSection: false,
    workerProfilesMode: 'live',
  },
};
