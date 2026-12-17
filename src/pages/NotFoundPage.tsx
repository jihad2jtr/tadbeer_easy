import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { BrandMark } from '../components/common/BrandLogo';
import { SeoHead } from '../components/common/SeoHead';
import { useDatabase } from '../context/DatabaseContext';
import { useLanguage } from '../i18n/LanguageContext';
import { getGeneralContactUrl } from '../utils/whatsapp';

export function NotFoundPage() {
  const { lang, isRTL, t } = useLanguage();
  const { settings } = useDatabase();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  return (
    <>
      <SeoHead
        title={`${t.notFound.title} | ${t.brand.name}`}
        description={t.notFound.description}
        noindex
      />

      <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <BrandMark size={52} />

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#0B1A30]">
          {t.notFound.eyebrow}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#1B3660] sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#64748B]">
          {t.notFound.description}
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Link
            to="/"
            className="btn-purple-solid inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-medium"
          >
            <span>{t.notFound.homeBtn}</span>
            <ArrowIcon className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-outline inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-medium"
          >
            <MessageCircle className="h-4 w-4 text-[#0B1A30]" strokeWidth={1.5} />
            <span>{t.notFound.whatsappBtn}</span>
          </a>
        </div>

        {settings.showWorkersPage && (
          <Link
            to="/workers"
            className="link-underline mt-6 text-xs font-medium text-[#64748B] hover:text-[#1B3660]"
          >
            {t.notFound.workersBtn}
          </Link>
        )}
      </section>
    </>
  );
}
