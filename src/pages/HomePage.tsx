import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { RecruitmentForm } from '../components/common/RecruitmentForm';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeoHead } from '../components/common/SeoHead';
import { ServiceCard } from '../components/common/ServiceCard';
import { HeroQuickSearch } from '../components/home/HeroQuickSearch';
import { WorkerCard } from '../components/workers/WorkerCard';
import { SITE_CONFIG } from '../config/site';
import { useDatabase } from '../context/DatabaseContext';
import { FAQ_DATA } from '../data/services';
import { NATIONALITY_OPTIONS } from '../data/workers';
import { useLanguage } from '../i18n/LanguageContext';
import { assetUrl } from '../utils/assetUrl';
import { getGeneralContactUrl, getRecruitmentInquiryUrl } from '../utils/whatsapp';

export function HomePage() {
  const { lang, isRTL, t } = useLanguage();
  const isAr = lang === 'ar';
  const { workers, services, settings } = useDatabase();
  const shouldReduceMotion = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);
  const featuredWorkers = workers.slice(0, 3);
  const hasWorkers = workers.length > 0;

  const packages = [
    {
      id: 'pkg-family',
      tag: isAr ? 'الأكثر طلباً للعائلات' : 'Popular for families',
      title: isAr ? 'باقة الكفالة العائلية (سنتان)' : 'Family Sponsorship (2 Years)',
      description: isAr
        ? 'استقدام عاملة منزلية على كفالة الأسرة مباشرة مع متابعة كافة الإجراءات والخطوات التنظيمية.'
        : 'Direct 2-year placement under your family sponsorship with guided administrative processing.',
      features: isAr
        ? ['اختيار الملف المناسب من الدليل', 'متابعة إجراءات الدخول والإقامة', 'دعم وتواصل طوال فترة التنفيذ']
        : ['Browse and select from available profiles', 'Guidance through entry and residency steps', 'Ongoing customer care follow-up'],
    },
    {
      id: 'pkg-flexible',
      tag: isAr ? 'مرونة أكبر' : 'Flexible option',
      title: isAr ? 'الباقة الشهرية / المرنة' : 'Monthly / Flexible Package',
      description: isAr
        ? 'خيار مناسب للأسر الباحثة عن مساعدة منزلية مرنة دون الالتزام الفوري بعقد طويل المدة.'
        : 'Practical option for households seeking flexible domestic support with simplified administration.',
      features: isAr
        ? ['إدارة منظمة للطلب والملف', 'تنوع في التخصصات واللغات', 'استشارة سريعة لاختيار الأنسب']
        : ['Streamlined coordination and onboarding', 'Multiple specialties and language options', 'Direct consultation to match needs'],
    },
    {
      id: 'pkg-visa',
      tag: isAr ? 'إجراءات رسمية' : 'Paperwork & admin',
      title: isAr ? 'باقة إنجاز إجراءات التأشيرة' : 'Visa Processing Assistance',
      description: isAr
        ? 'مساندة متكاملة في تجهيز الأوراق الرسمية وتنسيق خطوات الفحص الطبي والهوية الإماراتية.'
        : 'End-to-end administrative assistance covering typing, medical fitness, and Emirates ID steps.',
      features: isAr
        ? ['توضيح قائمة المستندات المطلوبة', 'تنسيق المواعيد والمتابعة أولاً بأول', 'تواصل مباشر عبر واتساب أو الهاتف']
        : ['Clear checklist of required documents', 'Step-by-step scheduling and follow-up', 'Direct WhatsApp and phone updates'],
    },
  ];

  const steps = [
    {
      num: '01',
      title: isAr ? 'تصفح واختر الملف' : 'Browse & Select',
      text: isAr
        ? 'استخدم البحث والفلاتر لاختيار التخصص والجنسية واللغات المناسبة لعائلتك.'
        : 'Filter profiles by specialty, nationality, experience, and languages.',
    },
    {
      num: '02',
      title: isAr ? 'تأكيد التوفر والتفاصيل' : 'Confirm Availability',
      text: isAr
        ? 'تواصل معنا عبر واتساب برقم الملف لتأكيد التوفر الفعلي ومراجعة الشروط.'
        : 'Message us on WhatsApp with the profile ID to confirm live availability and terms.',
    },
    {
      num: '03',
      title: isAr ? 'استكمال الإجراءات' : 'Complete Paperwork',
      text: isAr
        ? 'يتابع فريقنا معك كافة الخطوات التنظيمية والمستندات المطلوبة بوضوح.'
        : 'Our team coordinates every required document and regulatory step transparently.',
    },
    {
      num: '04',
      title: isAr ? 'مباشرة العمل' : 'Start Placement',
      text: isAr
        ? 'تبدأ العاملة مهامها في منزلك مع بقاء فريق خدمة العملاء متاحاً لدعمك.'
        : 'Your helper joins your household with continued customer care support.',
    },
  ];

  return (
    <>
      <SeoHead title={t.seo.defaultTitle} description={t.seo.defaultDesc} />

      {/* HERO */}
      <section className="relative bg-[#F6F9FC]">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col items-start lg:col-span-5"
            >
              <div className="flex items-center gap-3">
                <span className="gold-rule" />
                <p className="eyebrow">{t.hero.eyebrow}</p>
              </div>

              <h1 className="mt-5 text-[1.95rem] leading-[1.28] text-[#1B3660] sm:text-[2.5rem] sm:leading-[1.24] lg:text-[3rem] lg:leading-[1.2]">
                {t.hero.title}
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-[1.95] text-[#475569] sm:text-base">
                {t.hero.description}
              </p>

              <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <Link
                  to="/services"
                  className="btn-purple-solid inline-flex h-12 items-center justify-center gap-2 rounded-lg px-7 text-sm font-medium"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.6} />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green-outline inline-flex h-12 items-center justify-center rounded-lg px-7 text-sm font-medium"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>

              <p className="mt-8 flex items-center gap-2.5 text-xs text-[#64748B]">
                <ShieldCheck className="h-4 w-4 text-[#1CAADD]" strokeWidth={1.5} />
                <span>
                  {t.brand.licenseBadge} · {isAr ? 'دبي، القرهود' : 'Dubai, Al Garhoud'}
                </span>
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1], delay: 0.08 }}
              className="lg:col-span-7"
            >
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-[#1CAADD]/35 bg-[#FFFFFF] shadow-[0_30px_70px_-45px_rgba(11,26,48,0.55)]">
                  <img
                    src={assetUrl('/images/hero-home.webp')}
                    alt={t.hero.imageAlt}
                    width={1344}
                    height={756}
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="absolute bottom-4 start-4 hidden max-w-[19rem] rounded-xl border border-[#1CAADD]/40 bg-[#F6F9FC]/95 p-4 shadow-[0_18px_40px_-28px_rgba(11,26,48,0.6)] backdrop-blur-sm sm:block">
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-[#0B1A30]">
                    {t.hero.cardLabel}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-[1.7] text-[#475569]">
                    {t.hero.cardText}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <HeroQuickSearch />
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-[#0B1A30]/10 bg-[#F6F9FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t.sections.services.eyebrow}
              title={t.sections.services.title}
              subtitle={t.sections.services.subtitle}
              align="start"
            />
            <Link
              to="/services"
              className="btn-green-outline inline-flex h-10 shrink-0 items-center gap-2 rounded-lg px-5 text-xs font-medium"
            >
              <span>{t.sections.services.viewAllBtn}</span>
              <ArrowIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORKERS */}
      <section className="border-t border-[#0B1A30]/10 bg-[#F6F9FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t.sections.featuredWorkers.eyebrow}
              title={t.sections.featuredWorkers.title}
              subtitle={t.sections.featuredWorkers.subtitle}
              align="start"
            />
            {featuredWorkers.length > 0 && (
              <Link
                to="/workers"
                className="btn-purple-solid inline-flex h-10 shrink-0 items-center gap-2 rounded-lg px-5 text-xs font-medium"
              >
                <span>{t.sections.featuredWorkers.viewAllBtn}</span>
                <ArrowIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            )}
          </div>

          <div className="mt-10">
            {featuredWorkers.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredWorkers.map((worker) => (
                  <WorkerCard key={worker.id} worker={worker} />
                ))}
              </div>
            ) : (
              <div className="surface-card flex flex-col items-center rounded-2xl px-6 py-12 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#1CAADD]/40 bg-[#F6F9FC]">
                  <MessageCircle className="h-6 w-6 text-[#0B1A30]" strokeWidth={1.4} />
                </span>
                <p className="mt-5 max-w-xl text-sm leading-[1.9] text-[#475569]">
                  {t.workers.emptyCatalogText}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green-outline mt-6 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-xs font-medium"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#0B1A30]" strokeWidth={1.5} />
                  <span>{t.workers.requestMatchBtn}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ABOUT BAND */}
      <section className="border-t border-[#0B1A30]/10 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#1CAADD]/30 bg-[#F6F9FC] shadow-[0_30px_60px_-48px_rgba(11,26,48,0.6)]">
              <img
                src={assetUrl('/images/about-hospitality.webp')}
                alt={t.about.imageAlt}
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              eyebrow={t.about.eyebrow}
              title={t.about.title}
              subtitle={t.about.description}
              align="start"
            />

            <ol className="mt-8 space-y-5">
              {t.about.values.map((value, index) => (
                <li key={value.title} className="flex items-start gap-4">
                  <span className="tabular mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#1CAADD]/50 text-[10px] font-semibold text-[#255190]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1B3660]">{value.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.85] text-[#64748B]">
                      {value.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              to="/about"
              className="link-underline mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#0B1A30]"
            >
              {isAr ? 'تعرّف على المكتب' : 'More about the office'}
              <ArrowIcon className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-t border-[#0B1A30]/10 bg-[#F6F9FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.sections.whyUs.eyebrow}
            title={t.sections.whyUs.title}
            subtitle={t.sections.whyUs.subtitle}
            align="start"
          />

          <div className="mt-12 grid grid-cols-1 gap-x-14 gap-y-10 sm:grid-cols-2">
            {t.sections.whyUs.points.map((point, index) => (
              <div key={point.title} className="border-t border-[#0B1A30]/15 pt-6">
                <span className="tabular text-xs font-semibold tracking-[0.12em] text-[#255190]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#1B3660]">{point.title}</h3>
                <p className="mt-2 max-w-md text-[13.5px] leading-[1.9] text-[#64748B]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-STEP HIRING PROCESS */}
      <section className="border-t border-[#0B1A30]/10 bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={isAr ? 'آلية العمل' : 'How It Works'}
            title={isAr ? 'أربع خطوات واضحة لإتمام طلبك' : 'Four clear steps to complete your request'}
            align="start"
          />

          <ol className="mt-12 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.num} className="border-t border-[#0B1A30]/15 pt-5">
                <span className="tabular block text-2xl font-semibold text-[#0B1A30]">{step.num}</span>
                <h3 className="mt-3 text-[15px] font-semibold text-[#1B3660]">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.85] text-[#64748B]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PACKAGES — clear hiring models (no invented prices) */}
      <section className="border-t border-[#0B1A30]/10 bg-[#F6F9FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={isAr ? 'باقات الاستقدام' : 'Hiring Packages'}
            title={isAr ? 'خيارات مرنة تناسب احتياجات كل عائلة' : 'Flexible options for every household'}
            subtitle={
              isAr
                ? 'تواصل معنا للاستفسار عن التفاصيل الرسمية والرسوم المحدثة لكل باقة.'
                : 'Contact us for official terms and up-to-date pricing for each package.'
            }
            align="start"
          />

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#0B1A30]/12 bg-[#FFFFFF] lg:grid lg:grid-cols-3 lg:divide-x lg:divide-[#0B1A30]/10 rtl:lg:divide-x-reverse">
            {packages.map((pkg, idx) => {
              const isFeatured = idx === 0;
              return (
                <article
                  key={pkg.id}
                  className={`flex h-full flex-col p-7 sm:p-8 ${
                    idx > 0 ? 'border-t border-[#0B1A30]/10 lg:border-t-0' : ''
                  }`}
                >
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-[#255190]">
                    {pkg.tag}
                  </p>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[#1B3660]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.9] text-[#64748B]">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#0B1A30]/10 pt-5 text-[13px] text-[#475569]">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1A30]" strokeWidth={1.75} />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <a
                      href={getRecruitmentInquiryUrl(pkg.title, lang, settings.phoneDisplay)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${
                        isFeatured ? 'btn-purple-solid' : 'btn-green-outline'
                      } inline-flex h-10 w-full items-center justify-center rounded-lg px-4 text-xs font-medium`}
                    >
                      {isAr ? 'استفسر عن التفاصيل والأسعار' : 'Ask for Details & Quote'}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BROWSE BY NATIONALITY — live counts from local DB */}
      {hasWorkers && (
        <section className="border-t border-[#0B1A30]/10 bg-[#FFFFFF] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow={isAr ? 'تصفح سريع' : 'Quick Browse'}
                title={isAr ? 'تصفح الملفات حسب الجنسية' : 'Browse by Nationality'}
                align="start"
              />
              <Link
                to="/workers"
                className="link-underline text-xs font-medium text-[#0B1A30] hover:text-[#1B3660]"
              >
                {isAr ? 'عرض كافة الجنسيات' : 'View all nationalities'}
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {NATIONALITY_OPTIONS.map((nat) => {
                const count = workers.filter((w) => w.nationalityKey === nat.key).length;
                return (
                  <Link
                    key={nat.key}
                    to={`/workers?nationality=${nat.key}`}
                    className="surface-card card-lift flex items-center justify-between gap-3 rounded-xl px-4 py-4"
                  >
                    <span className="text-sm font-semibold text-[#1B3660]">{nat[lang]}</span>
                    <span className="tabular inline-flex h-7 min-w-[28px] items-center justify-center rounded-full border border-[#0B1A30]/25 bg-[#F6F9FC] px-2 text-xs font-medium text-[#0B1A30]">
                      {count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS — hidden until real verified reviews are added */}
      {SITE_CONFIG.features.showTestimonialsSection && (
        <section className="bg-[#F6F9FC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={t.sections.testimonials.eyebrow}
              title={t.sections.testimonials.title}
              subtitle={t.sections.testimonials.subtitle}
            />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="border-t border-[#0B1A30]/10 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={t.sections.faq.eyebrow}
              title={t.sections.faq.title}
              subtitle={t.sections.faq.subtitle}
              align="start"
            />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQ_DATA} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="border-t border-[#0B1A30]/10 bg-[#F6F9FC] py-16 sm:py-20 lg:py-24" id="contact">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.sections.contact.eyebrow}
            title={t.sections.contact.title}
            subtitle={t.sections.contact.subtitle}
            align="start"
          />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <dl className="divide-y divide-[#0B1A30]/10 border-y border-[#0B1A30]/10 text-sm">
                <div className="py-5">
                  <dt className="text-xs text-[#64748B]">{t.sections.contact.phoneLabel}</dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${settings.phoneDisplay}`}
                      dir="ltr"
                      className="tabular text-lg font-semibold text-[#1B3660] transition-colors hover:text-[#0B1A30]"
                    >
                      {settings.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-[#64748B]">{t.sections.contact.phoneNote}</p>
                  </dd>
                </div>

                <div className="py-5">
                  <dt className="text-xs text-[#64748B]">{t.sections.contact.addressLabel}</dt>
                  <dd className="mt-1 font-medium text-[#1B3660]">{settings.address[lang]}</dd>
                  <dd className="mt-1 text-xs text-[#64748B]">{settings.workingHours[lang]}</dd>
                </div>

                <div className="py-5">
                  <dt className="text-xs text-[#64748B]">{t.sections.contact.whatsappLabel}</dt>
                  <dd className="mt-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-green-outline inline-flex h-10 items-center rounded-lg px-5 text-xs font-medium"
                    >
                      {t.sections.contact.whatsappAction}
                    </a>
                  </dd>
                </div>
              </dl>

              {SITE_CONFIG.contact.mapEmbedUrl ? (
                <div className="mt-6 overflow-hidden rounded-xl border border-[#0B1A30]/12">
                  <iframe
                    src={SITE_CONFIG.contact.mapEmbedUrl}
                    title={t.sections.contact.mapUnavailableTitle}
                    className="h-52 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-dashed border-[#1CAADD]/45 bg-[#F6F9FC] p-4 text-xs leading-relaxed text-[#64748B]">
                  <p className="font-medium text-[#1B3660]">
                    {t.sections.contact.mapUnavailableTitle}
                  </p>
                  <p className="mt-1">{t.sections.contact.mapUnavailableText}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <RecruitmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
