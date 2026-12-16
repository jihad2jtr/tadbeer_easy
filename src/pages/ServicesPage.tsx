import { MessageCircle } from 'lucide-react';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { ServiceCard } from '../components/common/ServiceCard';
import { useDatabase } from '../context/DatabaseContext';
import { FAQ_DATA } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { getRecruitmentInquiryUrl } from '../utils/whatsapp';

export function ServicesPage() {
  const { lang, t } = useLanguage();
  const { services, settings } = useDatabase();
  const whatsappUrl = getRecruitmentInquiryUrl(undefined, lang, settings.phoneDisplay);

  return (
    <>
      <SeoHead title={t.seo.servicesTitle} description={t.seo.servicesDesc} />

      <section className="relative overflow-hidden border-b border-[#0B1A30]/20 bg-[#F6F9FC] py-14 sm:py-20">
        <div
          className="ambient-purple absolute -top-24 start-1/3 h-[340px] w-[340px] rounded-full blur-3xl opacity-80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={t.sections.services.eyebrow}
            title={t.sections.services.title}
            subtitle={t.sections.services.subtitle}
            align="start"
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} expanded />
            ))}
          </div>

          <div className="surface-card mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl p-8 text-center sm:flex-row sm:text-start">
            <div>
              <h2 className="text-xl font-bold text-[#0B1A30]">{t.about.ctaTitle}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#1B3660]/90">{t.about.ctaDesc}</p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green-outline inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl px-7 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4 text-[#0B1A30]" />
              <span>{t.sections.contact.whatsappAction}</span>
            </a>
          </div>
        </div>
      </section>

      <div className="purple-divider mx-auto max-w-6xl" />

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.sections.faq.eyebrow}
            title={t.sections.faq.title}
            subtitle={t.sections.faq.subtitle}
          />
          <div className="mt-10">
            <FaqAccordion items={FAQ_DATA} />
          </div>
        </div>
      </section>
    </>
  );
}
