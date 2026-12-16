import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';

const ARABIC_RANGE = /[\u0600-\u06FF]/;

interface BrandMarkProps {
  size?: number;
  className?: string;
  /** Render the mark for a dark background (e.g. footer). */
  inverted?: boolean;
}

/**
 * Brand mark: an open doorway (home) with a champagne check (verified, easy).
 * Drawn inline so it stays crisp at any size and needs no extra request.
 */
export function BrandMark({ size = 36, className = '', inverted = false }: BrandMarkProps) {
  const tile = inverted ? '#12284A' : '#0B1A30';
  const doorway = inverted ? '#FFFFFF' : '#F6F9FC';
  const check = inverted ? '#1CAADD' : '#7FD3F0';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="9.5" fill={tile} />
      <rect
        x="0.75"
        y="0.75"
        width="46.5"
        height="46.5"
        rx="9.5"
        stroke={inverted ? 'rgba(28,170,221,0.5)' : 'rgba(28,170,221,0.45)'}
        strokeWidth="1"
      />
      <path
        d="M16.5 34V23.5C16.5 19.4 19.9 16 24 16C28.1 16 31.5 19.4 31.5 23.5V34"
        stroke={doorway}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M19.8 28.2L22.6 31.2L28.3 24.9"
        stroke={check}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BrandLogoProps {
  /** Mark size in pixels. Defaults to 36. */
  markSize?: number;
  /** Show the licensed-office tagline under the wordmark. */
  showTagline?: boolean;
  /** Use on dark surfaces such as the footer. */
  inverted?: boolean;
  className?: string;
}

/**
 * Full brand lockup: mark + localized name + secondary name.
 * Order follows document direction, so the mark sits at the start in both RTL and LTR.
 */
export function BrandLogo({
  markSize = 36,
  showTagline = false,
  inverted = false,
  className = '',
}: BrandLogoProps) {
  const { t, lang } = useLanguage();
  const subIsArabic = ARABIC_RANGE.test(t.brand.sub);

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark size={markSize} inverted={inverted} className="shrink-0" />
      <span className="flex min-w-0 flex-col items-start">
        <span
          className={`text-[15px] font-semibold leading-none tracking-tight sm:text-[17px] ${
            inverted ? 'text-white' : 'text-[#0B1A30]'
          }`}
        >
          {t.brand.name}
        </span>
        <span
          className={`mt-1.5 text-[9px] leading-none ${
            subIsArabic
              ? inverted
                ? 'text-[#EAF1FA]/75'
                : 'text-[#64748B]'
              : inverted
                ? 'uppercase tracking-[0.2em] text-[#7FD3F0]'
                : 'uppercase tracking-[0.2em] text-[#3467A7]'
          }`}
        >
          {t.brand.sub}
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[11px] leading-snug ${
              inverted ? 'text-[#EAF1FA]/68' : 'text-[#64748B]'
            }`}
          >
            {SITE_CONFIG.brand.tagline[lang]}
          </span>
        )}
      </span>
    </span>
  );
}
