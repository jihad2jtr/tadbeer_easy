import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';

const ARABIC_RANGE = /[\u0600-\u06FF]/;

interface BrandMarkProps {
  size?: number;
  className?: string;
  /** Render the mark for a dark background (e.g. header / footer). */
  inverted?: boolean;
}

/**
 * Brand mark: a modern sheltering home silhouette enclosing a caring heart
 * and a subtle sparkle star — expressing trusted, effortless home care.
 */
export function BrandMark({ size = 48, className = '', inverted = false }: BrandMarkProps) {
  const idPrefix = inverted ? 'bm-inv' : 'bm-std';
  const strokeMain = inverted ? '#FFFFFF' : '#FFFFFF';
  const accent = inverted ? '#7FD3F0' : '#1CAADD';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={`${idPrefix}-bg`} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={inverted ? '#1B3660' : '#12284A'} />
          <stop offset="100%" stopColor="#0B1A30" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cyan`} x1="18" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7FD3F0" />
          <stop offset="100%" stopColor="#1CAADD" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-glow`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#1CAADD" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#1CAADD" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Emblem container */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${idPrefix}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${idPrefix}-glow)`} />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        stroke={`url(#${idPrefix}-cyan)`}
        strokeOpacity={inverted ? '0.68' : '0.55'}
        strokeWidth="1.5"
      />

      {/* Sheltering roof & home walls */}
      <path
        d="M14 31.5L30.2 17.8C31.25 16.9 32.75 16.9 33.8 17.8L50 31.5"
        stroke={strokeMain}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 29.5V43.2C20 46.2 22.4 48.5 25.4 48.5H38.6C41.6 48.5 44 46.2 44 43.2V29.5"
        stroke={strokeMain}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.92"
      />

      {/* Caring heart inside the home */}
      <path
        d="M32 42.3C32 42.3 25.5 38.4 25.5 33.7C25.5 31.5 27.1 29.9 29.1 29.9C30.4 29.9 31.4 30.6 32 31.6C32.6 30.6 33.6 29.9 34.9 29.9C36.9 29.9 38.5 31.5 38.5 33.7C38.5 38.4 32 42.3 32 42.3Z"
        fill={`url(#${idPrefix}-cyan)`}
      />

      {/* Four-point sparkle star symbolizing spotless, easy service */}
      <path
        d="M47 13.5L48.1 16.4L51 17.5L48.1 18.6L47 21.5L45.9 18.6L43 17.5L45.9 16.4L47 13.5Z"
        fill={accent}
      />
    </svg>
  );
}

interface BrandLogoProps {
  /** Mark size in pixels. Defaults to 48. */
  markSize?: number;
  /** Show the licensed-office tagline under the wordmark. */
  showTagline?: boolean;
  /** Use on dark surfaces such as the header and footer. */
  inverted?: boolean;
  className?: string;
}

/**
 * Full brand lockup: larger emblem + localized name + secondary subtitle.
 */
export function BrandLogo({
  markSize = 48,
  showTagline = false,
  inverted = false,
  className = '',
}: BrandLogoProps) {
  const { t, lang } = useLanguage();
  const subIsArabic = ARABIC_RANGE.test(t.brand.sub);

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <BrandMark size={markSize} inverted={inverted} className="shrink-0 drop-shadow-[0_6px_14px_rgba(28,170,221,0.22)]" />
      <span className="flex min-w-0 flex-col items-start">
        <span
          className={`text-[18px] font-bold leading-none tracking-tight sm:text-[21px] ${
            inverted ? 'text-white' : 'text-[#0B1A30]'
          }`}
        >
          {t.brand.name}
        </span>
        <span
          className={`mt-1.5 text-[10.5px] font-medium leading-none ${
            subIsArabic
              ? inverted
                ? 'text-[#7FD3F0]'
                : 'text-[#3467A7]'
              : inverted
                ? 'uppercase tracking-[0.22em] text-[#7FD3F0]'
                : 'uppercase tracking-[0.22em] text-[#3467A7]'
          }`}
        >
          {t.brand.sub}
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[11.5px] leading-snug ${
              inverted ? 'text-[#EAF1FA]/72' : 'text-[#64748B]'
            }`}
          >
            {SITE_CONFIG.brand.tagline[lang]}
          </span>
        )}
      </span>
    </span>
  );
}
