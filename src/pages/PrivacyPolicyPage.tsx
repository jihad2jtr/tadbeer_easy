import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { useLanguage } from '../i18n/LanguageContext';

export function PrivacyPolicyPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead title={t.seo.privacyTitle} description={t.legal.privacyTitle} />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title={t.legal.privacyTitle}
            subtitle={t.legal.privacyUpdated}
            align="start"
          />

          <div className="mt-10 space-y-5">
            {t.legal.privacySections.map((section) => (
              <div key={section.heading} className="surface-card rounded-2xl p-6">
                <h2 className="text-base font-semibold text-[#252B29]">{section.heading}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#777D78]">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
