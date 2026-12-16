interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  /** Heading level. Use 'h1' for page-level titles, 'h2' (default) for sections. */
  as?: 'h1' | 'h2';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  as: Heading = 'h2',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? 'mx-auto max-w-2xl items-center text-center' : 'items-start text-start'
      }`}
    >
      {eyebrow && (
        <div className={`flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
          <span className="gold-rule" />
          <p className="eyebrow">{eyebrow}</p>
          {isCenter && <span className="gold-rule" />}
        </div>
      )}
      <Heading className="max-w-3xl text-[1.65rem] leading-[1.35] tracking-tight text-[#1B3660] sm:text-[2.1rem] lg:text-[2.4rem]">
        {title}
      </Heading>
      {subtitle && (
        <p className="max-w-2xl text-[13.5px] leading-[1.95] text-[#64748B] sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
