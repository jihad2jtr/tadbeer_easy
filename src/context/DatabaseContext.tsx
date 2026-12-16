import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SITE_CONFIG } from '../config/site';
import {
  createSeedDatabase,
  loadLocalDatabase,
  saveLocalDatabase,
  type LocalDatabaseSnapshot,
  type OfficeSettings,
  type RequestStatus,
  type StoredRequest,
} from '../db/localDatabase';
import type { ServiceItem, WorkerProfile } from '../types';

interface DatabaseContextValue {
  workers: WorkerProfile[];
  services: ServiceItem[];
  requests: StoredRequest[];
  settings: OfficeSettings;
  addWorker: (worker: Omit<WorkerProfile, 'id'> & { id?: string }) => WorkerProfile;
  updateWorker: (id: string, patch: Partial<WorkerProfile>) => void;
  deleteWorker: (id: string) => void;
  toggleWorkerStatus: (id: string) => void;
  addRequest: (
    data: Omit<StoredRequest, 'id' | 'referenceId' | 'status' | 'createdAt'>
  ) => StoredRequest;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  deleteRequest: (id: string) => void;
  updateSettings: (patch: Partial<OfficeSettings>) => void;
  exportDatabase: () => string;
  importDatabase: (jsonText: string) => { ok: boolean; error?: string };
  resetDatabase: () => void;
}

const DatabaseContext = createContext<DatabaseContextValue | undefined>(undefined);

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<LocalDatabaseSnapshot>(() => loadLocalDatabase());

  useEffect(() => {
    saveLocalDatabase(db);
  }, [db]);

  const value = useMemo<DatabaseContextValue>(
    () => ({
      workers: db.workers,
      services: db.services,
      requests: db.requests,
      settings: db.settings,

      addWorker: (workerInput) => {
        const nextId =
          workerInput.id?.trim() ||
          `worker-${Date.now().toString(36)}`;
        const created: WorkerProfile = {
          ...workerInput,
          id: nextId,
        };
        setDb((prev) => ({
          ...prev,
          workers: [created, ...prev.workers],
        }));
        return created;
      },

      updateWorker: (id, patch) => {
        setDb((prev) => ({
          ...prev,
          workers: prev.workers.map((w) => (w.id === id ? { ...w, ...patch, id } : w)),
        }));
      },

      deleteWorker: (id) => {
        setDb((prev) => ({
          ...prev,
          workers: prev.workers.filter((w) => w.id !== id),
        }));
      },

      toggleWorkerStatus: (id) => {
        setDb((prev) => ({
          ...prev,
          workers: prev.workers.map((w) =>
            w.id === id
              ? {
                  ...w,
                  availability: w.availability === 'available' ? 'unavailable' : 'available',
                }
              : w
          ),
        }));
      },

      addRequest: (data) => {
        const seq = 1001 + db.requests.length;
        const created: StoredRequest = {
          ...data,
          id: `req-${Date.now().toString(36)}`,
          referenceId: `REQ-${seq}`,
          status: 'new',
          createdAt: new Date().toISOString(),
        };
        setDb((prev) => ({
          ...prev,
          requests: [created, ...prev.requests],
        }));
        return created;
      },

      updateRequestStatus: (id, status) => {
        setDb((prev) => ({
          ...prev,
          requests: prev.requests.map((r) => (r.id === id ? { ...r, status } : r)),
        }));
      },

      deleteRequest: (id) => {
        setDb((prev) => ({
          ...prev,
          requests: prev.requests.filter((r) => r.id !== id),
        }));
      },

      updateSettings: (patch) => {
        setDb((prev) => ({
          ...prev,
          settings: {
            ...prev.settings,
            ...patch,
          },
        }));
      },

      exportDatabase: () => JSON.stringify(db, null, 2),

      importDatabase: (jsonText) => {
        try {
          const parsed = JSON.parse(jsonText) as Partial<LocalDatabaseSnapshot>;
          if (!Array.isArray(parsed.workers) || !Array.isArray(parsed.requests) || !parsed.settings) {
            return { ok: false, error: 'INVALID_SCHEMA' };
          }
          setDb({
            version: 1,
            updatedAt: new Date().toISOString(),
            workers:
              SITE_CONFIG.features.workerProfilesMode === 'preview'
                ? parsed.workers
                : parsed.workers.filter((w) => !w.isDemoProfile),
            services:
              Array.isArray(parsed.services) && parsed.services.length > 0
                ? parsed.services
                : db.services,
            requests: parsed.requests,
            settings: {
              ...db.settings,
              ...parsed.settings,
            },
          });
          return { ok: true };
        } catch {
          return { ok: false, error: 'INVALID_JSON' };
        }
      },

      resetDatabase: () => {
        setDb(createSeedDatabase());
      },
    }),
    [db]
  );

  return <DatabaseContext.Provider value={value}>{children}</DatabaseContext.Provider>;
}

export function useDatabase(): DatabaseContextValue {
  const ctx = useContext(DatabaseContext);
  if (!ctx) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return ctx;
}
