import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface EmirateNode {
  id: string;
  x: number;
  y: number;
  labelAr: string;
  labelEn: string;
  labelX: number;
  labelY: number;
  align?: 'start' | 'middle' | 'end';
  isHub?: boolean;
}

const HUB = { x: 455, y: 218 };

const EMIRATES: EmirateNode[] = [
  {
    id: 'dubai',
    x: HUB.x,
    y: HUB.y,
    labelAr: 'دبي · القرهود',
    labelEn: 'Dubai · Al Garhoud',
    labelX: 432,
    labelY: 204,
    align: 'end',
    isHub: true,
  },
  {
    id: 'abudhabi',
    x: 280,
    y: 318,
    labelAr: 'أبوظبي',
    labelEn: 'Abu Dhabi',
    labelX: 280,
    labelY: 348,
    align: 'middle',
  },
  {
    id: 'sharjah',
    x: 492,
    y: 192,
    labelAr: 'الشارقة',
    labelEn: 'Sharjah',
    labelX: 468,
    labelY: 174,
    align: 'end',
  },
  {
    id: 'ajman',
    x: 512,
    y: 170,
    labelAr: 'عجمان',
    labelEn: 'Ajman',
    labelX: 484,
    labelY: 150,
    align: 'end',
  },
  {
    id: 'uaq',
    x: 536,
    y: 144,
    labelAr: 'أم القيوين',
    labelEn: 'Umm Al Quwain',
    labelX: 506,
    labelY: 125,
    align: 'end',
  },
  {
    id: 'rak',
    x: 582,
    y: 108,
    labelAr: 'رأس الخيمة',
    labelEn: 'Ras Al Khaimah',
    labelX: 598,
    labelY: 96,
    align: 'start',
  },
  {
    id: 'fujairah',
    x: 612,
    y: 204,
    labelAr: 'الفجيرة',
    labelEn: 'Fujairah',
    labelX: 632,
    labelY: 208,
    align: 'start',
  },
];

