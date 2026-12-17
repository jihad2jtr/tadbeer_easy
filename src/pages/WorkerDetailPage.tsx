import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  Flag,
  Globe2,
  Info,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { WorkerCard } from '../components/workers/WorkerCard';
import { SITE_CONFIG } from '../config/site';
import { useDatabase } from '../context/DatabaseContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getWorkerInquiryUrl } from '../utils/whatsapp';

export function WorkerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { lang, isRTL, t } = useLanguage();
  const { workers, settings } = useDatabase();
  const isPreview = SITE_CONFIG.features.workerProfilesMode === 'preview';
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const worker = workers.find((w) => w.id === id && w.isVisible !== false);

  if (!worker) {
    return (
      <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[#1B3660]">{t.workers.notFoundTitle}</h1>
        <p className="mt-3 text-sm text-[#64748B]">{t.workers.notFoundDesc}</p>
        <Link
          to="/workers"
          className="btn-green-outline mt-8 inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold"
        >
          <BackArrow className="h-4 w-4 text-[#0B1A30]" />
          <span>{t.workers.backToList}</span>
        </Link>
      </section>
    );
  }

  const isAvailable = worker.availability === 'available';
  const whatsappUrl = getWorkerInquiryUrl(worker.code, lang, settings.phoneDisplay);
  const matching = workers.filter(
    (w) => w.id !== worker.id && (w.specialty === worker.specialty || w.nationalityKey === worker.nationalityKey)
  );
  const fallback = workers.filter(
    (w) => w.id !== worker.id && !matching.some((m) => m.id === w.id)
  );
  const related = [...matching, ...fallback].slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${worker.code} — ${worker.specialtyLabel[lang]} | ${t.brand.name}`}
        description={worker.summary[lang]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/workers"
            className="inline-flex items-center gap-2 rounded-xl border border-[#0B1A30]/12 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#0B1A30]/60 hover:text-[#1B3660]"
          >
            <BackArrow className="h-4 w-4 text-[#1CAADD]" />
            <span>{t.workers.backToList}</span>
          </Link>

          {/* Main Detail Grid */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Large Image — sticky on desktop so no dead empty column */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0B1A30]/12 bg-[#FFFFFF] p-2 lg:sticky lg:top-24">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                  <img
                    src={worker.image}
                    alt={`${worker.name[lang]} — ${worker.specialtyLabel[lang]}`}
                    width={720}
                    height={960}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Info Panel */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#0B1A30]/40 bg-[#0B1A30]/15 px-3.5 py-1 text-xs font-semibold text-[#0B1A30]">
                    {worker.specialtyLabel[lang]}
                  </span>
                  {isPreview && worker.isDemoProfile && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1CAADD]/45 bg-[#F6F9FC] px-3 py-1 text-xs font-medium text-[#255190]">
                      <Info className="h-3.5 w-3.5" />
                      {t.workers.demoBadge}
                    </span>
                  )}
                </div>

                <h1 className="mt-4 text-2xl font-semibold text-[#1B3660] sm:text-3xl">
                  {worker.name[lang]}
                </h1>
                <p className="mt-1 text-sm font-medium text-[#64748B]">{worker.code}</p>

                {/* Specs Grid */}
                <h2 className="mt-8 text-sm font-semibold text-[#1B3660]">{t.workers.detailSpecs}</h2>
                <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-[#0B1A30]/10 bg-[#F6F9FC] p-4">
                    <dt className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Flag className="h-3.5 w-3.5 text-[#0B1A30]" />
                      {t.workers.nationalityLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1B3660]">{worker.nationality[lang]}</dd>
                  </div>
                  <div className="rounded-2xl border border-[#0B1A30]/10 bg-[#F6F9FC] p-4">
                    <dt className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Calendar className="h-3.5 w-3.5 text-[#0B1A30]" />
                      {t.workers.ageLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1B3660]">
                      {t.workers.ageValue(worker.age)}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#0B1A30]/10 bg-[#F6F9FC] p-4">
                    <dt className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Briefcase className="h-3.5 w-3.5 text-[#0B1A30]" />
                      {t.workers.experienceLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1B3660]">
                      {t.workers.yearsLabel(worker.experienceYears)}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#0B1A30]/10 bg-[#F6F9FC] p-4">
                    <dt className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Sparkles className="h-3.5 w-3.5 text-[#0B1A30]" />
                      {t.workers.statusLabel}
                    </dt>
                    <dd
                      className={`mt-1 text-sm font-semibold ${
                        isAvailable ? 'text-[#0B1A30]' : 'text-[#9A3B34]'
                      }`}
                    >
                      {isAvailable ? t.workers.available : t.workers.unavailable}
                    </dd>
                  </div>
                </dl>

                {/* Languages */}
                <div className="mt-6">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-[#1B3660]">
                    <Globe2 className="h-4 w-4 text-[#0B1A30]" />
                    <span>{t.workers.languagesLabel}</span>
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {worker.languageLabels.map((l, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-[#0B1A30]/12 bg-[#F6F9FC]/70 px-3.5 py-1.5 text-xs font-medium text-[#1B3660]"
                      >
                        {l[lang]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-6">
                  <h2 className="text-sm font-semibold text-[#1B3660]">{t.workers.skillsLabel}</h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {worker.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-[#0B1A30]/20 bg-[#EAF1FA] px-3.5 py-1.5 text-xs font-medium text-[#0B1A30]"
                      >
                        {skill[lang]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="mt-6">
                  <h2 className="text-sm font-semibold text-[#1B3660]">{t.workers.detailOverview}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {worker.summary[lang]}
                  </p>
                </div>

                {/* CTA — Primary = solid high-contrast WhatsApp, Secondary = quiet outline */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B1A30] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#12284A]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FFFFFF]" strokeWidth={2} />
                    <span>{lang === 'ar' ? 'استفسر عبر واتساب' : 'Inquire via WhatsApp'}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="pressable inline-flex h-12 items-center justify-center rounded-lg border border-[#0B1A30]/20 bg-transparent px-6 text-sm font-medium text-[#1B3660] hover:border-[#0B1A30]/60 hover:bg-[#FFFFFF]"
                  >
                    <span>{t.nav.cta}</span>
                  </Link>
                </div>

                {/* Privacy Note */}
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#0B1A30]/12 bg-[#F6F9FC]/60 p-3.5 text-xs text-[#64748B]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1A30]" />
                  <span>{t.workers.privacyNote}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Workers */}
          {related.length > 0 && (
            <div className="mt-16">
              <div className="purple-divider mb-12" />
              <h2 className="text-xl font-semibold text-[#1B3660] sm:text-2xl">{t.workers.relatedTitle}</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <WorkerCard key={item.id} worker={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
