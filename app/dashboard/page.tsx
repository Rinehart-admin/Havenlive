'use client';
import React, { useMemo, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  CREATOR_PAYOUT_PERCENT,
  groupByMonth, totals, type EarningEvent, round2
} from '@/utils/payouts';

// Mock data you can replace with real events later
const MOCK_EVENTS: EarningEvent[] = [
  { ts: '2025-06-02T18:22:00Z', tokens: 38, note: 'tips' },
  { ts: '2025-06-11T20:03:00Z', tokens: 15, note: 'private' },
  { ts: '2025-07-01T19:10:00Z', tokens: 62, note: 'tips' },
  { ts: '2025-07-22T02:55:00Z', tokens: 21, note: 'private' },
  { ts: '2025-08-05T21:05:00Z', tokens: 40, note: 'tips' },
  { ts: '2025-08-25T20:01:00Z', tokens: 55, note: 'private' },
  { ts: '2025-09-01T20:09:00Z', tokens: 28, note: 'tips' },
  { ts: '2025-09-12T21:44:00Z', tokens: 47, note: 'private' },
  { ts: '2025-09-18T22:17:00Z', tokens: 31, note: 'tips' },
];

function MiniBarChart({ rows }: { rows: { label: string; value: number }[] }) {
  const width = 520, height = 140, padding = 24;
  const max = Math.max(1, ...rows.map(r => r.value));
  const bw = (width - padding * 2) / rows.length;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
      <rect x={0} y={0} width={width} height={height} fill="white" />
      {/* axis */}
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#e5e7eb"/>
      {/* bars */}
      {rows.map((r, i) => {
        const h = Math.round(((r.value) / max) * (height - padding * 2));
        const x = padding + i * bw + bw * 0.15;
        const y = height - padding - h;
        const w = bw * 0.7;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx={6} fill="#111827" />
            <text x={x + w/2} y={height - padding + 14} textAnchor="middle" fontSize="10" fill="#6b7280">{r.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Dashboard() {
  const [events, setEvents] = useState<EarningEvent[]>(MOCK_EVENTS);
  const monthly = useMemo(() => groupByMonth(events), [events]);
  const t = useMemo(() => totals(monthly), [monthly]);

  // chart data: creator USD per month
  const chartRows = monthly.map(m => ({ label: m.month.slice(5), value: m.creatorUSD }));

  // quick add form
  const [tokens, setTokens] = useState<number>(5);
  const [note, setNote] = useState<string>('tip');

  return (
    <main className="container py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Creator Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader><CardTitle>Totals</CardTitle></CardHeader>
          <CardContent className="space-y-1 text-sm">
            <div>Tokens: <span className="font-medium">{t.tokens}</span></div>
            <div>Gross USD: <span className="font-medium">${t.grossUSD}</span></div>
            <div>Your Payout (≈{Math.round(CREATOR_PAYOUT_PERCENT*100)}%): <span className="font-medium">${t.creatorUSD}</span></div>
            <div>Platform Cut: <span className="font-medium">${t.platformUSD}</span></div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader><CardTitle>Earnings by Month (Your Payout)</CardTitle></CardHeader>
          <CardContent>
            <MiniBarChart rows={chartRows} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Monthly Breakdown</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-4">Month</th>
                <th className="py-2 pr-4">Tokens</th>
                <th className="py-2 pr-4">Gross USD</th>
                <th className="py-2 pr-4">Your Payout</th>
                <th className="py-2 pr-4">Platform</th>
              </tr>
            </thead>
            <tbody>
              {monthly.map(m => (
                <tr key={m.month} className="border-b last:border-0">
                  <td className="py-2 pr-4">{m.month}</td>
                  <td className="py-2 pr-4">{m.tokens}</td>
                  <td className="py-2 pr-4">${m.grossUSD}</td>
                  <td className="py-2 pr-4 font-medium">${m.creatorUSD}</td>
                  <td className="py-2 pr-4">${m.platformUSD}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Add Test Event</CardTitle></CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="text-xs mb-1">Tokens</div>
            <input type="number" value={tokens} min={1}
              onChange={e=>setTokens(parseFloat(e.target.value || '0'))}
              className="w-full rounded border px-2 py-1" />
          </div>
          <div className="md:col-span-2">
            <div className="text-xs mb-1">Note</div>
            <input value={note} onChange={e=>setNote(e.target.value)} className="w-full rounded border px-2 py-1" />
          </div>
          <div className="md:col-span-1 flex items-end">
            <Button className="w-full" onClick={()=>{
              setEvents(prev => [...prev, { ts: new Date().toISOString(), tokens: round2(tokens), note }]);
            }}>Add</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
