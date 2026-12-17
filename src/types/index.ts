import type { LocalizedText } from '../config/site';

export type WorkerSpecialty =
  | 'housekeeper'
  | 'nanny'
  | 'babysitter'
  | 'cook'
  | 'home_care';

export type WorkerAvailability = 'available' | 'unavailable';

export interface WorkerProfile {
  id: string;
  code: string;
  name: LocalizedText;
  nationality: LocalizedText;
  nationalityKey: string;
  age: number;
  experienceYears: number;
  languages: string[];
  languageLabels: LocalizedText[];
  specialty: WorkerSpecialty;
  specialtyLabel: LocalizedText;
  skills: LocalizedText[];
  availability: WorkerAvailability;
  image: string;
  summary: LocalizedText;
  isVisible?: boolean;
  isDemoProfile?: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  icon: 'home' | 'baby' | 'heart' | 'chef' | 'sparkles';
  title: LocalizedText;
  shortDescription: LocalizedText;
  details: LocalizedText;
  highlights: LocalizedText[];
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
