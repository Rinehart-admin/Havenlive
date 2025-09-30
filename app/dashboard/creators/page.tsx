'use client';
import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getAllCreators, setStatus, maskAccount } from '@/utils/creatorStore';
import type { CreatorApplication } from '@/utils/types';

export default function CreatorAdmin() {
  const [rows, setRows] = useState<CreatorApplication[]>([]);
  const [filter, setFilter] = useState<'all'|'submitted'|'approved'|'rejected'>('all');

  function load() { setRows(getAllCreators()); }
  useEffect(()=>{ load(); }, []);

  const filtered = rows.filter(r => filter==='all' ? true : r.status===filter);

  return (
    <main className="container py-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Creator Applications</h1>
        <div className="flex gap-2">
          {(['all','submitted','approved','rejected'] as const).map(f => (
            <Button key={f} variant={filter===f?'primary':'outline'} onClick={()=>setFilter(f)}>{f}</Button>
          ))}
          <Button variant="outline" onClick={load}>Refresh</Button>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle>Submissions</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-4">When</th>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Country</th>
                <th className="py-2 pr-4">Username</th>
                <th className="py-2 pr-4">Payout</th>
                <th className="py-2 pr-4">Categories</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{new Date(c.createdAt).toLocaleString()}</td>
                  <td className="py-2 pr-4">{c.displayName}</td>
                  <td className="py-2 pr-4">{c.email}</td>
                  <td className="py-2 pr-4">{c.country}</td>
                  <td className="py-2 pr-4">@{c.username}</td>
                  <td className="py-2 pr-4">{c.payoutMethod} {maskAccount(c.payoutAccount)}</td>
                  <td className="py-2 pr-4">{c.categories.join(', ')}</td>
                  <td className="py-2 pr-4">{c.status}</td>
                  <td className="py-2 pr-4">
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={()=>{ setStatus(c.id, 'approved'); load(); }}>Approve</Button>
                      <Button variant="outline" onClick={()=>{ setStatus(c.id, 'rejected'); load(); }}>Reject</Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length===0 && (
                <tr><td colSpan={9} className="py-6 text-center text-gray-500">No applications yet.</td></tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </main>
  );
}
