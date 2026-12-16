import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { NATIONALITY_OPTIONS, SPECIALTY_OPTIONS } from '../../data/workers';
import { useLanguage } from '../../i18n/LanguageContext';

export function HeroQuickSearch() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const navigate = useNavigate();

  const [specialty, setSpecialty] = useState('');
  const [nationality, setNationality] = useState('');
  const [availability, setAvailability] = useState('available');

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (specialty) params.set('specialty', specialty);
    if (nationality) params.set('nationality', nationality);
    if (availability) params.set('availability', availability);
    const qs = params.toString();
    navigate(qs ? `/workers?${qs}` : '/workers');
  }

  const selectClass =
    'select-clean h-11 w-full rounded-lg border border-[#174C3C]/12 text-sm text-[#252B29] transition-colors focus:border-[#174C3C] focus:outline-none';

  return (
    <form
      onSubmit={handleSearch}
      className="surface-card mt-8 grid w-full grid-cols-1 gap-3 rounded-xl p-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
      aria-label={isAr ? 'البحث السريع عن العاملات' : 'Quick worker search'}
    >
      <div>
        <label htmlFor="qs-spec" className="mb-1.5 block text-xs font-medium text-[#777D78]">
          {isAr ? 'التخصص المطلوب' : 'Role / Specialty'}
        </label>
        <select
          id="qs-spec"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          className={selectClass}
        >
          <option value="" className="bg-[#F7F5F0]">
            {isAr ? 'جميع التخصصات' : 'All Specialties'}
          </option>
          {SPECIALTY_OPTIONS.map((opt) => (
            <option key={opt.key} value={opt.key} className="bg-[#F7F5F0]">
              {opt[lang]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="qs-nat" className="mb-1.5 block text-xs font-medium text-[#777D78]">
          {isAr ? 'الجنسية' : 'Nationality'}
        </label>
        <select
          id="qs-nat"
          value={nationality}
          onChange={(e) => setNationality(e.target.value)}
          className={selectClass}
        >
          <option value="" className="bg-[#F7F5F0]">
            {isAr ? 'جميع الجنسيات' : 'All Nationalities'}
          </option>
          {NATIONALITY_OPTIONS.map((opt) => (
            <option key={opt.key} value={opt.key} className="bg-[#F7F5F0]">
              {opt[lang]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="qs-status" className="mb-1.5 block text-xs font-medium text-[#777D78]">
          {isAr ? 'الحالة' : 'Availability'}
        </label>
        <select
          id="qs-status"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className={selectClass}
        >
          <option value="" className="bg-[#F7F5F0]">
            {isAr ? 'الكل' : 'All'}
          </option>
          <option value="available" className="bg-[#F7F5F0]">
            {isAr ? 'متاحة الآن' : 'Available Now'}
          </option>
          <option value="unavailable" className="bg-[#F7F5F0]">
            {isAr ? 'غير متاحة' : 'Unavailable'}
          </option>
        </select>
      </div>

      <button
        type="submit"
        className="btn-purple-solid inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium cursor-pointer"
      >
        <Search className="h-4 w-4" strokeWidth={1.5} />
        <span>{isAr ? 'ابحث في الدليل' : 'Search Directory'}</span>
      </button>
    </form>
  );
}
