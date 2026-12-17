import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Inbox,
  Info,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { useDatabase } from '../context/DatabaseContext';
import {
  LANGUAGE_FILTER_OPTIONS,
  NATIONALITY_OPTIONS,
  SPECIALTY_OPTIONS,
} from '../data/workers';
import type { RequestStatus } from '../db/localDatabase';
import { useLanguage } from '../i18n/LanguageContext';
import type { WorkerAvailability, WorkerProfile, WorkerSpecialty } from '../types';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { assetUrl } from '../utils/assetUrl';

const ADMIN_SESSION_KEY = 'tadbeer_easy_admin_auth';
const ADMIN_PASS_CODE = 'jihad1994';

type TabKey = 'workers' | 'requests' | 'settings';

const PRESET_IMAGES = [
  assetUrl('/images/worker-1.webp'),
  assetUrl('/images/worker-2.webp'),
  assetUrl('/images/worker-3.webp'),
  assetUrl('/images/worker-4.webp'),
  assetUrl('/images/worker-5.webp'),
  assetUrl('/images/worker-6.webp'),
];

interface WorkerFormState {
  code: string;
  nameAr: string;
  nameEn: string;
  nationalityKey: string;
  age: string;
  experienceYears: string;
  specialty: WorkerSpecialty;
  languages: string[];
  skillsTextAr: string;
  skillsTextEn: string;
  availability: WorkerAvailability;
  image: string;
  summaryAr: string;
  summaryEn: string;
  isVisible: boolean;
  isDemoProfile: boolean;
}

function emptyWorkerForm(nextIndex: number): WorkerFormState {
  const padded = String(nextIndex).padStart(3, '0');
  return {
    code: `WORKER-${padded}`,
    nameAr: '',
    nameEn: '',
    nationalityKey: 'philippines',
    age: '30',
    experienceYears: '3',
    specialty: 'housekeeper',
    languages: ['en'],
    skillsTextAr: 'تنظيف يومي، غسيل وكي',
    skillsTextEn: 'Daily cleaning, Laundry & ironing',
    availability: 'available',
    image: PRESET_IMAGES[0],
    summaryAr: '',
    summaryEn: '',
    isVisible: true,
    isDemoProfile: false,
  };
}

