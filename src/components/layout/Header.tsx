import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useDatabase } from '../../context/DatabaseContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getGeneralContactUrl } from '../../utils/whatsapp';

const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;

export function Header() {
  const { t, lang, toggleLanguage } = useLanguage();
  const { settings } = useDatabase();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/workers', label: t.nav.workers },
    { to: '/services', label: t.nav.services },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-[#174C3C]/12 bg-[#F7F5F0]/92 shadow-[0_10px_30px_-24px_rgba(23,76,60,0.45)] backdrop-blur-md'
          : 'border-transparent bg-[#F7F5F0]'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center rounded-md focus:outline-none"
          aria-label={lang === 'ar' ? 'تدبير إيزي — الصفحة الرئيسية' : 'Tadbeer Easy — Home'}
        >
          <BrandLogo markSize={38} />
        </Link>

        {/* Calm horizontal navigation with a champagne indicator */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-2 text-[13.5px] transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#174C3C]'
                    : 'font-normal text-[#5F6660] hover:text-[#174C3C]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.23, 1, 0.32, 1] }
                      }
                      className="absolute inset-x-0 -bottom-[3px] h-[2px] rounded-full bg-[#C5A46D]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLanguage}
            className="pressable h-9 rounded-md border border-[#174C3C]/15 px-3 text-[11px] font-semibold tracking-[0.08em] text-[#174C3C] hover:border-[#174C3C]/40 hover:bg-[#EAF0EB] cursor-pointer"
            aria-label={lang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
          >
            {t.switchLabel}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-purple-solid hidden h-10 items-center rounded-md px-5 text-[13px] font-medium sm:inline-flex"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="pressable inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#174C3C]/15 text-[#174C3C] hover:bg-[#EAF0EB] lg:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {mobileOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.6} />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: DRAWER_EASE }}
            className="border-t border-[#174C3C]/10 bg-[#F7F5F0] px-5 pb-6 pt-2 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#174C3C]/10" aria-label="Mobile Navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-3.5 text-sm transition-colors duration-150 ${
                      isActive ? 'font-semibold text-[#174C3C]' : 'text-[#5F6660] hover:text-[#174C3C]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-purple-solid mt-5 flex h-11 w-full items-center justify-center rounded-md text-sm font-medium"
            >
              {t.nav.cta}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
