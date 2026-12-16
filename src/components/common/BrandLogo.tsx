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
  const tile = inverted ? '#F7F5F0' : '#174C3C';
  const doorway = inverted ? '#174C3C' : '#F7F5F0';
  const check = inverted ? '#174C3C' : '#D8BE8C';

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
        stroke={inverted ? 'rgba(23,76,60,0.18)' : 'rgba(197,164,109,0.55)'}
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
            inverted ? 'text-[#F7F5F0]' : 'text-[#252B29]'
          }`}
        >
          {t.brand.name}
        </span>
        <span
          className={`mt-1.5 text-[9px] leading-none ${
            subIsArabic
              ? inverted
                ? 'text-[#D8DBD3]'
                : 'text-[#777D78]'
              : inverted
                ? 'uppercase tracking-[0.2em] text-[#C5A46D]'
                : 'uppercase tracking-[0.2em] text-[#8A918B]'
          }`}
        >
          {t.brand.sub}
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[11px] leading-snug ${
              inverted ? 'text-[#C9CFC8]' : 'text-[#777D78]'
            }`}
          >
            {SITE_CONFIG.brand.tagline[lang]}
          </span>
        )}
      </span>
    </span>
  );
}
