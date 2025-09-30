// utils/payouts.ts
export const CREATOR_PAYOUT_PERCENT = 0.80; // 80% creator, 20% platform

export function calculateCreatorEarnings(tokens: number): number {
  return round2(tokens * CREATOR_PAYOUT_PERCENT);
}
export function calculatePlatformCut(tokens: number): number {
  return round2(tokens * (1 - CREATOR_PAYOUT_PERCENT));
}
export function tokensToUsd(tokens: number): number {
  return round2(tokens * 1); // $1 per token
}
export function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export type EarningEvent = {
  ts: string;        // ISO date string
  tokens: number;    // tokens from this event
  note?: string;     // optional label
};

export type MonthRow = {
  month: string;     // "2025-09"
  tokens: number;
  grossUSD: number;
  creatorUSD: number;
  platformUSD: number;
};

export function groupByMonth(events: EarningEvent[]): MonthRow[] {
  const map = new Map<string, { tokens: number }>();
  for (const e of events) {
    const d = new Date(e.ts);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const agg = map.get(key) || { tokens: 0 };
    agg.tokens += e.tokens;
    map.set(key, agg);
  }
  const rows = [...map.entries()]
    .sort(([a],[b]) => a.localeCompare(b))
    .map(([month, { tokens }]) => {
      const grossUSD = tokensToUsd(tokens);
      const creatorUSD = calculateCreatorEarnings(tokens);
      const platformUSD = calculatePlatformCut(tokens);
      return { month, tokens, grossUSD, creatorUSD, platformUSD };
    });
  return rows;
}

export function totals(rows: MonthRow[]) {
  const sum = (k: keyof MonthRow) => rows.reduce((acc, r) => acc + (r[k] as number), 0);
  return {
    tokens: round2(sum('tokens')),
    grossUSD: round2(sum('grossUSD')),
    creatorUSD: round2(sum('creatorUSD')),
    platformUSD: round2(sum('platformUSD')),
  };
}

