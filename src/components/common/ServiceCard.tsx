import { Baby, ChefHat, HeartHandshake, Home, Sparkles } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { useLanguage } from '../../i18n/LanguageContext';
import type { ServiceItem } from '../../types';
import { getRecruitmentInquiryUrl } from '../../utils/whatsapp';

interface ServiceCardProps {
  service: ServiceItem;
  expanded?: boolean;
}

const iconMap = {
  home: Home,
  baby: Baby,
  heart: HeartHandshake,
  chef: ChefHat,
  sparkles: Sparkles,
};

export function ServiceCard({ service, expanded = false }: ServiceCardProps) {
  const { lang, t } = useLanguage();
  const { settings } = useDatabase();
  const Icon = iconMap[service.icon];
  const whatsappUrl = getRecruitmentInquiryUrl(service.title[lang], lang, settings.phoneDisplay);

  return (
    <article className="surface-card card-lift flex h-full flex-col rounded-xl p-6 sm:p-7">
      <div className="flex items-center gap-3.5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF1FA] text-[#3467A7]">
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <h3 className="text-lg font-bold leading-snug text-[#0B1A30]">{service.title[lang]}</h3>
      </div>

      <p className="mt-4 text-[15px] leading-[1.85] text-[#1B3660]/90">
        {expanded ? service.details[lang] : service.shortDescription[lang]}
      </p>

      {expanded && (
        <ul className="mt-5 space-y-2.5 border-t border-[#D4E5F2] pt-4 text-[14.5px] leading-relaxed text-[#1B3660]">
          {service.highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1CAADD]" aria-hidden="true" />
              <span>{item[lang]}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-green-outline inline-flex h-10 items-center justify-center rounded-lg px-5 text-[13px] font-semibold"
        >
          {t.sections.services.inquireBtn}
        </a>
      </div>
    </article>
  );
}