export function UaeCoverageMap() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1CAADD]/35 bg-[#0B1A30] shadow-[0_30px_70px_-42px_rgba(11,26,48,0.85)]">
      {/* Subtle radial aurora backdrop matching ezeehire.ae */}
      <div
        className="pointer-events-none absolute inset-0 opacity-85"
        style={{
          background:
            'radial-gradient(circle at 62% 36%, rgba(28, 170, 221, 0.18), transparent 52%), radial-gradient(circle at 24% 72%, rgba(52, 103, 167, 0.24), transparent 55%)',
        }}
        aria-hidden="true"
      />

      {/* Top status bar */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#07142A]/70 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            {!shouldReduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#37D07F] opacity-75" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#37D07F]" />
          </span>
          <span className="text-xs font-semibold text-white">
            {isAr ? 'تغطية شاملة لجميع إمارات الدولة' : 'Full Coverage Across All 7 UAE Emirates'}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1CAADD]/40 bg-[#12284A] px-3 py-1 text-[11px] font-medium text-[#7FD3F0]">
          <MapPin className="h-3 w-3" strokeWidth={2} />
          {isAr ? '7 إمارات · خدمة توصيل ومباشرة' : '7 Emirates · Direct Placement'}
        </span>
      </div>

      {/* UAE Map SVG */}
      <div className="relative px-3 pb-4 pt-3 sm:px-5 sm:pb-5">
        <svg
          viewBox="0 0 800 500"
          className="h-auto w-full select-none"
          role="img"
          aria-label={
            isAr
              ? 'خريطة دولة الإمارات العربية المتحدة توضح تغطية خدمات تدبير إيزي في جميع الإمارات السبع'
              : 'Map of the United Arab Emirates showing Tadbeer Easy service coverage across all 7 Emirates'
          }
        >
          <defs>
            {/* Subtle grid pattern */}
            <pattern id="uae-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="rgba(127, 211, 240, 0.06)"
                strokeWidth="1"
              />
            </pattern>

            <linearGradient id="uae-land" x1="120" y1="120" x2="640" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1B3660" />
              <stop offset="60%" stopColor="#12284A" />
              <stop offset="100%" stopColor="#0E203D" />
            </linearGradient>

            <linearGradient id="uae-stroke" x1="100" y1="380" x2="620" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3467A7" />
              <stop offset="55%" stopColor="#1CAADD" />
              <stop offset="100%" stopColor="#7FD3F0" />
            </linearGradient>

            <linearGradient id="route-arc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1CAADD" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7FD3F0" stopOpacity="0.65" />
            </linearGradient>

            <filter id="glow-cyan" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid background */}
          <rect width="800" height="500" fill="url(#uae-grid)" rx="14" />

          {/* Subtle Gulf / Sea labels */}
          <text
            x="295"
            y="140"
            fill="rgba(127, 211, 240, 0.24)"
            fontSize="13"
            fontWeight="600"
            letterSpacing={isAr ? '0' : '0.18em'}
            textAnchor="middle"
          >
            {isAr ? 'الخليج العربي' : 'ARABIAN GULF'}
          </text>
          <text
            x="695"
            y="265"
            fill="rgba(127, 211, 240, 0.24)"
            fontSize="12"
            fontWeight="600"
            letterSpacing={isAr ? '0' : '0.14em'}
            textAnchor="middle"
          >
            {isAr ? 'خليج عُمان' : 'GULF OF OMAN'}
          </text>

          {/* UAE Stylized Geographic Silhouette */}
          <path
            d="M 88 378
               L 124 358
               L 168 352
               L 215 338
               L 254 326
               L 285 304
               L 326 292
               L 365 268
               L 408 248
               L 452 214
               L 486 190
               L 510 166
               L 538 140
               L 578 102
               L 604 82
               L 614 114
               L 602 152
               L 618 188
               L 616 226
               L 582 246
               L 552 252
               L 524 276
               L 495 318
               L 476 346
               L 432 364
               L 378 386
               L 310 412
               L 234 426
               L 158 416
               L 106 396
               Z"
            fill="url(#uae-land)"
            stroke="url(#uae-stroke)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Subtle interior emirate region lines */}
          <path
            d="M 452 214 L 495 318 M 408 248 L 432 364 M 538 140 L 582 246"
            stroke="rgba(127, 211, 240, 0.16)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Connecting service arcs from Dubai Hub to all other Emirates */}
          {EMIRATES.filter((e) => !e.isHub).map((emirate, idx) => {
            const midX = (HUB.x + emirate.x) / 2;
            const midY = Math.min(HUB.y, emirate.y) - 24;
            const pathD = `M ${HUB.x} ${HUB.y} Q ${midX} ${midY} ${emirate.x} ${emirate.y}`;
            return (
              <g key={`arc-${emirate.id}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke="url(#route-arc)"
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                />
                {!shouldReduceMotion && (
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke="#7FD3F0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    animate={{ pathLength: 1, opacity: [0.3, 0.9, 0.3] }}
                    transition={{
                      duration: 2.4,
                      delay: idx * 0.22,
                      repeat: Infinity,
                      repeatDelay: 1.5,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Emirate Pins & Labels */}
          {EMIRATES.map((emirate) => (
            <g key={emirate.id}>
              {/* Outer pulse / ring */}
              {emirate.isHub ? (
                <>
                  <circle
                    cx={emirate.x}
                    cy={emirate.y}
                    r="16"
                    fill="rgba(28, 170, 221, 0.22)"
                    filter="url(#glow-cyan)"
                  />
                  <circle
                    cx={emirate.x}
                    cy={emirate.y}
                    r="8.5"
                    fill="#1CAADD"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                </>
              ) : (
                <>
                  <circle
                    cx={emirate.x}
                    cy={emirate.y}
                    r="9"
                    fill="rgba(28, 170, 221, 0.16)"
                  />
                  <circle
                    cx={emirate.x}
                    cy={emirate.y}
                    r="4.8"
                    fill="#7FD3F0"
                    stroke="#0B1A30"
                    strokeWidth="1.8"
                  />
                </>
              )}

              {/* City/Emirate Label */}
              <text
                x={emirate.labelX}
                y={emirate.labelY}
                textAnchor={emirate.align || 'middle'}
                fill={emirate.isHub ? '#FFFFFF' : '#EAF1FA'}
                fontSize={emirate.isHub ? '15' : '13'}
                fontWeight={emirate.isHub ? '700' : '600'}
                style={{
                  paintOrder: 'stroke',
                  stroke: '#0B1A30',
                  strokeWidth: '4px',
                  strokeLinejoin: 'round',
                }}
              >
                {isAr ? emirate.labelAr : emirate.labelEn}
              </text>
            </g>
          ))}
        </svg>

        {/* Bottom Emirates Pills Strip */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#07142A]/85 px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-[#EAF1FA]/90">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#1CAADD]" strokeWidth={1.8} />
            <span>
              {isAr
                ? 'نوفر خدماتنا في: أبوظبي · دبي · الشارقة · عجمان · أم القيوين · رأس الخيمة · الفجيرة'
                : 'Serving: Abu Dhabi · Dubai · Sharjah · Ajman · UAQ · Ras Al Khaimah · Fujairah'}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-[#37D07F]">
            {isAr ? 'متاح الآن' : 'Active Now'}
          </span>
        </div>
      </div>
    </div>
  );
}
