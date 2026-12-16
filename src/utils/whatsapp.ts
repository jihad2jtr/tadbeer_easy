import { SITE_CONFIG, type Language } from '../config/site';
import { phoneToWhatsappDigits } from '../db/localDatabase';

function resolveDigits(phoneOverride?: string): string {
  if (phoneOverride && phoneOverride.trim()) {
    return phoneToWhatsappDigits(phoneOverride);
  }
  return SITE_CONFIG.contact.whatsappDigits;
}

export function buildWhatsappUrl(message: string, phoneOverride?: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${resolveDigits(phoneOverride)}?text=${encoded}`;
}

export function getWorkerInquiryUrl(
  workerCode: string,
  lang: Language,
  phoneOverride?: string
): string {
  const msg =
    lang === 'ar'
      ? `مرحباً، أرغب بالاستفسار عن العاملة رقم ${workerCode}.`
      : `Hello, I would like to inquire about worker ID ${workerCode}.`;
  return buildWhatsappUrl(msg, phoneOverride);
}

export function getRecruitmentInquiryUrl(
  serviceName?: string,
  lang: Language = 'ar',
  phoneOverride?: string
): string {
  if (serviceName) {
    const msg =
      lang === 'ar'
        ? `مرحباً، أرغب بمعرفة تفاصيل خدمة (${serviceName}) لدى تدبير إيزي.`
        : `Hello, I would like to know more about the (${serviceName}) service at Tadbeer Easy.`;
    return buildWhatsappUrl(msg, phoneOverride);
  }
  const msg =
    lang === 'ar'
      ? 'مرحباً، أرغب بمعرفة تفاصيل خدمات الاستقدام لدى تدبير إيزي.'
      : 'Hello, I would like to learn about the recruitment services at Tadbeer Easy.';
  return buildWhatsappUrl(msg, phoneOverride);
}

export function getGeneralContactUrl(lang: Language, phoneOverride?: string): string {
  const msg =
    lang === 'ar'
      ? 'مرحباً، أرغب بالتواصل مع مكتب تدبير إيزي.'
      : 'Hello, I would like to get in touch with Tadbeer Easy office.';
  return buildWhatsappUrl(msg, phoneOverride);
}

export function getRequestSummaryWhatsappUrl(data: {
  fullName: string;
  phone: string;
  email?: string;
  serviceLabel: string;
  preferredNationality?: string;
  notes?: string;
  referenceId?: string;
  lang: Language;
  phoneOverride?: string;
}): string {
  const lines =
    data.lang === 'ar'
      ? [
          'مرحباً، أرغب بتقديم طلب استقدام عبر مكتب تدبير إيزي:',
          data.referenceId ? `رقم الطلب: ${data.referenceId}` : '',
          `الاسم: ${data.fullName}`,
          `رقم الهاتف: ${data.phone}`,
          data.email ? `البريد الإلكتروني: ${data.email}` : '',
          `نوع الخدمة: ${data.serviceLabel}`,
          data.preferredNationality ? `الجنسية المفضلة: ${data.preferredNationality}` : '',
          data.notes ? `ملاحظات: ${data.notes}` : '',
        ]
      : [
          'Hello, I would like to submit a recruitment inquiry to Tadbeer Easy:',
          data.referenceId ? `Request ID: ${data.referenceId}` : '',
          `Name: ${data.fullName}`,
          `Phone: ${data.phone}`,
          data.email ? `Email: ${data.email}` : '',
          `Service: ${data.serviceLabel}`,
          data.preferredNationality ? `Preferred Nationality: ${data.preferredNationality}` : '',
          data.notes ? `Notes: ${data.notes}` : '',
        ];

  return buildWhatsappUrl(lines.filter(Boolean).join('\n'), data.phoneOverride);
}
