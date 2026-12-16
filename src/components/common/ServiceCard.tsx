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
    <article className="surface-card card-lift flex h-full flex-col rounded-xl p-6">
      <div className="flex items-center gap-3">
        <Icon className="h-[18px] w-[18px] shrink-0 text-[#174C3C]" strokeWidth={1.5} />
        <h3 className="text-base font-semibold text-[#252B29]">{service.title[lang]}</h3>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#777D78]">
        {expanded ? service.details[lang] : service.shortDescription[lang]}
      </p>

      {expanded && (
        <ul className="mt-5 space-y-2 border-t border-[#174C3C]/10 pt-4 text-sm text-[#5E665F]">
          {service.highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#174C3C]" aria-hidden="true" />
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
          className="btn-green-outline inline-flex h-9 items-center justify-center rounded-lg px-4 text-xs font-medium"
        >
          {t.sections.services.inquireBtn}
        </a>
      </div>
    </article>
  );
}