export function AdminPage() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const shouldReduceMotion = useReducedMotion();
  const {
    workers,
    requests,
    settings,
    addWorker,
    updateWorker,
    deleteWorker,
    toggleWorkerStatus,
    updateRequestStatus,
    deleteRequest,
    updateSettings,
    exportDatabase,
    importDatabase,
    resetDatabase,
  } = useDatabase();

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<TabKey>('workers');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<WorkerFormState>(() => emptyWorkerForm(workers.length + 1));
  const [toast, setToast] = useState<string | null>(null);

  // Settings draft state
  const [settingsDraft, setSettingsDraft] = useState(settings);
  const importRef = useRef<HTMLInputElement>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  function openAddWorker() {
    setEditingId(null);
    setForm(emptyWorkerForm(workers.length + 1));
    setModalOpen(true);
  }

  function openEditWorker(w: WorkerProfile) {
    setEditingId(w.id);
    setForm({
      code: w.code,
      nameAr: w.name.ar,
      nameEn: w.name.en,
      nationalityKey: w.nationalityKey,
      age: String(w.age),
      experienceYears: String(w.experienceYears),
      specialty: w.specialty,
      languages: w.languages,
      skillsTextAr: w.skills.map((s) => s.ar).join('، '),
      skillsTextEn: w.skills.map((s) => s.en).join(', '),
      availability: w.availability,
      image: w.image,
      summaryAr: w.summary.ar,
      summaryEn: w.summary.en,
      isVisible: w.isVisible !== false,
      isDemoProfile: Boolean(w.isDemoProfile),
    });
    setModalOpen(true);
  }

  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast(isAr ? 'يرجى اختيار ملف صورة فقط.' : 'Please select an image file only.');
      return;
    }
    if (file.size > 1_500_000) {
      showToast(
        isAr
          ? 'حجم الصورة كبير للتخزين المحلي (الحد الأقصى 1.5MB).'
          : 'Image too large for localStorage (max 1.5MB).'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  }

  function handleOfficeImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast(isAr ? 'يرجى اختيار ملف صورة فقط.' : 'Please select an image file only.');
      return;
    }
    if (file.size > 1_500_000) {
      showToast(
        isAr
          ? 'حجم الصورة كبير للتخزين المحلي (الحد الأقصى 1.5MB).'
          : 'Image too large for localStorage (max 1.5MB).'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSettingsDraft((prev) => ({ ...prev, officeImage: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  }

  function toggleLangOption(key: string) {
    setForm((prev) => ({
      ...prev,
      languages: prev.languages.includes(key)
        ? prev.languages.filter((l) => l !== key)
        : [...prev.languages, key],
    }));
  }

  function handleSaveWorker(e: FormEvent) {
    e.preventDefault();
    if (!form.code.trim() || (!form.nameAr.trim() && !form.nameEn.trim())) {
      showToast(isAr ? 'يرجى إدخال الرقم التعريفي والاسم.' : 'Please enter worker ID and name.');
      return;
    }

    const natObj = NATIONALITY_OPTIONS.find((n) => n.key === form.nationalityKey) || NATIONALITY_OPTIONS[0];
    const specObj = SPECIALTY_OPTIONS.find((s) => s.key === form.specialty) || SPECIALTY_OPTIONS[0];
    const langLabels = form.languages
      .map((k) => LANGUAGE_FILTER_OPTIONS.find((opt) => opt.key === k))
      .filter((x): x is { key: string; ar: string; en: string } => Boolean(x))
      .map((x) => ({ ar: x.ar, en: x.en }));

    const skillsAr = form.skillsTextAr
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const skillsEn = form.skillsTextEn
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const maxLen = Math.max(skillsAr.length, skillsEn.length, 1);
    const skills = Array.from({ length: maxLen }, (_, idx) => ({
      ar: skillsAr[idx] || skillsEn[idx] || '',
      en: skillsEn[idx] || skillsAr[idx] || '',
    })).filter((s) => s.ar || s.en);

    const payload: Omit<WorkerProfile, 'id'> = {
      code: form.code.trim().toUpperCase(),
      name: {
        ar: form.nameAr.trim() || form.nameEn.trim(),
        en: form.nameEn.trim() || form.nameAr.trim(),
      },
      nationalityKey: natObj.key,
      nationality: { ar: natObj.ar, en: natObj.en },
      age: Math.max(18, Math.min(65, Number(form.age) || 30)),
      experienceYears: Math.max(0, Math.min(40, Number(form.experienceYears) || 0)),
      specialty: form.specialty,
      specialtyLabel: { ar: specObj.ar, en: specObj.en },
      languages: form.languages.length > 0 ? form.languages : ['en'],
      languageLabels: langLabels.length > 0 ? langLabels : [{ ar: 'الإنجليزية', en: 'English' }],
      skills,
      availability: form.availability,
      image: form.image || PRESET_IMAGES[0],
      summary: {
        ar: form.summaryAr.trim() || form.summaryEn.trim(),
        en: form.summaryEn.trim() || form.summaryAr.trim(),
      },
      isVisible: form.isVisible,
      isDemoProfile: form.isDemoProfile,
    };

    if (editingId) {
      updateWorker(editingId, payload);
      showToast(isAr ? 'تم تحديث بيانات العاملة.' : 'Worker profile updated.');
    } else {
      addWorker(payload);
      showToast(isAr ? 'تمت إضافة العاملة إلى قاعدة البيانات المحلية.' : 'Worker added to local database.');
    }

    setModalOpen(false);
  }

  function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    updateSettings(settingsDraft);
    showToast(
      isAr
        ? 'تم حفظ إعدادات المكتب وتحديث كامل الموقع.'
        : 'Office settings saved and applied across the site.'
    );
  }

  function handleExport() {
    const json = exportDatabase();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tadbeer-easy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(isAr ? 'تم تنزيل نسخة احتياطية JSON.' : 'JSON backup downloaded.');
  }

  function handleImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importDatabase(reader.result);
        if (res.ok) {
          showToast(isAr ? 'تم استيراد قاعدة البيانات بنجاح.' : 'Database imported successfully.');
        } else {
          showToast(isAr ? 'ملف النسخة الاحتياطية غير صالح.' : 'Invalid backup file.');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function handleReset() {
    const confirmed = window.confirm(
      isAr
        ? 'هل تريد إعادة ضبط قاعدة البيانات المحلية إلى البيانات الافتراضية؟ سيتم مسح الطلبات والتعديلات الحالية.'
        : 'Reset local database to default sample data? Current requests and edits will be cleared.'
    );
    if (!confirmed) return;
    resetDatabase();
    showToast(isAr ? 'تمت إعادة الضبط للبيانات الافتراضية.' : 'Local database reset to defaults.');
  }

  const inputClass =
    'w-full rounded-xl border border-[#0B1A30]/12 bg-[#F6F9FC] px-3.5 py-2.5 text-sm text-[#1B3660] placeholder-[#64748B] focus:border-[#0B1A30] focus:outline-none';

  const statusLabels: Record<RequestStatus, { ar: string; en: string; cls: string }> = {
    new: {
      ar: 'جديد',
      en: 'New',
      cls: 'border-[#0B1A30]/45 bg-[#EAF1FA] text-[#0B1A30]',
    },
    contacted: {
      ar: 'تم التواصل',
      en: 'Contacted',
      cls: 'border-amber-400/45 bg-amber-400/15 text-amber-200',
    },
    closed: {
      ar: 'مغلق',
      en: 'Closed',
      cls: 'border-[#0B1A30]/45 bg-[#0B1A30]/15 text-[#0B1A30]',
    },
  };

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (passwordInput === ADMIN_PASS_CODE) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      setIsUnlocked(true);
      setAuthError('');
      setPasswordInput('');
      return;
    }
    setAuthError(isAr ? 'كلمة المرور غير صحيحة' : 'Incorrect password');
  }

  function handleLogout() {
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setIsUnlocked(false);
    setPasswordInput('');
    setAuthError('');
  }

  if (!isUnlocked) {
    return (
      <>
        <SeoHead
          title={isAr ? 'تسجيل دخول الإدارة | تدبير إيزي' : 'Admin Login | Tadbeer Easy'}
          description={isAr ? 'صفحة دخول لوحة الإدارة' : 'Admin dashboard login'}
          noindex
        />
        <section className="flex min-h-[72vh] items-center justify-center px-4 py-16">
          <div className="surface-card w-full max-w-md rounded-2xl p-7 sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1A30] text-[#7FD3F0]">
              <Lock className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <h1 className="mt-5 text-center text-xl font-bold text-[#0B1A30]">
              {isAr ? 'لوحة الإدارة محمية' : 'Protected Admin Panel'}
            </h1>
            <p className="mt-1.5 text-center text-xs leading-relaxed text-[#64748B]">
              {isAr
                ? 'أدخل كلمة المرور للوصول إلى إدارة العاملات والطلبات وإعدادات الموقع.'
                : 'Enter the password to access workers, requests, and site settings.'}
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    autoFocus
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    placeholder="••••••••"
                    className={`${inputClass} pe-10`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute inset-y-0 end-0 flex items-center px-3 text-[#64748B] hover:text-[#0B1A30] cursor-pointer"
                    aria-label={showPassword ? (isAr ? 'إخفاء' : 'Hide') : isAr ? 'إظهار' : 'Show'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {authError && (
                  <p className="mt-2 text-xs font-medium text-[#9A3B34]">{authError}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn-purple-solid inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <Lock className="h-4 w-4" />
                <span>{isAr ? 'دخول' : 'Unlock Dashboard'}</span>
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={isAr ? 'لوحة الإدارة المحلية | تدبير إيزي' : 'Local Admin Dashboard | Tadbeer Easy'}
        description={isAr ? 'إدارة قاعدة البيانات المحلية لمكتب تدبير إيزي' : 'Manage Tadbeer Easy local browser database'}
        noindex
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0B1A30]/40 bg-[#0B1A30]/10 px-3.5 py-1 text-xs font-semibold text-[#0B1A30]">
                <Database className="h-3.5 w-3.5 text-[#0B1A30]" />
                <span>{isAr ? 'قاعدة بيانات محلية (localStorage)' : 'Local Database (localStorage)'}</span>
              </div>
              <h1 className="mt-3 text-2xl font-semibold text-[#1B3660] sm:text-3xl">
                {isAr ? 'لوحة الإدارة المحلية' : 'Local Admin Dashboard'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#0B1A30]/20 bg-[#FFFFFF] px-4 text-xs font-semibold text-[#1B3660] hover:border-[#0B1A30]/60 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#1CAADD]" />
                <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
              </button>
              <button
                type="button"
                onClick={() => importRef.current?.click()}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#0B1A30]/20 bg-[#FFFFFF] px-4 text-xs font-semibold text-[#1B3660] hover:border-[#0B1A30]/60 cursor-pointer"
              >
                <Upload className="h-4 w-4 text-[#0B1A30]" />
                <span>{isAr ? 'استيراد JSON' : 'Import JSON'}</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#9A3B34]/30 bg-[#FFFFFF] px-4 text-xs font-semibold text-[#9A3B34] hover:bg-[#9A3B34]/5 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>{isAr ? 'قفل اللوحة' : 'Lock'}</span>
              </button>
              <input ref={importRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </div>
          </div>

          {/* Local Storage Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#0B1A30]/35 bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#475569]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1A30]" />
            <p>
              {isAr
                ? 'جميع التغييرات والطلبات تُحفظ فعلياً في قاعدة البيانات المحلية داخل هذا المتصفح (localStorage) وتنعكس فوراً على كامل الموقع دون الحاجة لأي خادم. لنقل البيانات إلى جهاز آخر استخدم زر التصدير والاستيراد JSON.'
                : 'All edits and requests are persisted in your browser’s local database (localStorage) and update the site immediately with zero backend required. Use Export/Import JSON to back up or transfer data between devices.'}
            </p>
          </div>

          {/* Toast */}
          {toast && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#0B1A30]/30 bg-[#EAF1FA] px-4 py-3 text-sm font-medium text-[#0B1A30]">
              <CheckCircle2 className="h-4 w-4 text-[#0B1A30]" />
              <span>{toast}</span>
            </div>
          )}

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#64748B]">{isAr ? 'إجمالي العاملات' : 'Total Workers'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#1B3660]">{workers.length}</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#64748B]">{isAr ? 'متاحة حالياً' : 'Available'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#0B1A30]">
                {workers.filter((w) => w.availability === 'available').length}
              </p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#64748B]">{isAr ? 'الطلبات المحفوظة' : 'Saved Requests'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#0B1A30]">{requests.length}</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#64748B]">{isAr ? 'طلبات جديدة' : 'New Requests'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#1B3660]">
                {requests.filter((r) => r.status === 'new').length}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 border-b border-[#0B1A30]/12 pb-3">
            {[
              { key: 'workers' as const, icon: Users, label: isAr ? 'إدارة العاملات' : 'Workers' },
              { key: 'requests' as const, icon: Inbox, label: isAr ? `الطلبات (${requests.length})` : `Requests (${requests.length})` },
              { key: 'settings' as const, icon: Settings, label: isAr ? 'إعدادات المكتب' : 'Settings' },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setTab(item.key);
                    if (item.key === 'settings') setSettingsDraft(settings);
                  }}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border border-[#0B1A30]/60 bg-[#0B1A30]/20 text-[#1B3660]'
                      : 'border border-[#0B1A30]/12 bg-[#EAF1FA]/50 text-[#64748B] hover:text-[#1B3660]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB: WORKERS */}
          {tab === 'workers' && (
            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-[#1B3660]">
                  {isAr ? 'قائمة العاملات المسجلة محلياً' : 'Locally Stored Workers'}
                </h2>
                <button
                  type="button"
                  onClick={openAddWorker}
                  className="btn-purple-solid inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>{isAr ? 'إضافة عاملة' : 'Add Worker'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {workers.map((w) => {
                  const isAvailable = w.availability === 'available';
                  const isShown = w.isVisible !== false;
                  return (
                    <div key={w.id} className={`surface-card flex flex-col gap-3 rounded-2xl p-4 ${!isShown ? 'opacity-70' : ''}`}>
                      <div className="flex items-start gap-3">
                        <img
                          src={w.image}
                          alt={w.name[lang]}
                          className="h-16 w-16 shrink-0 rounded-xl border border-[#0B1A30]/12 object-cover object-top"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-semibold text-[#1B3660]">{w.name[lang]}</p>
                            {!isShown && (
                              <span className="shrink-0 rounded-full border border-[#64748B]/30 bg-[#EAF1FA] px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
                                {isAr ? 'مخفي' : 'Hidden'}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#64748B]">
                            {w.code} · {w.specialtyLabel[lang]}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">
                            {w.nationality[lang]} · {w.experienceYears} {isAr ? 'سنوات' : 'yrs'}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0B1A30]/12 pt-3">
                        <button
                          type="button"
                          onClick={() => toggleWorkerStatus(w.id)}
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                            isAvailable
                              ? 'border-[#0B1A30]/50 bg-[#0B1A30]/15 text-[#0B1A30]'
                              : 'border-rose-400/45 bg-rose-500/15 text-[#9A3B34]'
                          }`}
                        >
                          {isAvailable
                            ? isAr ? 'متاحة (اضغط للتغيير)' : 'Available (Toggle)'
                            : isAr ? 'غير متاحة (اضغط للتغيير)' : 'Unavailable (Toggle)'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              updateWorker(w.id, { isVisible: !isShown });
                              showToast(
                                !isShown
                                  ? isAr ? 'تم إظهار الإعلان في الموقع.' : 'Listing is now visible.'
                                  : isAr ? 'تم إخفاء الإعلان من الموقع.' : 'Listing is now hidden.'
                              );
                            }}
                            className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold cursor-pointer ${
                              isShown
                                ? 'border-[#17805A]/30 bg-[#17805A]/10 text-[#17805A]'
                                : 'border-[#64748B]/30 bg-[#F6F9FC] text-[#64748B]'
                            }`}
                            title={isShown ? (isAr ? 'إخفاء الإعلان' : 'Hide listing') : isAr ? 'إظهار الإعلان' : 'Show listing'}
                          >
                            {isShown ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                            <span>{isShown ? (isAr ? 'ظاهر' : 'Visible') : isAr ? 'مخفي' : 'Hidden'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditWorker(w)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B1A30]/12 bg-[#F6F9FC] text-[#1CAADD] hover:border-[#0B1A30] cursor-pointer"
                            aria-label="Edit"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteWorker(w.id);
                              showToast(isAr ? 'تم حذف العاملة.' : 'Worker deleted.');
                            }}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B1A30]/12 bg-[#F6F9FC] text-[#B0453D] hover:border-rose-400 cursor-pointer"
                            aria-label="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB: REQUESTS */}
          {tab === 'requests' && (
            <div className="mt-6 space-y-4">
              {requests.length === 0 ? (
                <div className="surface-card rounded-2xl p-12 text-center text-sm text-[#64748B]">
                  {isAr
                    ? 'لا توجد طلبات محفوظة بعد. أي طلب يُرسل من نموذج "اتصل بنا" سيظهر هنا تلقائياً.'
                    : 'No saved requests yet. Submissions from the Contact form will appear here automatically.'}
                </div>
              ) : (
                requests.map((req) => (
                  <div key={req.id} className="surface-card flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-[#1B3660]">{req.referenceId}</span>
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusLabels[req.status].cls}`}>
                          {statusLabels[req.status][lang]}
                        </span>
                        <span className="text-xs text-[#64748B]">
                          {new Date(req.createdAt).toLocaleString(isAr ? 'ar-AE' : 'en-AE')}
                        </span>
                      </div>
                      <p className="text-[#1B3660] font-semibold">{req.fullName}</p>
                      <p className="text-xs text-[#64748B]" dir="ltr">{req.phone} {req.email ? `· ${req.email}` : ''}</p>
                      <p className="text-xs text-[#0B1A30]">{req.serviceLabel}</p>
                      {req.preferredNationality && (
                        <p className="text-xs text-[#64748B]">
                          {isAr ? 'الجنسية المفضلة: ' : 'Preferred Nationality: '}{req.preferredNationality}
                        </p>
                      )}
                      {req.notes && <p className="text-xs text-[#475569]">{req.notes}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={req.status}
                        onChange={(e) => updateRequestStatus(req.id, e.target.value as RequestStatus)}
                        className="h-9 rounded-xl border border-[#0B1A30]/12 bg-[#F6F9FC] px-3 text-xs text-[#1B3660] focus:border-[#0B1A30] focus:outline-none"
                      >
                        <option value="new" className="bg-[#F6F9FC]">{isAr ? 'جديد' : 'New'}</option>
                        <option value="contacted" className="bg-[#F6F9FC]">{isAr ? 'تم التواصل' : 'Contacted'}</option>
                        <option value="closed" className="bg-[#F6F9FC]">{isAr ? 'مغلق' : 'Closed'}</option>
                      </select>

                      <a
                        href={buildWhatsappUrl(
                          isAr
                            ? `مرحباً ${req.fullName}، بخصوص طلبك رقم ${req.referenceId} لدى تدبير إيزي.`
                            : `Hello ${req.fullName}, regarding your Tadbeer Easy request ${req.referenceId}.`,
                          req.phone
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-green-outline inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#0B1A30]" />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          deleteRequest(req.id);
                          showToast(isAr ? 'تم حذف الطلب.' : 'Request deleted.');
                        }}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0B1A30]/12 bg-[#F6F9FC] text-[#B0453D] hover:border-rose-400 cursor-pointer"
                        aria-label="Delete request"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB: SETTINGS */}
          {tab === 'settings' && (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form onSubmit={handleSaveSettings} className="surface-card space-y-4 rounded-2xl p-6 lg:col-span-8">
                <h2 className="text-lg font-semibold text-[#1B3660]">
                  {isAr ? 'تحديث بيانات المكتب (تظهر فوراً في كامل الموقع)' : 'Update Office Details (Live Across Site)'}
                </h2>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'رقم الهاتف وواتساب' : 'Phone & WhatsApp Number'}
                  </label>
                  <input
                    dir="ltr"
                    value={settingsDraft.phoneDisplay}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, phoneDisplay: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#475569]">
                      {isAr ? 'العنوان (عربي)' : 'Address (AR)'}
                    </label>
                    <input
                      value={settingsDraft.address.ar}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({ ...p, address: { ...p.address, ar: e.target.value } }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#475569]">
                      {isAr ? 'العنوان (إنجليزي)' : 'Address (EN)'}
                    </label>
                    <input
                      value={settingsDraft.address.en}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({ ...p, address: { ...p.address, en: e.target.value } }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#475569]">
                      {isAr ? 'ساعات العمل (عربي)' : 'Working Hours (AR)'}
                    </label>
                    <input
                      value={settingsDraft.workingHours.ar}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({
                          ...p,
                          workingHours: { ...p.workingHours, ar: e.target.value },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#475569]">
                      {isAr ? 'ساعات العمل (إنجليزي)' : 'Working Hours (EN)'}
                    </label>
                    <input
                      value={settingsDraft.workingHours.en}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({
                          ...p,
                          workingHours: { ...p.workingHours, en: e.target.value },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-xl border border-[#D4E5F2] bg-[#F6F9FC] p-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0B1A30]">
                      {isAr ? 'إظهار صفحة العاملات في الموقع' : 'Show Workers Directory Page'}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {isAr
                        ? 'عند الإيقاف، تختفي صفحة العاملات وروابطها من القائمة والفوتر والصفحة الرئيسية.'
                        : 'When disabled, the Workers page and its links are hidden from the header, footer, and home page.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settingsDraft.showWorkersPage}
                    onClick={() =>
                      setSettingsDraft((p) => ({ ...p, showWorkersPage: !p.showWorkersPage }))
                    }
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                      settingsDraft.showWorkersPage ? 'bg-[#17805A]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        settingsDraft.showWorkersPage
                          ? isAr
                            ? '-translate-x-6'
                            : 'translate-x-6'
                          : isAr
                            ? '-translate-x-1'
                            : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-[#D4E5F2] bg-[#F6F9FC] p-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0B1A30]">
                      {isAr ? 'إظهار قسم «أخبرنا بما تحتاج وسنتواصل معك»' : 'Show "Tell Us What You Need" Form'}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {isAr
                        ? 'تحكم في إظهار أو إخفاء قسم ونموذج التواصل من الصفحة الرئيسية وصفحة اتصل بنا.'
                        : 'Show or hide the recruitment request form section on Home and Contact pages.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settingsDraft.showContactForm}
                    onClick={() =>
                      setSettingsDraft((p) => ({ ...p, showContactForm: !p.showContactForm }))
                    }
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                      settingsDraft.showContactForm ? 'bg-[#17805A]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        settingsDraft.showContactForm
                          ? isAr
                            ? '-translate-x-6'
                            : 'translate-x-6'
                          : isAr
                            ? '-translate-x-1'
                            : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="space-y-4 rounded-xl border border-[#D4E5F2] bg-[#F6F9FC] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0B1A30]">
                        {isAr ? 'إظهار صورة المكتب في الموقع' : 'Show Office Image on Site'}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {isAr
                          ? 'الافتراضي مخفية. يمكنك إظهارها أو تغيير صورتها من هنا.'
                          : 'Hidden by default. Toggle visibility or upload a custom office photo.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={settingsDraft.showOfficeImage}
                      onClick={() =>
                        setSettingsDraft((p) => ({ ...p, showOfficeImage: !p.showOfficeImage }))
                      }
                      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        settingsDraft.showOfficeImage ? 'bg-[#17805A]' : 'bg-[#CBD5E1]'
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                          settingsDraft.showOfficeImage
                            ? isAr
                              ? '-translate-x-6'
                              : 'translate-x-6'
                            : isAr
                              ? '-translate-x-1'
                              : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-[#D4E5F2] pt-3">
                    <img
                      src={assetUrl(settingsDraft.officeImage || '/images/office-reception.jpg')}
                      alt={isAr ? 'معاينة صورة المكتب' : 'Office photo preview'}
                      className="h-16 w-24 rounded-lg border border-[#D4E5F2] object-cover"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#0B1A30]/20 bg-[#FFFFFF] px-3 text-xs font-semibold text-[#1B3660] hover:border-[#0B1A30] cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{isAr ? 'تغيير صورة المكتب' : 'Change Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleOfficeImageUpload}
                          className="hidden"
                        />
                      </label>
                      {settingsDraft.officeImage !== '/images/office-reception.jpg' && (
                        <button
                          type="button"
                          onClick={() =>
                            setSettingsDraft((p) => ({
                              ...p,
                              officeImage: '/images/office-reception.jpg',
                            }))
                          }
                          className="inline-flex h-9 items-center rounded-lg border border-[#64748B]/30 bg-[#FFFFFF] px-3 text-xs font-medium text-[#64748B] hover:text-[#1B3660] cursor-pointer"
                        >
                          {isAr ? 'استعادة الافتراضية' : 'Reset Default'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-purple-solid inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold cursor-pointer"
                >
                  {isAr ? 'حفظ الإعدادات' : 'Save Settings'}
                </button>
              </form>

              <div className="surface-card flex flex-col justify-between gap-4 rounded-2xl p-6 lg:col-span-4">
                <div>
                  <h3 className="text-base font-semibold text-[#1B3660]">
                    {isAr ? 'إعادة ضبط قاعدة البيانات' : 'Reset Local Database'}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    {isAr
                      ? 'إعادة ضبط البيانات المحلية إلى الحالة الافتراضية. في الوضع الحقيقي تبدأ قائمة الملفات فارغة، وفي وضع المعاينة تظهر الملفات التوضيحية فقط.'
                      : 'Restore the local database to its defaults. Live mode starts with an empty roster; preview mode loads illustrative profiles only.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-rose-400/45 bg-rose-500/10 px-4 text-xs font-semibold text-[#9A3B34] hover:bg-rose-500/20 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{isAr ? 'إعادة الضبط للوضع الافتراضي' : 'Reset to Defaults'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* MODAL: ADD / EDIT WORKER */}
      <AnimatePresence>
      {modalOpen && (
        <motion.div
          key="worker-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            key="worker-modal-panel"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#0B1A30]/40 bg-[#F6F9FC] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#0B1A30]/12 pb-4">
              <h2 className="text-lg font-semibold text-[#1B3660]">
                {editingId
                  ? isAr ? 'تعديل بيانات العاملة' : 'Edit Worker Profile'
                  : isAr ? 'إضافة عاملة جديدة' : 'Add New Worker'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B1A30]/12 text-[#64748B] hover:text-[#1B3660] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveWorker} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'الرقم التعريفي *' : 'Worker Code *'}
                  </label>
                  <input
                    value={form.code}
                    onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'الحالة' : 'Availability'}
                  </label>
                  <select
                    value={form.availability}
                    onChange={(e) => setForm((p) => ({ ...p, availability: e.target.value as WorkerAvailability }))}
                    className={inputClass}
                  >
                    <option value="available" className="bg-[#F6F9FC]">{isAr ? 'متاحة' : 'Available'}</option>
                    <option value="unavailable" className="bg-[#F6F9FC]">{isAr ? 'غير متاحة' : 'Unavailable'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'الاسم (عربي) *' : 'Name (Arabic) *'}
                  </label>
                  <input
                    value={form.nameAr}
                    onChange={(e) => setForm((p) => ({ ...p, nameAr: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'الاسم (إنجليزي)' : 'Name (English)'}
                  </label>
                  <input
                    value={form.nameEn}
                    onChange={(e) => setForm((p) => ({ ...p, nameEn: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'الجنسية' : 'Nationality'}
                  </label>
                  <select
                    value={form.nationalityKey}
                    onChange={(e) => setForm((p) => ({ ...p, nationalityKey: e.target.value }))}
                    className={inputClass}
                  >
                    {NATIONALITY_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#F6F9FC]">
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'التخصص' : 'Specialty'}
                  </label>
                  <select
                    value={form.specialty}
                    onChange={(e) => setForm((p) => ({ ...p, specialty: e.target.value as WorkerSpecialty }))}
                    className={inputClass}
                  >
                    {SPECIALTY_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#F6F9FC]">
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'العمر' : 'Age'}
                  </label>
                  <input
                    type="number"
                    min={18}
                    max={65}
                    value={form.age}
                    onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'سنوات الخبرة' : 'Experience'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    value={form.experienceYears}
                    onChange={(e) => setForm((p) => ({ ...p, experienceYears: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#475569]">
                  {isAr ? 'اللغات' : 'Languages'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGE_FILTER_OPTIONS.map((opt) => {
                    const selected = form.languages.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => toggleLangOption(opt.key)}
                        className={`rounded-lg border px-3 py-1 text-xs font-medium cursor-pointer ${
                          selected
                            ? 'border-[#0B1A30] bg-[#0B1A30]/15 text-[#1B3660]'
                            : 'border-[#0B1A30]/12 bg-[#FFFFFF] text-[#64748B]'
                        }`}
                      >
                        {opt[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'المهارات (مفصولة بفاصلة)' : 'Skills (AR, comma-separated)'}
                  </label>
                  <input
                    value={form.skillsTextAr}
                    onChange={(e) => setForm((p) => ({ ...p, skillsTextAr: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'المهارات (إنجليزي)' : 'Skills (EN, comma-separated)'}
                  </label>
                  <input
                    value={form.skillsTextEn}
                    onChange={(e) => setForm((p) => ({ ...p, skillsTextEn: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#475569]">
                  {isAr ? 'الصورة الشخصية (اختر صورة جاهزة أو ارفع ملفاً)' : 'Portrait (Preset or Upload)'}
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {PRESET_IMAGES.map((src) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, image: src }))}
                      className={`overflow-hidden rounded-xl border-2 cursor-pointer ${
                        form.image === src ? 'border-[#0B1A30]' : 'border-transparent'
                      }`}
                    >
                      <img src={src} alt="Preset" className="h-12 w-12 object-cover object-top" />
                    </button>
                  ))}
                  <label className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-dashed border-[#0B1A30]/50 bg-[#FFFFFF] px-3 text-xs text-[#0B1A30] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{isAr ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'نبذة (عربي)' : 'Summary (AR)'}
                  </label>
                  <textarea
                    rows={2}
                    value={form.summaryAr}
                    onChange={(e) => setForm((p) => ({ ...p, summaryAr: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#475569]">
                    {isAr ? 'نبذة (إنجليزي)' : 'Summary (EN)'}
                  </label>
                  <textarea
                    rows={2}
                    value={form.summaryEn}
                    onChange={(e) => setForm((p) => ({ ...p, summaryEn: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#D4E5F2] bg-[#F6F9FC] p-3.5">
                <div>
                  <p className="text-xs font-semibold text-[#0B1A30]">
                    {isAr ? 'إظهار الإعلان في الموقع' : 'Show Listing on Site'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#64748B]">
                    {isAr
                      ? 'يمكنك إظهار أو إخفاء إعلان العاملة عن الزوار في أي وقت.'
                      : 'Show or hide this worker listing from website visitors anytime.'}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={form.isVisible}
                  onClick={() => setForm((p) => ({ ...p, isVisible: !p.isVisible }))}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    form.isVisible ? 'bg-[#17805A]' : 'bg-[#CBD5E1]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                      form.isVisible
                        ? isAr
                          ? '-translate-x-6'
                          : 'translate-x-6'
                        : isAr
                          ? '-translate-x-1'
                          : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[#0B1A30]/12 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 rounded-xl border border-[#0B1A30]/20 px-5 text-xs font-semibold text-[#64748B] hover:text-[#1B3660] cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="btn-purple-solid h-10 rounded-xl px-6 text-xs font-semibold cursor-pointer"
                >
                  {editingId ? (isAr ? 'حفظ التعديلات' : 'Save Changes') : (isAr ? 'إضافة العاملة' : 'Add Worker')}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
