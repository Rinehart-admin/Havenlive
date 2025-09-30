'use client';
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { addTicket } from '@/utils/supportStore';
import type { SupportTicket } from '@/utils/supportTypes';
import { isEmail, nonEmpty, minLen } from '@/utils/validators';

const FAQ = [
  { q: 'How do I change my payout info?', a: 'Go to Dashboard → Account → Payout and update your details. Changes apply to future payouts.' },
  { q: 'What if someone records my stream?', a: 'Use Panic mode, enable watermark, and file a report. Our trust & safety team will assist with takedowns.' },
  { q: 'How can I block a country?', a: 'In your Room settings, toggle Geo-block and add countries to the deny list.' },
];

export default function SupportPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState<'low'|'normal'|'high'>('normal');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  function validate() {
    const e: string[] = [];
    if (!nonEmpty(name)) e.push('Name is required.');
    if (!isEmail(email)) e.push('Valid email is required.');
    if (!minLen(subject, 3)) e.push('Subject must be at least 3 characters.');
    if (!minLen(message, 10)) e.push('Message must be at least 10 characters.');
    return e;
  }

  function onSubmit() {
    const e = validate();
    setErrors(e);
    if (e.length) return;

    const t: SupportTicket = {
      id: (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)),
      createdAt: new Date().toISOString(),
      name, email, subject, message,
      priority, status: 'open'
    };
    addTicket(t);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="container py-8">
        <Card>
          <CardHeader><CardTitle>Thanks — we’ve received your request ✅</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>We’ll get back to <span className="font-medium">{email}</span> shortly.</p>
            <div className="flex gap-3">
              <a className="underline" href="/">Back to Home</a>
              <a className="underline" href="/dashboard/support">View Support Inbox (admin)</a>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="container py-8 grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Contact Support</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          {errors.length>0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700">
              <ul className="list-disc pl-5">{errors.map((e,i)=><li key={i}>{e}</li>)}</ul>
            </div>
          )}
          <div>
            <div className="mb-1 font-medium">Your name</div>
            <input className="w-full rounded border px-2 py-1" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div>
            <div className="mb-1 font-medium">Email</div>
            <input className="w-full rounded border px-2 py-1" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div>
            <div className="mb-1 font-medium">Subject</div>
            <input className="w-full rounded border px-2 py-1" value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g., Payout verification help" />
          </div>

          <div>
            <div className="mb-1 font-medium">Priority</div>
            <div className="flex gap-2">
              {(['low','normal','high'] as const).map(p => (
                <Button key={p} variant={priority===p?'primary':'outline'} onClick={()=>setPriority(p)}>{p}</Button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 font-medium">Message</div>
            <textarea className="w-full rounded border px-2 py-1" rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us what’s going on…" />
          </div>

          <div className="flex items-center justify-between">
            <a className="text-xs underline" href="mailto:support@havenlive.co">Email support@havenlive.co</a>
            <Button onClick={onSubmit}>Submit</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Help Center</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          {FAQ.map((f, i) => (
            <details key={i} className="rounded-xl border p-3">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 text-gray-700">{f.a}</p>
            </details>
          ))}
          <div className="rounded-xl border p-3">
            <div className="font-medium">Urgent Trust & Safety</div>
            <p className="text-gray-700 text-sm mt-1">For immediate help with doxxing, threats, or illegal content reports, file a ticket and mark priority as <b>high</b>.</p>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
