import { SERVICES } from '@/lib/business';

export type RequestStatus = 'Pending' | 'Contacted' | 'Confirmed' | 'Completed' | 'Cancelled';
export type Inquiry = {
  reference: string; createdAt: string; name: string; phone: string; whatsapp?: string; email?: string;
  service: string; acType: string; units: number; problem: string; date: string; time: string;
  area: string; property?: string; notes?: string; status: RequestStatus; internalNotes: string;
};
export type ServiceOverride = { description?: string; enabled?: boolean; imageData?: string };
export type DemoSettings = {
  businessName?: string; phone?: string; whatsapp?: string; email?: string;
  availability?: string; coverage?: string; homeHeadline?: string; homeDescription?: string;
};

export const STORAGE_KEYS = {
  inquiries: 'qatarac-demo-inquiries-v1', services: 'qatarac-demo-services-v1',
  settings: 'qatarac-demo-settings-v1', faqs: 'qatarac-demo-faqs-v1',
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch { return fallback; }
}
function write<T>(key: string, value: T) {
  if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(value));
}

export const getInquiries = () => read<Inquiry[]>(STORAGE_KEYS.inquiries, []);
export const saveInquiries = (items: Inquiry[]) => write(STORAGE_KEYS.inquiries, items);
export const getServiceOverrides = () => read<Record<string, ServiceOverride>>(STORAGE_KEYS.services, {});
export const saveServiceOverrides = (items: Record<string, ServiceOverride>) => write(STORAGE_KEYS.services, items);
export const getSettings = () => read<DemoSettings>(STORAGE_KEYS.settings, {});
export const saveSettings = (items: DemoSettings) => write(STORAGE_KEYS.settings, items);
export const getFaqOverrides = () => read<{ question: string; answer: string }[]>(STORAGE_KEYS.faqs, []);
export const saveFaqOverrides = (items: { question: string; answer: string }[]) => write(STORAGE_KEYS.faqs, items);

export function createInquiry(input: Omit<Inquiry, 'reference' | 'createdAt' | 'status' | 'internalNotes'>): Inquiry {
  const reference = `QAC-${new Date().toISOString().slice(2, 10).replaceAll('-', '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  return { ...input, reference, createdAt: new Date().toISOString(), status: 'Pending', internalNotes: '' };
}

export function defaultServiceOptions() { return SERVICES.map((service) => ({ value: service.shortTitle, label: service.shortTitle })); }
