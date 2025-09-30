import type { SupportTicket, SupportStatus } from '@/utils/supportTypes';

const KEY = 'havenlive_support_v1';

export function allTickets(): SupportTicket[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SupportTicket[]) : [];
  } catch {
    return [];
  }
}

function saveAll(rows: SupportTicket[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(rows));
}

export function addTicket(t: SupportTicket) {
  const rows = allTickets();
  rows.push(t);
  saveAll(rows);
}

export function setTicketStatus(id: string, status: SupportStatus) {
  const rows = allTickets();
  const i = rows.findIndex(r => r.id === id);
  if (i >= 0) {
    rows[i].status = status;
    saveAll(rows);
  }
}

export function purgeTickets() {
  saveAll([]);
}
