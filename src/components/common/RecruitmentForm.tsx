import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { useDatabase } from '../../context/DatabaseContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getRequestSummaryWhatsappUrl } from '../../utils/whatsapp';

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  serviceType?: string;
}

export function RecruitmentForm() {
  const { lang, t } = useLanguage();
  const { services, settings, addRequest } = useDatabase();
  const shouldReduceMotion = useReducedMotion();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [preferredNationality, setPreferredNationality] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [cooldownUntil, setCooldownUntil] = useState<number>(0);
  const [cooldownMsg, setCooldownMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [preparedRequest, setPreparedRequest] = useState<{
    referenceId: string;
    whatsappUrl: string;
    summaryText: string;
  } | null>(null);

  function validate(): boolean {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = t.form.validation.nameRequired;
    }

    const digits = phone.replace(/\D/g, '');
    if (!digits) {
      nextErrors.phone = t.form.validation.phoneRequired;
    } else if (digits.length < 8 || digits.length > 15) {
      nextErrors.phone = t.form.validation.phoneInvalid;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.form.validation.emailInvalid;
    }

    if (!serviceType) {
      nextErrors.serviceType = t.form.validation.serviceRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setCooldownMsg(null);
    setCopied(false);

    if (Date.now() < cooldownUntil) {
      setCooldownMsg(t.form.validation.duplicateCooldown);
      return;
    }

    if (!validate()) return;

    const selectedService = services.find((s) => s.id === serviceType);
    const serviceLabel = selectedService ? selectedService.title[lang] : serviceType;

    const saved = addRequest({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      serviceId: serviceType,
      serviceLabel,
      preferredNationality: preferredNationality.trim() || undefined,
      notes: notes.trim() || undefined,
      language: lang,
    });

    const payload = {
      fullName: saved.fullName,
      phone: saved.phone,
      email: saved.email,
      serviceLabel: saved.serviceLabel,
      preferredNationality: saved.preferredNationality,
      notes: saved.notes,
      referenceId: saved.referenceId,
      lang,
      phoneOverride: settings.phoneDisplay,
    };

    const whatsappUrl = getRequestSummaryWhatsappUrl(payload);

    const summaryText = (
      lang === 'ar'
        ? [
            `طلب استقدام - تدبير إيزي`,
            `رقم الطلب: ${saved.referenceId}`,
            `الاسم: ${payload.fullName}`,
            `رقم الهاتف: ${payload.phone}`,
            payload.email ? `البريد الإلكتروني: ${payload.email}` : '',
            `نوع الخدمة: ${payload.serviceLabel}`,
            payload.preferredNationality ? `الجنسية المفضلة: ${payload.preferredNationality}` : '',
            payload.notes ? `ملاحظات: ${payload.notes}` : '',
          ]
        : [
            `Recruitment Request - Tadbeer Easy`,
            `Request ID: ${saved.referenceId}`,
            `Name: ${payload.fullName}`,
            `Phone: ${payload.phone}`,
            payload.email ? `Email: ${payload.email}` : '',
            `Service: ${payload.serviceLabel}`,
            payload.preferredNationality ? `Preferred Nationality: ${payload.preferredNationality}` : '',
            payload.notes ? `Notes: ${payload.notes}` : '',
          ]
    )
      .filter(Boolean)
      .join('\n');

    setPreparedRequest({ referenceId: saved.referenceId, whatsappUrl, summaryText });
    setCooldownUntil(Date.now() + 4000);
    setFullName('');
    setPhone('');
    setEmail('');
    setServiceType('');
    setPreferredNationality('');
    setNotes('');
  }

  async function handleCopy() {
    if (!preparedRequest) return;
    try {
      await navigator.clipboard.writeText(preparedRequest.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const inputBase =
    'w-full rounded-xl border bg-[#F7F5F0] px-4 py-3 text-sm text-[#252B29] placeholder-[#777D78] transition-colors focus:border-[#174C3C] focus:outline-none';

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8">
      <h3 className="text-xl font-semibold text-[#252B29]">{t.form.title}</h3>
      <p className="mt-1.5 text-sm text-[#777D78]">{t.form.subtitle}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="req-name" className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
              {t.form.fullName} *
            </label>
            <input
              id="req-name"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
              }}
              placeholder={t.form.fullNamePlaceholder}
              className={`${inputBase} ${errors.fullName ? 'border-rose-400/70' : 'border-[#174C3C]/12'}`}
              required
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-[#9A3B34]">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="req-phone" className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
              {t.form.phone} *
            </label>
            <input
              id="req-phone"
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
              }}
              placeholder={t.form.phonePlaceholder}
              className={`${inputBase} text-left ${errors.phone ? 'border-rose-400/70' : 'border-[#174C3C]/12'}`}
              required
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-[#9A3B34]">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="req-email" className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
              {t.form.email}
            </label>
            <input
              id="req-email"
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
              }}
              placeholder={t.form.emailPlaceholder}
              className={`${inputBase} text-left ${errors.email ? 'border-rose-400/70' : 'border-[#174C3C]/12'}`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[#9A3B34]">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="req-service" className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
              {t.form.serviceType} *
            </label>
            <select
              id="req-service"
              value={serviceType}
              onChange={(e) => {
                setServiceType(e.target.value);
                if (errors.serviceType) setErrors((p) => ({ ...p, serviceType: undefined }));
              }}
              className={`${inputBase} select-clean ${errors.serviceType ? 'border-rose-400/70' : 'border-[#174C3C]/12'}`}
              required
            >
              <option value="" className="bg-[#F7F5F0]">
                {t.form.selectService}
              </option>
              {services.map((service) => (
                <option key={service.id} value={service.id} className="bg-[#F7F5F0]">
                  {service.title[lang]}
                </option>
              ))}
            </select>
            {errors.serviceType && (
              <p className="mt-1 text-xs text-[#9A3B34]">{errors.serviceType}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="req-nat" className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
            {t.form.preferredNationality}
          </label>
          <input
            id="req-nat"
            type="text"
            value={preferredNationality}
            onChange={(e) => setPreferredNationality(e.target.value)}
            placeholder={t.form.nationalityPlaceholder}
            className={`${inputBase} border-[#174C3C]/12`}
          />
        </div>

        <div>
          <label htmlFor="req-notes" className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
            {t.form.notes}
          </label>
          <textarea
            id="req-notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.form.notesPlaceholder}
            className={`${inputBase} resize-none border-[#174C3C]/12`}
          />
        </div>

        {cooldownMsg && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-400/40 bg-amber-400/10 p-3.5 text-xs text-amber-100">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p>{cooldownMsg}</p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {preparedRequest && (
            <motion.div
              key={preparedRequest.referenceId}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="rounded-xl border border-[#174C3C]/45 bg-[#174C3C]/10 p-4 text-sm"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#174C3C]" strokeWidth={1.5} />
                <div className="w-full space-y-3">
                  <div>
                    <p className="font-semibold text-[#252B29]">
                      {t.form.readyTitle} (<span className="tabular">{preparedRequest.referenceId}</span>)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#EAF0EB]">
                      {lang === 'ar'
                        ? 'تم حفظ طلبك في قاعدة البيانات المحلية بنجاح. يمكنك أيضاً إرساله مباشرة عبر واتساب.'
                        : 'Your request has been saved to the local database. You can also send it directly via WhatsApp.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={preparedRequest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-green-outline inline-flex h-10 items-center justify-center gap-2 rounded-lg px-5 text-xs font-medium"
                    >
                      <MessageCircle className="h-4 w-4 text-[#174C3C]" strokeWidth={1.5} />
                      <span>{t.form.whatsappDirectBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="pressable inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#174C3C]/20 bg-[#F7F5F0]/70 px-4 text-xs font-medium text-[#252B29] hover:border-[#174C3C]/60 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#174C3C]" strokeWidth={1.5} />
                          <span>{t.form.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#174C3C]" strokeWidth={1.5} />
                          <span>{t.form.copyBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          className="btn-purple-solid inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t.form.submitBtn}</span>
        </button>
      </form>
    </div>
  );
}
