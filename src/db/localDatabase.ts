import { SITE_CONFIG, type LocalizedText } from '../config/site';
import { SERVICES_DATA } from '../data/services';
import { LIVE_WORKERS, SAMPLE_WORKERS } from '../data/workers';
import type { ServiceItem, WorkerProfile } from '../types';

export type RequestStatus = 'new' | 'contacted' | 'closed';

export interface StoredRequest {
  id: string;
  referenceId: string;
  fullName: string;
  phone: string;
  email?: string;
  serviceId: string;
  serviceLabel: string;
  preferredNationality?: string;
  notes?: string;
  language: 'ar' | 'en';
  status: RequestStatus;
  createdAt: string;
}

export interface OfficeSettings {
  phoneDisplay: string;
  address: LocalizedText;
  workingHours: LocalizedText;
  showWorkersPage: boolean;
  showOfficeImage: boolean;
  showContactForm: boolean;
  officeImage: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  linkedin: string;
}

export interface LocalDatabaseSnapshot {
  version: number;
  updatedAt: string;
  workers: WorkerProfile[];
  services: ServiceItem[];
  requests: StoredRequest[];
  settings: OfficeSettings;
}

const STORAGE_KEY = 'tadbeer_easy_local_db_v1';

export function getDefaultSettings(): OfficeSettings {
  return {
    phoneDisplay: SITE_CONFIG.contact.phoneDisplay,
    address: { ...SITE_CONFIG.contact.address },
    workingHours: { ...SITE_CONFIG.contact.workingHours },
    showWorkersPage: true,
    showOfficeImage: false,
    showContactForm: false,
    officeImage: '/images/office-reception.jpg',
    instagram: SITE_CONFIG.social.instagram,
    facebook: SITE_CONFIG.social.facebook,
    tiktok: SITE_CONFIG.social.tiktok,
    linkedin: SITE_CONFIG.social.linkedin,
  };
}

export function createSeedDatabase(): LocalDatabaseSnapshot {
  const seedWorkers =
    SITE_CONFIG.features.workerProfilesMode === 'preview' ? SAMPLE_WORKERS : LIVE_WORKERS;

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    workers: seedWorkers.map((w) => ({
      ...w,
      name: { ...w.name },
      nationality: { ...w.nationality },
      specialtyLabel: { ...w.specialtyLabel },
      summary: { ...w.summary },
      languages: [...w.languages],
      languageLabels: w.languageLabels.map((l) => ({ ...l })),
      skills: w.skills.map((s) => ({ ...s })),
    })),
    services: SERVICES_DATA.map((s) => ({
      ...s,
      title: { ...s.title },
      shortDescription: { ...s.shortDescription },
      details: { ...s.details },
      highlights: s.highlights.map((h) => ({ ...h })),
    })),
    requests: [],
    settings: getDefaultSettings(),
  };
}

export function loadLocalDatabase(): LocalDatabaseSnapshot {
  if (typeof window === 'undefined') {
    return createSeedDatabase();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = createSeedDatabase();
      saveLocalDatabase(seeded);
      return seeded;
    }

    const parsed = JSON.parse(raw) as Partial<LocalDatabaseSnapshot>;
    if (!Array.isArray(parsed.workers) || !Array.isArray(parsed.requests) || !parsed.settings) {
      const seeded = createSeedDatabase();
      saveLocalDatabase(seeded);
      return seeded;
    }

    const existingServices =
      Array.isArray(parsed.services) && parsed.services.length > 0 ? parsed.services : SERVICES_DATA;
    const existingIds = new Set(existingServices.map((s) => s.id));
    const mergedServices = [
      ...existingServices,
      ...SERVICES_DATA.filter((s) => !existingIds.has(s.id)),
    ];

    // In live mode, never publish sample profiles that may still sit in an old
    // localStorage snapshot. Real profiles added via /admin remain untouched.
    const isPreview = SITE_CONFIG.features.workerProfilesMode === 'preview';
    const storedWorkers = isPreview
      ? parsed.workers
      : parsed.workers.filter((w) => !w.isDemoProfile);
    const storedWorkerIds = new Set(storedWorkers.map((w) => w.id));
    const mergedWorkers = [
      ...storedWorkers,
      ...LIVE_WORKERS.filter((w) => !storedWorkerIds.has(w.id)),
    ];

    const defaults = getDefaultSettings();
    const storedPhone = parsed.settings.phoneDisplay;
    const phoneDisplay =
      !storedPhone || storedPhone === '0966666666666' ? defaults.phoneDisplay : storedPhone;

    return {
      version: 1,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
      workers: mergedWorkers,
      services: mergedServices,
      requests: parsed.requests,
      settings: {
        ...defaults,
        ...parsed.settings,
        phoneDisplay,
        showWorkersPage: parsed.settings.showWorkersPage ?? defaults.showWorkersPage,
        showOfficeImage: parsed.settings.showOfficeImage ?? defaults.showOfficeImage,
        showContactForm: parsed.settings.showContactForm ?? defaults.showContactForm,
        officeImage: parsed.settings.officeImage || defaults.officeImage,
      },
    };
  } catch {
    const seeded = createSeedDatabase();
    saveLocalDatabase(seeded);
    return seeded;
  }
}

export function saveLocalDatabase(snapshot: LocalDatabaseSnapshot): void {
  if (typeof window === 'undefined') return;
  const payload: LocalDatabaseSnapshot = {
    ...snapshot,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function phoneToWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  const normalized = digits.startsWith('00') ? digits.slice(2) : digits.replace(/^0+/, '');
  return normalized.startsWith('9710') ? `971${normalized.slice(4)}` : normalized;
}
