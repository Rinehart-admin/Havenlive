'use client';
import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { allTickets, setTicketStatus, purgeTickets } from '@/utils/supportStore';
import type { SupportTicket, SupportStatus } from '@/utils/supportTypes';

const STATUS: SupportStatus[] = ['open','in_progress','resolved','closed'];

export default function SupportAdmin() {
  const [rows, setRows] = useState<SupportTicket[]>([]);
  const [filter, setFilter] = useState<SupportStatus|'all'>('all');

  // reply state
  const [activeId, setActiveId] = useState<string | null>(null);
  const [replySubject, setReplySubject] = useState<string>('');
  const [replyBody, setReplyBody] = useState<string>('');
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<string>('');

  const load = () => setRows(allTickets());
  useEffect(() => { load(); }, []);

  const filtered = rows.filter(r => filter==='all' ? true : r.status === filter);

  async function sendReply(ticket: SupportTicket) {
    setSending(true);
    setNotice('');
    try {
      const res = await fetch('/api/support/reply', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({
          to: ticket.email,
          subject: replySubject || `Re: ${ticket.subject}`,
          message: replyBody,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(()=>({}));
        throw new Error(data?.details || data?.error || `HTTP ${res.status}`);
      }
      setNotice(`Reply sent to ${ticket.email}`);
      setActiveId(null);
      setReplySubject('');
      setReplyBody('');
      if (ticket.status === 'open') {
        setTicketStatus(ticket.id, 'in_progress');
        load();
      }
    } catch (e:any) {
      setNotice(`Send failed: ${e.message}`);
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="container py-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Support Inbox</h1>
        <div className="flex gap-2">
          {(['all', ...STATUS] as const).map(s => (
            <Button key={s} variant={filter===s?'primary':'outline'} onClick={()=>setFilter(s as any)}>{s}</Button>
          ))}
          <Button variant="outline" onClick={load}>Refresh</Button>
          <Button variant="outline" onClick={()=>{ if(confirm('Clear all local tickets?')) { purgeTickets(); load(); } }}>Clear</Button>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm">{notice}</div>
      )}

      <Card>
        <CardHeader><CardTitle>Tickets</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-4">Created</th>
                <th className="py-2 pr-4">From</th>
                <th className="py-2 pr-4">Subject</th>
                <th className="py-2 pr-4">Priority</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className="border-b last:border-0 align-top">
                  <td className="py-2 pr-4">{new Date(t.createdAt).toLocaleString()}</td>
                  <td className="py-2 pr-4">
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-gray-600">{t.email}</div>
                  </td>
                  <td className="py-2 pr-4">
                    <div className="font-medium">{t.subject}</div>
                    <div className="text-gray-700 text-xs mt-1 whitespace-pre-wrap">{t.message}</div>
                  </td>
                  <td className="py-2 pr-4">{t.priority}</td>
                  <td className="py-2 pr-4">{t.status}</td>
                  <td className="py-2 pr-4">
                    <div className="flex flex-wrap gap-2">
                      {STATUS.map(s => (
                        <Button key={s} variant={t.status===s?'primary':'outline'} onClick={()=>{ setTicketStatus(t.id, s); load(); }}>
                          {s}
                        </Button>
                      ))}
                      <Button
                        variant="outline"
                        onClick={()=>{
                          const open = activeId===t.id ? null : t.id;
                          setActiveId(open);
                          setReplySubject(`Re: ${t.subject}`);
                          setReplyBody('');
                        }}
                      >
                        Reply
                      </Button>
                    </div>

                    {activeId === t.id && (
                      <div className="mt-3 rounded-xl border bg-gray-50 p-3 space-y-2">
                        <div className="text-xs text-gray-600">To: {t.email}</div>
                        <input
                          className="w-full rounded border px-2 py-1"
                          value={replySubject}
                          onChange={e=>setReplySubject(e.target.value)}
                          placeholder="Subject"
                        />
                        <textarea
                          className="w-full rounded border px-2 py-1"
                          rows={5}
                          value={replyBody}
                          onChange={e=>setReplyBody(e.target.value)}
                          placeholder="Write your reply…"
                        />
                        <div className="flex gap-2 justify-end">
                          <Button variant="outline" onClick={()=>{ setActiveId(null); }}>Cancel</Button>
                          <Button onClick={()=>sendReply(t)} disabled={sending || !replyBody.trim()}>
                            {sending ? 'Sending…' : 'Send Reply'}
                          </Button>
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length===0 && (
                <tr><td className="py-6 text-center text-gray-500" colSpan={6}>No tickets yet.</td></tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </main>
  );
}
