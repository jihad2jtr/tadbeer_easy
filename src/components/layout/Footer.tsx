import { Link } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { useDatabase } from '../../context/DatabaseContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getGeneralContactUrl } from '../../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

const linkClass =
  'link-underline text-[#D6DCD4] transition-colors duration-200 hover:text-white';

export function Footer() {
  const { t, lang } = useLanguage();
  const { settings } = useDatabase();
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  const hasSocialLinks = Boolean(
    settings.instagram || settings.facebook || settings.tiktok || settings.linkedin
  );

  return (
    <footer className="mt-24 bg-[#174C3C] text-[#E9EEE6]">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A46D]/70 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-16 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-5">
            <Link to="/" className="inline-flex rounded-md">
              <BrandLogo markSize={44} inverted />
            </Link>
            <p className="max-w-sm text-sm leading-[1.9] text-[#CFD8CE]">
              {t.footer.aboutText}
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/45 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#E4D2AF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />
              {t.brand.licenseBadge}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className={linkClass}>{t.nav.home}</Link></li>
              <li><Link to="/workers" className={linkClass}>{t.nav.workers}</Link></li>
              <li><Link to="/services" className={linkClass}>{t.nav.services}</Link></li>
              <li><Link to="/about" className={linkClass}>{t.nav.about}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#D6DCD4]">
              <li className="leading-relaxed">{settings.address[lang]}</li>
              <li>
                <a href={`tel:${settings.phoneDisplay}`} dir="ltr" className="tabular inline-block transition-colors hover:text-white">
                  {settings.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E4D2AF] transition-colors hover:text-white"
                >
                  {t.sections.contact.whatsappAction}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
                {t.footer.legalLinks}
              </h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/privacy-policy" className={linkClass}>{t.footer.privacy}</Link></li>
                <li><Link to="/terms" className={linkClass}>{t.footer.terms}</Link></li>
              </ul>
            </div>

            {hasSocialLinks && (
              <div>
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
                  {t.footer.socialTitle}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-[#D6DCD4]">
                  {settings.instagram && (
                    <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      Instagram
                    </a>
                  )}
                  {settings.facebook && (
                    <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      Facebook
                    </a>
                  )}
                  {settings.tiktok && (
                    <a href={settings.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      TikTok
                    </a>
                  )}
                  {settings.linkedin && (
                    <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 border-t border-[#F7F5F0]/12 pt-7 text-center text-xs text-[#B9C4B7]">
          <p>{t.footer.copyright(CURRENT_YEAR)}</p>
        </div>
      </div>
    </footer>
  );
}
