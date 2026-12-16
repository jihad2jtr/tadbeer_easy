import type { WorkerProfile } from '../types';
import { assetUrl } from '../utils/assetUrl';

/**
 * Sample/preview worker profiles for internal design review only.
 * These are NOT real individuals and are never published in 'live' mode.
 * Enable SITE_CONFIG.features.workerProfilesMode = 'preview' to display them,
 * in which case clear preview labels are shown in the UI.
 */
export const SAMPLE_WORKERS: WorkerProfile[] = [
  {
    id: 'worker-001',
    code: 'WORKER-001',
    name: {
      ar: 'نموذج ملف 001',
      en: 'Sample Profile 001',
    },
    nationality: { ar: 'الفلبين', en: 'Philippines' },
    nationalityKey: 'philippines',
    age: 31,
    experienceYears: 5,
    languages: ['en', 'ar_basic'],
    languageLabels: [
      { ar: 'الإنجليزية', en: 'English' },
      { ar: 'عربي أساسي', en: 'Basic Arabic' },
    ],
    specialty: 'nanny',
    specialtyLabel: { ar: 'مربية أطفال', en: 'Nanny' },
    skills: [
      { ar: 'رعاية الأطفال', en: 'Childcare' },
      { ar: 'تنظيم الروتين اليومي', en: 'Daily Routine' },
      { ar: 'ترتيب المنزل', en: 'Housekeeping' },
      { ar: 'كي الملابس', en: 'Ironing' },
    ],
    availability: 'available',
    image: assetUrl('/images/worker-1.webp'),
    summary: {
      ar: 'ملف تجريبي يوضح خبرة خمس سنوات في رعاية الأطفال وتنظيم شؤون المنزل اليومية والتواصل باللغة الإنجليزية.',
      en: 'Sample profile illustrating five years of experience in childcare, daily household organization, and English communication.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-002',
    code: 'WORKER-002',
    name: {
      ar: 'نموذج ملف 002',
      en: 'Sample Profile 002',
    },
    nationality: { ar: 'كينيا', en: 'Kenya' },
    nationalityKey: 'kenya',
    age: 28,
    experienceYears: 3,
    languages: ['en'],
    languageLabels: [{ ar: 'الإنجليزية', en: 'English' }],
    specialty: 'housekeeper',
    specialtyLabel: { ar: 'عاملة منزلية', en: 'Housekeeper' },
    skills: [
      { ar: 'التنظيف الشامل', en: 'Deep Cleaning' },
      { ar: 'الغسيل والكي', en: 'Laundry & Ironing' },
      { ar: 'تنظيم الغرف', en: 'Room Organization' },
    ],
    availability: 'available',
    image: assetUrl('/images/worker-2.webp'),
    summary: {
      ar: 'ملف تجريبي لعاملة منزلية ذات مهارة في التنظيف والترتيب والعناية بالملابس مع مستوى جيد في اللغة الإنجليزية.',
      en: 'Sample profile for a housekeeper skilled in cleaning, room organization, and garment care with solid English skills.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-003',
    code: 'WORKER-003',
    name: {
      ar: 'نموذج ملف 003',
      en: 'Sample Profile 003',
    },
    nationality: { ar: 'الهند', en: 'India' },
    nationalityKey: 'india',
    age: 35,
    experienceYears: 7,
    languages: ['en', 'ar_basic', 'hi'],
    languageLabels: [
      { ar: 'الإنجليزية', en: 'English' },
      { ar: 'عربي أساسي', en: 'Basic Arabic' },
      { ar: 'الهندية', en: 'Hindi' },
    ],
    specialty: 'cook',
    specialtyLabel: { ar: 'طاهية منزلية', en: 'Home Cook' },
    skills: [
      { ar: 'تحضير الوجبات العائلية', en: 'Family Meals' },
      { ar: 'مأكولات خليجية وهندية', en: 'Gulf & Indian Cuisine' },
      { ar: 'نظافة المطبخ', en: 'Kitchen Hygiene' },
    ],
    availability: 'available',
    image: assetUrl('/images/worker-3.webp'),
    summary: {
      ar: 'ملف تجريبي يوضح خبرة طويلة في تحضير الوجبات العائلية اليومية وتنظيم المطبخ والالتزام بمعايير النظافة.',
      en: 'Sample profile highlighting extensive experience preparing daily family meals and maintaining high kitchen hygiene.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-004',
    code: 'WORKER-004',
    name: {
      ar: 'نموذج ملف 004',
      en: 'Sample Profile 004',
    },
    nationality: { ar: 'الفلبين', en: 'Philippines' },
    nationalityKey: 'philippines',
    age: 29,
    experienceYears: 4,
    languages: ['en', 'tl'],
    languageLabels: [
      { ar: 'الإنجليزية', en: 'English' },
      { ar: 'التاغالوغ', en: 'Tagalog' },
    ],
    specialty: 'babysitter',
    specialtyLabel: { ar: 'جليسة أطفال', en: 'Babysitter' },
    skills: [
      { ar: 'العناية بالرضع', en: 'Infant Care' },
      { ar: 'إعداد وجبات الأطفال', en: 'Kids Meal Prep' },
      { ar: 'متابعة الأنشطة المنزلية', en: 'Playtime Supervision' },
    ],
    availability: 'available',
    image: assetUrl('/images/worker-4.webp'),
    summary: {
      ar: 'ملف تجريبي لجليسة أطفال متمرسة في العناية بالرضع والأطفال الصغار وتنظيم أوقات اللعب والنوم.',
      en: 'Sample profile for a babysitter experienced with infants and toddlers, organizing playtime and rest routines.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-005',
    code: 'WORKER-005',
    name: {
      ar: 'نموذج ملف 005',
      en: 'Sample Profile 005',
    },
    nationality: { ar: 'إندونيسيا', en: 'Indonesia' },
    nationalityKey: 'indonesia',
    age: 33,
    experienceYears: 6,
    languages: ['ar', 'en_basic', 'id'],
    languageLabels: [
      { ar: 'العربية', en: 'Arabic' },
      { ar: 'إنجليزي أساسي', en: 'Basic English' },
      { ar: 'الإندونيسية', en: 'Indonesian' },
    ],
    specialty: 'home_care',
    specialtyLabel: { ar: 'رعاية منزلية', en: 'Home Care' },
    skills: [
      { ar: 'رعاية منزلية شاملة', en: 'Full Home Care' },
      { ar: 'مساندة كبار السن', en: 'Elder Assistance' },
      { ar: 'الطهي اليومي', en: 'Daily Cooking' },
    ],
    availability: 'available',
    image: assetUrl('/images/worker-5.webp'),
    summary: {
      ar: 'ملف تجريبي يوضح خبرة ست سنوات في الرعاية المنزلية والتواصل باللغة العربية وإدارة المهام اليومية.',
      en: 'Sample profile showing six years of home care experience, Arabic communication, and daily household management.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-006',
    code: 'WORKER-006',
    name: {
      ar: 'نموذج ملف 006',
      en: 'Sample Profile 006',
    },
    nationality: { ar: 'إثيوبيا', en: 'Ethiopia' },
    nationalityKey: 'ethiopia',
    age: 30,
    experienceYears: 4,
    languages: ['ar_basic', 'am'],
    languageLabels: [
      { ar: 'عربي أساسي', en: 'Basic Arabic' },
      { ar: 'الأمهرية', en: 'Amharic' },
    ],
    specialty: 'housekeeper',
    specialtyLabel: { ar: 'عاملة منزلية', en: 'Housekeeper' },
    skills: [
      { ar: 'تنظيف يومي متقن', en: 'Daily Cleaning' },
      { ar: 'غسيل وكي', en: 'Laundry & Ironing' },
      { ar: 'ترتيب المطبخ', en: 'Kitchen Tidying' },
    ],
    availability: 'unavailable',
    image: assetUrl('/images/worker-6.webp'),
    summary: {
      ar: 'ملف تجريبي لحالة "غير متاحة حالياً" لتوضيح آلية التمييز والتصفية حسب الحالة داخل دليل العاملات.',
      en: 'Sample profile set to "Unavailable" to demonstrate clear status indicators and availability filtering in the directory.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-007',
    code: 'WORKER-007',
    name: {
      ar: 'نموذج ملف 007',
      en: 'Sample Profile 007',
    },
    nationality: { ar: 'إندونيسيا', en: 'Indonesia' },
    nationalityKey: 'indonesia',
    age: 27,
    experienceYears: 2,
    languages: ['ar_basic', 'id'],
    languageLabels: [
      { ar: 'عربي أساسي', en: 'Basic Arabic' },
      { ar: 'الإندونيسية', en: 'Indonesian' },
    ],
    specialty: 'housekeeper',
    specialtyLabel: { ar: 'عاملة منزلية', en: 'Housekeeper' },
    skills: [
      { ar: 'ترتيب الغرف', en: 'Room Tidying' },
      { ar: 'المساعدة في المطبخ', en: 'Kitchen Help' },
      { ar: 'كي الملابس', en: 'Ironing' },
    ],
    availability: 'available',
    image: assetUrl('/images/worker-5.webp'),
    summary: {
      ar: 'ملف تجريبي لعاملة منزلية بخبرة سنتين، مناسب لتجربة فلتر سنوات الخبرة والفئة العمرية.',
      en: 'Sample profile for a housekeeper with two years of experience, useful for testing experience and age filters.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-008',
    code: 'WORKER-008',
    name: {
      ar: 'نموذج ملف 008',
      en: 'Sample Profile 008',
    },
    nationality: { ar: 'كينيا', en: 'Kenya' },
    nationalityKey: 'kenya',
    age: 34,
    experienceYears: 6,
    languages: ['en', 'ar_basic'],
    languageLabels: [
      { ar: 'الإنجليزية', en: 'English' },
      { ar: 'عربي أساسي', en: 'Basic Arabic' },
    ],
    specialty: 'nanny',
    specialtyLabel: { ar: 'مربية أطفال', en: 'Nanny' },
    skills: [
      { ar: 'رعاية الأطفال', en: 'Childcare' },
      { ar: 'تنظيم الدراسة', en: 'Homework Routine' },
      { ar: 'ترتيب غرف الأطفال', en: 'Kids Room Care' },
    ],
    availability: 'available',
    image: assetUrl('/images/worker-2.webp'),
    summary: {
      ar: 'ملف تجريبي لمربية أطفال بخبرة ست سنوات، مع إتقان اللغة الإنجليزية ومساعدة الأطفال في روتينهم اليومي.',
      en: 'Sample profile for a nanny with six years of experience, fluent in English and supportive of children’s routines.',
    },
    isDemoProfile: true,
  },
  {
    id: 'worker-009',
    code: 'WORKER-009',
    name: {
      ar: 'نموذج ملف 009',
      en: 'Sample Profile 009',
    },
    nationality: { ar: 'الهند', en: 'India' },
    nationalityKey: 'india',
    age: 38,
    experienceYears: 8,
    languages: ['ar', 'en', 'hi'],
    languageLabels: [
      { ar: 'العربية', en: 'Arabic' },
      { ar: 'الإنجليزية', en: 'English' },
      { ar: 'الهندية', en: 'Hindi' },
    ],
    specialty: 'home_care',
    specialtyLabel: { ar: 'رعاية منزلية', en: 'Home Care' },
    skills: [
      { ar: 'إدارة شؤون المنزل', en: 'Home Management' },
      { ar: 'طهي متنوع', en: 'Versatile Cooking' },
      { ar: 'مساندة كبار السن', en: 'Elder Support' },
    ],
    availability: 'unavailable',
    image: assetUrl('/images/worker-3.webp'),
    summary: {
      ar: 'ملف تجريبي يوضح خبرة واسعة في الرعاية المنزلية والطهي والتواصل باللغتين العربية والإنجليزية.',
      en: 'Sample profile highlighting broad experience in home care, cooking, and bilingual Arabic-English communication.',
    },
    isDemoProfile: true,
  },
];

/**
 * Verified, real worker profiles.
 *
 * Leave this array empty and manage profiles from /admin instead (stored in the
 * local database). If you prefer to ship profiles with the build, add real
 * entries here using the WorkerProfile shape below — no fictional individuals.
 *
 * Example entry (replace with real, consented data):
 * {
 *   id: 'candidate-014',
 *   code: 'TBE-014',
 *   name: { ar: 'ماريا', en: 'Maria' },
 *   nationality: { ar: 'الفلبين', en: 'Philippines' },
 *   nationalityKey: 'philippines',
 *   age: 32,
 *   experienceYears: 5,
 *   languages: ['en', 'ar_basic'],
 *   languageLabels: [
 *     { ar: 'الإنجليزية', en: 'English' },
 *     { ar: 'عربي أساسي', en: 'Basic Arabic' },
 *   ],
 *   specialty: 'nanny',
 *   specialtyLabel: { ar: 'مربية أطفال', en: 'Nanny' },
 *   skills: [{ ar: 'رعاية الأطفال', en: 'Childcare' }],
 *   availability: 'available',
 *   image: '/images/worker-1.webp',
 *   summary: { ar: '...', en: '...' },
 * }
 */
export const LIVE_WORKERS: WorkerProfile[] = [];

export const NATIONALITY_OPTIONS = [
  { key: 'philippines', ar: 'الفلبين', en: 'Philippines' },
  { key: 'indonesia', ar: 'إندونيسيا', en: 'Indonesia' },
  { key: 'kenya', ar: 'كينيا', en: 'Kenya' },
  { key: 'india', ar: 'الهند', en: 'India' },
  { key: 'ethiopia', ar: 'إثيوبيا', en: 'Ethiopia' },
];

export const LANGUAGE_FILTER_OPTIONS = [
  { key: 'ar', ar: 'العربية', en: 'Arabic' },
  { key: 'ar_basic', ar: 'عربي أساسي', en: 'Basic Arabic' },
  { key: 'en', ar: 'الإنجليزية', en: 'English' },
  { key: 'hi', ar: 'الهندية', en: 'Hindi' },
  { key: 'tl', ar: 'التاغالوغ', en: 'Tagalog' },
  { key: 'id', ar: 'الإندونيسية', en: 'Indonesian' },
  { key: 'am', ar: 'الأمهرية', en: 'Amharic' },
];

export const SPECIALTY_OPTIONS = [
  { key: 'housekeeper', ar: 'عاملة منزلية', en: 'Housekeeper' },
  { key: 'nanny', ar: 'مربية أطفال', en: 'Nanny' },
  { key: 'babysitter', ar: 'جليسة أطفال', en: 'Babysitter' },
  { key: 'cook', ar: 'طاهية منزلية', en: 'Home Cook' },
  { key: 'home_care', ar: 'رعاية منزلية', en: 'Home Care' },
];
