import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { useDatabase } from '../context/DatabaseContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getGeneralContactUrl } from '../utils/whatsapp';
import { assetUrl } from '../utils/assetUrl';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const { settings } = useDatabase();
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  return (
    <>
      <SeoHead title={t.seo.aboutTitle} description={t.seo.aboutDesc} />

      <section className="relative overflow-hidden border-b border-[#174C3C]/20 bg-[#F7F5F0] py-14 sm:py-20">
        <div
          className="ambient-purple absolute -top-24 end-1/3 h-[340px] w-[340px] rounded-full blur-3xl opacity-80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            subtitle={t.about.description}
            align="start"
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#174C3C]/30 bg-[#FFFFFF] p-2 shadow-2xl shadow-black/45">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={assetUrl('/images/about-hospitality.webp')}
                  alt={t.about.imageAlt}
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#174C3C]/40 bg-[#174C3C]/10 px-4 py-1.5 text-xs font-semibold text-[#174C3C]">
              <ShieldCheck className="h-4 w-4" />
              <span>{t.brand.licenseBadge}</span>
            </div>

            <h2 className="text-2xl font-semibold text-[#252B29] sm:text-3xl">{t.about.valuesTitle}</h2>

            <div className="space-y-4">
              {t.about.values.map((val) => (
                <div key={val.title} className="surface-card flex items-start gap-4 rounded-2xl p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#174C3C]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#252B29]">{val.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#777D78]">{val.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2.5 text-sm text-[#777D78]">
              <MapPin className="h-4 w-4 shrink-0 text-[#174C3C]" />
              <span>{settings.address[lang]}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="purple-divider mx-auto max-w-6xl" />

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card flex flex-col items-center justify-between gap-6 rounded-2xl p-8 text-center sm:flex-row sm:text-start">
            <div>
              <h2 className="text-xl font-semibold text-[#252B29]">{t.about.ctaTitle}</h2>
              <p className="mt-1.5 text-sm text-[#777D78]">{t.about.ctaDesc}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/workers"
                className="btn-purple-solid inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold"
              >
                {t.hero.primaryCta}
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green-outline inline-flex h-11 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold"
              >
                <MessageCircle className="h-4 w-4 text-[#174C3C]" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
