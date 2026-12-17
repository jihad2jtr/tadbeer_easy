import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { RecruitmentForm } from '../components/common/RecruitmentForm';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { useDatabase } from '../context/DatabaseContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getGeneralContactUrl } from '../utils/whatsapp';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const { settings } = useDatabase();
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  return (
    <>
      <SeoHead title={t.seo.contactTitle} description={t.seo.contactDesc} />

      <section className="relative overflow-hidden border-b border-[#0B1A30]/20 bg-[#F6F9FC] py-14 sm:py-20">
        <div
          className="ambient-purple absolute -top-24 start-1/4 h-[340px] w-[340px] rounded-full blur-3xl opacity-80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={t.sections.contact.eyebrow}
            title={t.sections.contact.title}
            subtitle={t.sections.contact.subtitle}
            align="start"
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className={settings.showContactForm ? 'flex flex-col gap-4 lg:col-span-5' : 'flex flex-col gap-4 lg:col-span-12'}>
            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0B1A30]/35 bg-[#0B1A30]/15 text-[#0B1A30]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">
                    {t.sections.contact.phoneLabel}
                  </p>
                  <a
                    href={`tel:${settings.phoneDisplay}`}
                    dir="ltr"
                    className="mt-1 block text-lg font-semibold text-[#1B3660] hover:text-[#0B1A30]"
                  >
                    {settings.phoneDisplay}
                  </a>
                  <p className="mt-1 text-[11px] text-[#64748B]/80">
                    {t.sections.contact.phoneNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0B1A30]/40 bg-[#0B1A30]/15 text-[#0B1A30]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">
                    {t.sections.contact.whatsappLabel}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green-outline mt-3 inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-semibold"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0B1A30]" />
                    <span>{t.sections.contact.whatsappAction}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0B1A30]/35 bg-[#0B1A30]/15 text-[#0B1A30]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">
                    {t.sections.contact.addressLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1B3660]">
                    {settings.address[lang]}
                  </p>
                  <p className="mt-2 text-xs text-[#64748B]">
                    {settings.workingHours[lang]}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-[#0B1A30]/35 bg-[#EAF1FA]/45 p-5 text-xs leading-relaxed text-[#64748B]">
              <p className="font-semibold text-[#1B3660]">
                {t.sections.contact.mapUnavailableTitle}
              </p>
              <p className="mt-1">{t.sections.contact.mapUnavailableText}</p>
            </div>
          </div>

          {settings.showContactForm && (
            <div className="lg:col-span-7">
              <RecruitmentForm />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
