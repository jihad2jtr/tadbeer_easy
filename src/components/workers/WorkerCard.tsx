import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';
import { useDatabase } from '../../context/DatabaseContext';
import { useLanguage } from '../../i18n/LanguageContext';
import type { WorkerProfile } from '../../types';
import { getWorkerInquiryUrl } from '../../utils/whatsapp';

interface WorkerCardProps {
  worker: WorkerProfile;
}

export function WorkerCard({ worker }: WorkerCardProps) {
  const { lang, t } = useLanguage();
  const { settings } = useDatabase();
  const isAvailable = worker.availability === 'available';
  const isPreview = SITE_CONFIG.features.workerProfilesMode === 'preview';
  const whatsappUrl = getWorkerInquiryUrl(worker.code, lang, settings.phoneDisplay);

  return (
    <article className="surface-card card-lift flex h-full flex-col overflow-hidden rounded-xl">
      {/* Strictly locked portrait aspect ratio so all cards align horizontally */}
      <Link
        to={`/workers/${worker.id}`}
        className="block w-full shrink-0 overflow-hidden bg-[#FFFFFF]"
        style={{ aspectRatio: '4 / 4.2' }}
      >
        <img
          src={worker.image}
          alt={`${worker.name[lang]} — ${worker.specialtyLabel[lang]}`}
          width={720}
          height={960}
          loading="lazy"
          decoding="async"
          className="card-media-img block h-full w-full object-cover object-top"
        />
      </Link>

      {/* Structured typographic details below photo */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/workers/${worker.id}`}
              className="block truncate text-base font-semibold text-[#252B29] transition-colors hover:text-[#174C3C]"
            >
              {worker.name[lang]}
            </Link>
            <p className="mt-0.5 text-xs text-[#777D78]">
              {worker.specialtyLabel[lang]}
              {isPreview && worker.isDemoProfile ? ` · ${t.workers.demoBadge}` : ''}
            </p>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-medium ${
              isAvailable ? 'text-[#174C3C]' : 'text-[#777D78]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAvailable ? 'bg-[#174C3C]' : 'bg-[#777D78]'
              }`}
              aria-hidden="true"
            />
            {isAvailable ? t.workers.available : t.workers.unavailable}
          </span>
        </div>

        {/* Clean hairline-divided specs */}
        <dl className="mt-4 divide-y divide-[#174C3C]/10 border-y border-[#174C3C]/10 text-xs">
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#777D78]">{lang === 'ar' ? 'الرقم التعريفي' : 'ID'}</dt>
            <dd className="tabular font-medium text-[#252B29]">{worker.code}</dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#777D78]">{t.workers.nationalityLabel}</dt>
            <dd className="font-medium text-[#252B29]">{worker.nationality[lang]}</dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#777D78]">{t.workers.ageLabel} / {t.workers.experienceLabel}</dt>
            <dd className="tabular font-medium text-[#252B29]">
              {t.workers.ageValue(worker.age)} · {t.workers.yearsLabel(worker.experienceYears)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="shrink-0 text-[#777D78]">{t.workers.languagesLabel}</dt>
            <dd className="truncate font-medium text-[#252B29]">
              {worker.languageLabels.map((l) => l[lang]).join('، ')}
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-4">
          <Link
            to={`/workers/${worker.id}`}
            className="pressable inline-flex h-10 items-center justify-center rounded-lg border border-[#174C3C]/15 px-3 text-xs font-medium text-[#252B29] hover:border-[#174C3C]/60 hover:bg-[#FFFFFF]"
          >
            {t.workers.viewDetails}
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-outline inline-flex h-10 items-center justify-center rounded-lg px-3 text-xs font-medium"
          >
            {t.workers.whatsappBtn}
          </a>
        </div>
      </div>
    </article>
  );
}
