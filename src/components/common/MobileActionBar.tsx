import { MessageCircle, Phone } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getGeneralContactUrl } from '../../utils/whatsapp';

/**
 * Persistent mobile call/WhatsApp bar. Desktop keeps the floating WhatsApp button.
 */
export function MobileActionBar() {
  const { lang, t } = useLanguage();
  const { settings } = useDatabase();
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#F6F9FC]/15 bg-[#0B1A30]/97 backdrop-blur-md sm:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2 px-3 py-2">
        <a
          href={`tel:${settings.phoneDisplay}`}
          className="pressable inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#F6F9FC]/30 text-sm font-medium text-[#F6F9FC] hover:border-[#1CAADD]"
        >
          <Phone className="h-4 w-4 text-[#1CAADD]" strokeWidth={1.75} />
          <span>{t.actions.call}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#F6F9FC] text-sm font-semibold text-[#0B1A30] transition-colors hover:bg-[#FFFFFF]"
        >
          <MessageCircle className="h-4 w-4 text-[#0B1A30]" strokeWidth={1.9} />
          <span>{t.actions.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
