import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Info, MessageCircle, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { WorkerCard } from '../components/workers/WorkerCard';
import { SITE_CONFIG } from '../config/site';
import { useDatabase } from '../context/DatabaseContext';
import {
  LANGUAGE_FILTER_OPTIONS,
  NATIONALITY_OPTIONS,
  SPECIALTY_OPTIONS,
} from '../data/workers';
import { useLanguage } from '../i18n/LanguageContext';
import { getGeneralContactUrl } from '../utils/whatsapp';

const PAGE_SIZE = 6;

export function WorkersPage() {
  const { lang, t } = useLanguage();
  const { workers, settings } = useDatabase();
  const [searchParams, setSearchParams] = useSearchParams();
  const isPreview = SITE_CONFIG.features.workerProfilesMode === 'preview';
  const publishedWorkers = useMemo(() => workers.filter((w) => w.isVisible !== false), [workers]);
  const hasAnyWorkers = publishedWorkers.length > 0;
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [nationality, setNationality] = useState(() => searchParams.get('nationality') || '');
  const [specialty, setSpecialty] = useState(() => searchParams.get('specialty') || '');
  const [language, setLanguage] = useState(() => searchParams.get('language') || '');
  const [availability, setAvailability] = useState(() => searchParams.get('availability') || '');
  const [experienceRange, setExperienceRange] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'exp_high' | 'age_low' | 'available_first'>('default');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const hasActiveFilters = Boolean(
    query.trim() || nationality || specialty || language || availability || experienceRange || ageRange
  );

  function resetFilters() {
    setQuery('');
    setNationality('');
    setSpecialty('');
    setLanguage('');
    setAvailability('');
    setExperienceRange('');
    setAgeRange('');
    setSortBy('default');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  }

  const filteredWorkers = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = publishedWorkers.filter((w) => {
      if (q) {
        const match =
          w.code.toLowerCase().includes(q) ||
          w.name.ar.toLowerCase().includes(q) ||
          w.name.en.toLowerCase().includes(q) ||
          w.nationality.ar.toLowerCase().includes(q) ||
          w.nationality.en.toLowerCase().includes(q) ||
          w.specialtyLabel.ar.toLowerCase().includes(q) ||
          w.specialtyLabel.en.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (nationality && w.nationalityKey !== nationality) return false;
      if (specialty && w.specialty !== specialty) return false;
      if (language && !w.languages.includes(language)) return false;
      if (availability && w.availability !== availability) return false;

      if (experienceRange === '0-2' && w.experienceYears > 2) return false;
      if (experienceRange === '3-5' && (w.experienceYears < 3 || w.experienceYears > 5)) return false;
      if (experienceRange === '6+' && w.experienceYears < 6) return false;

      if (ageRange === 'under30' && w.age >= 30) return false;
      if (ageRange === '30-35' && (w.age < 30 || w.age > 35)) return false;
      if (ageRange === 'over35' && w.age <= 35) return false;

      return true;
    });

    if (sortBy === 'exp_high') {
      return [...list].sort((a, b) => b.experienceYears - a.experienceYears);
    }
    if (sortBy === 'age_low') {
      return [...list].sort((a, b) => a.age - b.age);
    }
    if (sortBy === 'available_first') {
      return [...list].sort((a, b) =>
        a.availability === b.availability ? 0 : a.availability === 'available' ? -1 : 1
      );
    }

    return list;
  }, [publishedWorkers, query, nationality, specialty, language, availability, experienceRange, ageRange, sortBy]);

  const visibleWorkers = filteredWorkers.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredWorkers.length;

  const selectClass =
    'select-clean h-10 w-full rounded-xl border border-[#0B1A30]/12 text-sm text-[#1B3660] transition-colors focus:border-[#0B1A30] focus:outline-none';

  return (
    <>
      <SeoHead title={t.seo.workersTitle} description={t.seo.workersDesc} />

      <section className="relative overflow-hidden border-b border-[#0B1A30]/20 bg-[#F6F9FC] py-14 sm:py-18">
        <div
          className="ambient-purple absolute -top-20 end-1/4 h-[340px] w-[340px] rounded-full blur-3xl opacity-80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={t.workers.pageEyebrow}
            title={t.workers.pageTitle}
            subtitle={t.workers.pageSubtitle}
            align="start"
          />

          {/* Honest status strip: preview disclosure, or live roster note */}
          <div
            className={`mt-8 flex w-full items-start gap-3 rounded-xl border p-4 text-sm ${
              isPreview
                ? 'border-[#0B1A30]/35 bg-[#FFFFFF]'
                : 'border-[#0B1A30]/30 bg-[#0B1A30]/[0.06]'
            }`}
          >
            <Info
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                isPreview ? 'text-[#0B1A30]' : 'text-[#0B1A30]'
              }`}
            />
            <div>
              <p className="font-semibold text-[#1B3660]">
                {isPreview ? t.workers.demoNoticeTitle : t.workers.liveNoticeTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                {isPreview ? t.workers.demoNoticeText : t.workers.liveNoticeText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={hasAnyWorkers ? 'py-10 sm:py-14' : 'pb-10 sm:pb-14'}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search + Mobile Filter Toggle + Sort */}
          {hasAnyWorkers && (
          <div className="surface-card rounded-2xl p-4 sm:p-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  id="worker-search"
                  name="worker-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder={t.workers.searchPlaceholder}
                  className="w-full rounded-xl border border-[#0B1A30]/12 bg-[#F6F9FC]/85 py-3 pe-4 ps-10 text-sm text-[#1B3660] placeholder-[#64748B] transition-colors focus:border-[#0B1A30] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((p) => !p)}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#0B1A30]/35 bg-[#F6F9FC]/80 px-4 text-sm font-medium text-[#1B3660] lg:hidden cursor-pointer"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#1CAADD]" />
                  <span>
                    {mobileFiltersOpen ? t.workers.hideFiltersMobile : t.workers.showFiltersMobile}
                  </span>
                </button>

                <div className="flex flex-1 items-center gap-2 sm:flex-none">
                  <label htmlFor="sort-select" className="hidden text-xs text-[#64748B] sm:inline">
                    {t.workers.sortBy}:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as 'default' | 'exp_high' | 'age_low' | 'available_first')
                    }
                    className="select-clean h-11 rounded-xl border border-[#0B1A30]/12 text-sm text-[#1B3660] focus:border-[#0B1A30] focus:outline-none"
                  >
                    <option value="default" className="bg-[#F6F9FC]">{t.workers.sortDefault}</option>
                    <option value="available_first" className="bg-[#F6F9FC]">{t.workers.sortAvailableFirst}</option>
                    <option value="exp_high" className="bg-[#F6F9FC]">{t.workers.sortExpHigh}</option>
                    <option value="age_low" className="bg-[#F6F9FC]">{t.workers.sortAgeLow}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Filter Grid */}
            <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} mt-5 border-t border-[#0B1A30]/12 pt-5 lg:block`}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
                  <Filter className="h-3.5 w-3.5 text-[#0B1A30]" />
                  <span>{t.workers.filtersTitle}</span>
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#255190] transition-colors hover:text-[#1B3660] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.workers.clearFilters}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <div>
                  <label htmlFor="f-nat" className="mb-1 block text-[11px] font-medium text-[#64748B]">
                    {t.workers.filterNationality}
                  </label>
                  <select
                    id="f-nat"
                    value={nationality}
                    onChange={(e) => {
                      setNationality(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={selectClass}
                  >
                    <option value="" className="bg-[#F6F9FC]">{t.workers.allOption}</option>
                    {NATIONALITY_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#F6F9FC]">
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="f-spec" className="mb-1 block text-[11px] font-medium text-[#64748B]">
                    {t.workers.filterSpecialty}
                  </label>
                  <select
                    id="f-spec"
                    value={specialty}
                    onChange={(e) => {
                      setSpecialty(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={selectClass}
                  >
                    <option value="" className="bg-[#F6F9FC]">{t.workers.allOption}</option>
                    {SPECIALTY_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#F6F9FC]">
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="f-lang" className="mb-1 block text-[11px] font-medium text-[#64748B]">
                    {t.workers.filterLanguage}
                  </label>
                  <select
                    id="f-lang"
                    value={language}
                    onChange={(e) => {
                      setLanguage(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={selectClass}
                  >
                    <option value="" className="bg-[#F6F9FC]">{t.workers.allOption}</option>
                    {LANGUAGE_FILTER_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#F6F9FC]">
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="f-exp" className="mb-1 block text-[11px] font-medium text-[#64748B]">
                    {t.workers.filterExperience}
                  </label>
                  <select
                    id="f-exp"
                    value={experienceRange}
                    onChange={(e) => {
                      setExperienceRange(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={selectClass}
                  >
                    <option value="" className="bg-[#F6F9FC]">{t.workers.expAny}</option>
                    <option value="0-2" className="bg-[#F6F9FC]">{t.workers.exp0to2}</option>
                    <option value="3-5" className="bg-[#F6F9FC]">{t.workers.exp3to5}</option>
                    <option value="6+" className="bg-[#F6F9FC]">{t.workers.exp6plus}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="f-age" className="mb-1 block text-[11px] font-medium text-[#64748B]">
                    {t.workers.filterAge}
                  </label>
                  <select
                    id="f-age"
                    value={ageRange}
                    onChange={(e) => {
                      setAgeRange(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={selectClass}
                  >
                    <option value="" className="bg-[#F6F9FC]">{t.workers.ageAny}</option>
                    <option value="under30" className="bg-[#F6F9FC]">{t.workers.ageUnder30}</option>
                    <option value="30-35" className="bg-[#F6F9FC]">{t.workers.age30to35}</option>
                    <option value="over35" className="bg-[#F6F9FC]">{t.workers.ageOver35}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="f-status" className="mb-1 block text-[11px] font-medium text-[#64748B]">
                    {t.workers.filterAvailability}
                  </label>
                  <select
                    id="f-status"
                    value={availability}
                    onChange={(e) => {
                      setAvailability(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={selectClass}
                  >
                    <option value="" className="bg-[#F6F9FC]">{t.workers.allOption}</option>
                    <option value="available" className="bg-[#F6F9FC]">{t.workers.available}</option>
                    <option value="unavailable" className="bg-[#F6F9FC]">{t.workers.unavailable}</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Results Count */}
          {filteredWorkers.length > 0 && (
            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-sm text-[#64748B]">
                {t.workers.resultsCount(visibleWorkers.length, filteredWorkers.length)}
              </p>
            </div>
          )}

          {/* Grid or Empty State */}
          {visibleWorkers.length > 0 ? (
            <>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleWorkers.map((worker) => (
                  <WorkerCard key={worker.id} worker={worker} />
                ))}
              </div>

              {canLoadMore && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="btn-green-outline inline-flex h-11 items-center justify-center rounded-xl px-8 text-sm font-semibold cursor-pointer"
                  >
                    {t.workers.loadMore}
                  </button>
                </div>
              )}
            </>
          ) : !hasAnyWorkers ? (
            <div className="surface-card mt-8 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0B1A30]/35 bg-[#0B1A30]/10">
                <MessageCircle className="h-6 w-6 text-[#0B1A30]" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-[#1B3660]">
                {t.workers.emptyCatalogTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
                {t.workers.emptyCatalogText}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green-outline mt-6 inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-semibold"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#0B1A30]" strokeWidth={1.5} />
                <span>{t.workers.requestMatchBtn}</span>
              </a>
            </div>
          ) : (
            <div className="surface-card mt-8 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
              <Search className="h-10 w-10 text-[#0B1A30]" />
              <h3 className="mt-4 text-lg font-semibold text-[#1B3660]">{t.workers.emptyTitle}</h3>
              <p className="mt-2 max-w-md text-sm text-[#64748B]">{t.workers.emptySubtitle}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-green-outline mt-6 inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#0B1A30]" />
                <span>{t.workers.clearFilters}</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
