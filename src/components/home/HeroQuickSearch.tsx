import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { NATIONALITY_OPTIONS, SPECIALTY_OPTIONS } from '../../data/workers';
import { useLanguage } from '../../i18n/LanguageContext';
import { buildWhatsappUrl } from '../../utils/whatsapp';

export function HeroQuickSearch() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const { settings } = useDatabase();

  const [specialty, setSpecialty] = useState('');
  const [nationality, setNationality] = useState('');
  const [availability, setAvailability] = useState('available');

  function handleSendWhatsapp(e: FormEvent) {
    e.preventDefault();

    const specLabel =
      SPECIALTY_OPTIONS.find((opt) => opt.key === specialty)?.[lang] ||
      (isAr ? 'جميع التخصصات' : 'All Specialties');
    const natLabel =
      NATIONALITY_OPTIONS.find((opt) => opt.key === nationality)?.[lang] ||
      (isAr ? 'جميع الجنسيات' : 'All Nationalities');
    const statusLabel =
      availability === 'available'
        ? isAr
          ? 'متاحة الآن'
          : 'Available Now'
        : availability === 'unavailable'
          ? isAr
            ? 'غير متاحة'
            : 'Unavailable'
          : isAr
            ? 'الكل'
            : 'All';

    const message = isAr
      ? [
          'مرحباً، أرغب بطلب عاملة منزلية عبر مكتب تدبير إيزي:',
          `التخصص المطلوب: ${specLabel}`,
          `الجنسية: ${natLabel}`,
          `الحالة: ${statusLabel}`,
        ].join('\n')
      : [
          'Hello, I would like to request a domestic worker from Tadbeer Easy:',
          `Specialty: ${specLabel}`,
          `Nationality: ${natLabel}`,
          `Availability: ${statusLabel}`,
        ].join('\n');

    const url = buildWhatsappUrl(message, settings.phoneDisplay);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  const selectClass =
    'select-clean h-11 w-full rounded-lg border border-[#0B1A30]/12 text-sm text-[#1B3660] transition-colors focus:border-[#0B1A30] focus:outline-none';

  return (
    <form
      onSubmit={handleSendWhatsapp}
      className="surface-card mt-8 grid w-full grid-cols-1 gap-3 rounded-xl p-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
      aria-label={isAr ? 'طلب عاملة عبر واتساب' : 'Quick WhatsApp request'}
    >
      <div>
        <label htmlFor="qs-spec" className="mb-1.5 block text-xs font-medium text-[#64748B]">
          {isAr ? 'التخصص المطلوب' : 'Role / Specialty'}
        </label>
        <select
          id="qs-spec"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          className={selectClass}
        >
          <option value="" className="bg-[#F6F9FC]">
            {isAr ? 'جميع التخصصات' : 'All Specialties'}
          </option>
          {SPECIALTY_OPTIONS.map((opt) => (
            <option key={opt.key} value={opt.key} className="bg-[#F6F9FC]">
              {opt[lang]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="qs-nat" className="mb-1.5 block text-xs font-medium text-[#64748B]">
          {isAr ? 'الجنسية' : 'Nationality'}
        </label>
        <select
          id="qs-nat"
          value={nationality}
          onChange={(e) => setNationality(e.target.value)}
          className={selectClass}
        >
          <option value="" className="bg-[#F6F9FC]">
            {isAr ? 'جميع الجنسيات' : 'All Nationalities'}
          </option>
          {NATIONALITY_OPTIONS.map((opt) => (
            <option key={opt.key} value={opt.key} className="bg-[#F6F9FC]">
              {opt[lang]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="qs-status" className="mb-1.5 block text-xs font-medium text-[#64748B]">
          {isAr ? 'الحالة' : 'Availability'}
        </label>
        <select
          id="qs-status"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className={selectClass}
        >
          <option value="" className="bg-[#F6F9FC]">
            {isAr ? 'الكل' : 'All'}
          </option>
          <option value="available" className="bg-[#F6F9FC]">
            {isAr ? 'متاحة الآن' : 'Available Now'}
          </option>
          <option value="unavailable" className="bg-[#F6F9FC]">
            {isAr ? 'غير متاحة' : 'Unavailable'}
          </option>
        </select>
      </div>

      <button
        type="submit"
        className="pressable inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#17805A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#126848] cursor-pointer"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
        <span>{isAr ? 'ارسل الطلب عبر الواتساب' : 'Send Request via WhatsApp'}</span>
      </button>
    </form>
  );
}
