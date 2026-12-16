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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#F7F5F0]/15 bg-[#174C3C]/97 backdrop-blur-md sm:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2 px-3 py-2">
        <a
          href={`tel:${settings.phoneDisplay}`}
          className="pressable inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#F7F5F0]/30 text-sm font-medium text-[#F7F5F0] hover:border-[#C5A46D]"
        >
          <Phone className="h-4 w-4 text-[#C5A46D]" strokeWidth={1.75} />
          <span>{t.actions.call}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#F7F5F0] text-sm font-semibold text-[#174C3C] transition-colors hover:bg-[#FFFFFF]"
        >
          <MessageCircle className="h-4 w-4 text-[#174C3C]" strokeWidth={1.9} />
          <span>{t.actions.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
