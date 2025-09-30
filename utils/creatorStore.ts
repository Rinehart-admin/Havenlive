// utils/creatorStore.ts
import type { CreatorApplication } from '@/utils/types';

const KEY = 'havenlive_creators_v1';

export function getAllCreators(): CreatorApplication[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CreatorApplication[]) : [];
  } catch { return []; }
}

export function saveAll(creators: CreatorApplication[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(creators));
}

export function addCreator(app: CreatorApplication) {
  const all = getAllCreators();
  all.push(app);
  saveAll(all);
}

export function setStatus(id: string, status: CreatorApplication['status']) {
  const all = getAllCreators();
  const idx = all.findIndex(c => c.id === id);
  if (idx >= 0) { all[idx].status = status; saveAll(all); }
}

export function maskAccount(account: string) {
  if (!account) return '';
  const last4 = account.slice(-4);
  return `••••••${last4}`;
}
