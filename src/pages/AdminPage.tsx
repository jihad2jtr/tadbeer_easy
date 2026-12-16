import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  Download,
  Edit3,
  Inbox,
  Info,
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
    'w-full rounded-xl border border-[#174C3C]/12 bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#252B29] placeholder-[#777D78] focus:border-[#174C3C] focus:outline-none';

  const statusLabels: Record<RequestStatus, { ar: string; en: string; cls: string }> = {
    new: {
      ar: 'جديد',
      en: 'New',
      cls: 'border-[#174C3C]/45 bg-[#EAF0EB] text-[#174C3C]',
    },
    contacted: {
      ar: 'تم التواصل',
      en: 'Contacted',
      cls: 'border-amber-400/45 bg-amber-400/15 text-amber-200',
    },
    closed: {
      ar: 'مغلق',
      en: 'Closed',
      cls: 'border-[#174C3C]/45 bg-[#174C3C]/15 text-[#174C3C]',
    },
  };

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
              <div className="inline-flex items-center gap-2 rounded-full border border-[#174C3C]/40 bg-[#174C3C]/10 px-3.5 py-1 text-xs font-semibold text-[#174C3C]">
                <Database className="h-3.5 w-3.5 text-[#174C3C]" />
                <span>{isAr ? 'قاعدة بيانات محلية (localStorage)' : 'Local Database (localStorage)'}</span>
              </div>
              <h1 className="mt-3 text-2xl font-semibold text-[#252B29] sm:text-3xl">
                {isAr ? 'لوحة الإدارة المحلية' : 'Local Admin Dashboard'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#174C3C]/20 bg-[#FFFFFF] px-4 text-xs font-semibold text-[#252B29] hover:border-[#174C3C]/60 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#C5A46D]" />
                <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
              </button>
              <button
                type="button"
                onClick={() => importRef.current?.click()}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#174C3C]/20 bg-[#FFFFFF] px-4 text-xs font-semibold text-[#252B29] hover:border-[#174C3C]/60 cursor-pointer"
              >
                <Upload className="h-4 w-4 text-[#174C3C]" />
                <span>{isAr ? 'استيراد JSON' : 'Import JSON'}</span>
              </button>
              <input ref={importRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </div>
          </div>

          {/* Local Storage Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#174C3C]/35 bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#5E665F]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174C3C]" />
            <p>
              {isAr
                ? 'جميع التغييرات والطلبات تُحفظ فعلياً في قاعدة البيانات المحلية داخل هذا المتصفح (localStorage) وتنعكس فوراً على كامل الموقع دون الحاجة لأي خادم. لنقل البيانات إلى جهاز آخر استخدم زر التصدير والاستيراد JSON.'
                : 'All edits and requests are persisted in your browser’s local database (localStorage) and update the site immediately with zero backend required. Use Export/Import JSON to back up or transfer data between devices.'}
            </p>
          </div>

          {/* Toast */}
          {toast && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#174C3C]/30 bg-[#EAF0EB] px-4 py-3 text-sm font-medium text-[#174C3C]">
              <CheckCircle2 className="h-4 w-4 text-[#174C3C]" />
              <span>{toast}</span>
            </div>
          )}

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#777D78]">{isAr ? 'إجمالي العاملات' : 'Total Workers'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#252B29]">{workers.length}</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#777D78]">{isAr ? 'متاحة حالياً' : 'Available'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#174C3C]">
                {workers.filter((w) => w.availability === 'available').length}
              </p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#777D78]">{isAr ? 'الطلبات المحفوظة' : 'Saved Requests'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#174C3C]">{requests.length}</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <p className="text-xs text-[#777D78]">{isAr ? 'طلبات جديدة' : 'New Requests'}</p>
              <p className="tabular mt-1 text-2xl font-semibold text-[#252B29]">
                {requests.filter((r) => r.status === 'new').length}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 border-b border-[#174C3C]/12 pb-3">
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
                      ? 'border border-[#174C3C]/60 bg-[#174C3C]/20 text-[#252B29]'
                      : 'border border-[#174C3C]/12 bg-[#EAF0EB]/50 text-[#777D78] hover:text-[#252B29]'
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
                <h2 className="text-lg font-semibold text-[#252B29]">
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
                  return (
                    <div key={w.id} className="surface-card flex flex-col gap-3 rounded-2xl p-4">
                      <div className="flex items-start gap-3">
                        <img
                          src={w.image}
                          alt={w.name[lang]}
                          className="h-16 w-16 shrink-0 rounded-xl border border-[#174C3C]/12 object-cover object-top"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#252B29]">{w.name[lang]}</p>
                          <p className="text-xs text-[#777D78]">
                            {w.code} · {w.specialtyLabel[lang]}
                          </p>
                          <p className="mt-0.5 text-xs text-[#777D78]">
                            {w.nationality[lang]} · {w.experienceYears} {isAr ? 'سنوات' : 'yrs'}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#174C3C]/12 pt-3">
                        <button
                          type="button"
                          onClick={() => toggleWorkerStatus(w.id)}
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                            isAvailable
                              ? 'border-[#174C3C]/50 bg-[#174C3C]/15 text-[#174C3C]'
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
                            onClick={() => openEditWorker(w)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#174C3C]/12 bg-[#F7F5F0] text-[#C5A46D] hover:border-[#174C3C] cursor-pointer"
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
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#174C3C]/12 bg-[#F7F5F0] text-[#B0453D] hover:border-rose-400 cursor-pointer"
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
                <div className="surface-card rounded-2xl p-12 text-center text-sm text-[#777D78]">
                  {isAr
                    ? 'لا توجد طلبات محفوظة بعد. أي طلب يُرسل من نموذج "اتصل بنا" سيظهر هنا تلقائياً.'
                    : 'No saved requests yet. Submissions from the Contact form will appear here automatically.'}
                </div>
              ) : (
                requests.map((req) => (
                  <div key={req.id} className="surface-card flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-[#252B29]">{req.referenceId}</span>
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusLabels[req.status].cls}`}>
                          {statusLabels[req.status][lang]}
                        </span>
                        <span className="text-xs text-[#777D78]">
                          {new Date(req.createdAt).toLocaleString(isAr ? 'ar-AE' : 'en-AE')}
                        </span>
                      </div>
                      <p className="text-[#252B29] font-semibold">{req.fullName}</p>
                      <p className="text-xs text-[#777D78]" dir="ltr">{req.phone} {req.email ? `· ${req.email}` : ''}</p>
                      <p className="text-xs text-[#174C3C]">{req.serviceLabel}</p>
                      {req.preferredNationality && (
                        <p className="text-xs text-[#777D78]">
                          {isAr ? 'الجنسية المفضلة: ' : 'Preferred Nationality: '}{req.preferredNationality}
                        </p>
                      )}
                      {req.notes && <p className="text-xs text-[#5E665F]">{req.notes}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={req.status}
                        onChange={(e) => updateRequestStatus(req.id, e.target.value as RequestStatus)}
                        className="h-9 rounded-xl border border-[#174C3C]/12 bg-[#F7F5F0] px-3 text-xs text-[#252B29] focus:border-[#174C3C] focus:outline-none"
                      >
                        <option value="new" className="bg-[#F7F5F0]">{isAr ? 'جديد' : 'New'}</option>
                        <option value="contacted" className="bg-[#F7F5F0]">{isAr ? 'تم التواصل' : 'Contacted'}</option>
                        <option value="closed" className="bg-[#F7F5F0]">{isAr ? 'مغلق' : 'Closed'}</option>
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
                        <MessageCircle className="h-3.5 w-3.5 text-[#174C3C]" />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          deleteRequest(req.id);
                          showToast(isAr ? 'تم حذف الطلب.' : 'Request deleted.');
                        }}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#174C3C]/12 bg-[#F7F5F0] text-[#B0453D] hover:border-rose-400 cursor-pointer"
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
                <h2 className="text-lg font-semibold text-[#252B29]">
                  {isAr ? 'تحديث بيانات المكتب (تظهر فوراً في كامل الموقع)' : 'Update Office Details (Live Across Site)'}
                </h2>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                    <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                    <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                    <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                    <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                <button
                  type="submit"
                  className="btn-purple-solid inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold cursor-pointer"
                >
                  {isAr ? 'حفظ الإعدادات' : 'Save Settings'}
                </button>
              </form>

              <div className="surface-card flex flex-col justify-between gap-4 rounded-2xl p-6 lg:col-span-4">
                <div>
                  <h3 className="text-base font-semibold text-[#252B29]">
                    {isAr ? 'إعادة ضبط قاعدة البيانات' : 'Reset Local Database'}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#777D78]">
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
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#174C3C]/40 bg-[#F7F5F0] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#174C3C]/12 pb-4">
              <h2 className="text-lg font-semibold text-[#252B29]">
                {editingId
                  ? isAr ? 'تعديل بيانات العاملة' : 'Edit Worker Profile'
                  : isAr ? 'إضافة عاملة جديدة' : 'Add New Worker'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#174C3C]/12 text-[#777D78] hover:text-[#252B29] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveWorker} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
                    {isAr ? 'الحالة' : 'Availability'}
                  </label>
                  <select
                    value={form.availability}
                    onChange={(e) => setForm((p) => ({ ...p, availability: e.target.value as WorkerAvailability }))}
                    className={inputClass}
                  >
                    <option value="available" className="bg-[#F7F5F0]">{isAr ? 'متاحة' : 'Available'}</option>
                    <option value="unavailable" className="bg-[#F7F5F0]">{isAr ? 'غير متاحة' : 'Unavailable'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
                    {isAr ? 'الاسم (عربي) *' : 'Name (Arabic) *'}
                  </label>
                  <input
                    value={form.nameAr}
                    onChange={(e) => setForm((p) => ({ ...p, nameAr: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
                    {isAr ? 'الجنسية' : 'Nationality'}
                  </label>
                  <select
                    value={form.nationalityKey}
                    onChange={(e) => setForm((p) => ({ ...p, nationalityKey: e.target.value }))}
                    className={inputClass}
                  >
                    {NATIONALITY_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#F7F5F0]">
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
                    {isAr ? 'التخصص' : 'Specialty'}
                  </label>
                  <select
                    value={form.specialty}
                    onChange={(e) => setForm((p) => ({ ...p, specialty: e.target.value as WorkerSpecialty }))}
                    className={inputClass}
                  >
                    {SPECIALTY_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#F7F5F0]">
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                <label className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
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
                            ? 'border-[#174C3C] bg-[#174C3C]/15 text-[#252B29]'
                            : 'border-[#174C3C]/12 bg-[#FFFFFF] text-[#777D78]'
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
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
                    {isAr ? 'المهارات (مفصولة بفاصلة)' : 'Skills (AR, comma-separated)'}
                  </label>
                  <input
                    value={form.skillsTextAr}
                    onChange={(e) => setForm((p) => ({ ...p, skillsTextAr: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                <label className="mb-1.5 block text-xs font-semibold text-[#5E665F]">
                  {isAr ? 'الصورة الشخصية (اختر صورة جاهزة أو ارفع ملفاً)' : 'Portrait (Preset or Upload)'}
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {PRESET_IMAGES.map((src) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, image: src }))}
                      className={`overflow-hidden rounded-xl border-2 cursor-pointer ${
                        form.image === src ? 'border-[#174C3C]' : 'border-transparent'
                      }`}
                    >
                      <img src={src} alt="Preset" className="h-12 w-12 object-cover object-top" />
                    </button>
                  ))}
                  <label className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-dashed border-[#174C3C]/50 bg-[#FFFFFF] px-3 text-xs text-[#174C3C] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{isAr ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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
                  <label className="mb-1 block text-xs font-semibold text-[#5E665F]">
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

              <div className="flex items-center justify-end gap-3 border-t border-[#174C3C]/12 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 rounded-xl border border-[#174C3C]/20 px-5 text-xs font-semibold text-[#777D78] hover:text-[#252B29] cursor-pointer"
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
