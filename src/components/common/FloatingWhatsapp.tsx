import { MessageCircle } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getGeneralContactUrl } from '../../utils/whatsapp';

export function FloatingWhatsapp() {
  const { lang } = useLanguage();
  const { settings } = useDatabase();
  const whatsappUrl = getGeneralContactUrl(lang, settings.phoneDisplay);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
      className="pressable fixed bottom-6 end-6 z-40 hidden h-11 items-center gap-2 rounded-full border border-[#C5A46D]/35 bg-[#174C3C] px-4 text-xs font-semibold text-[#FFFFFF] shadow-[0_16px_34px_-18px_rgba(23,76,60,0.75)] transition-colors hover:bg-[#123A2D] sm:inline-flex"
    >
      <MessageCircle className="h-4 w-4 text-[#FFFFFF]" strokeWidth={2} />
      <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
    </a>
  );
}
