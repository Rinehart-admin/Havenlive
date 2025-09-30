'use client';
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { isEmail, nonEmpty, minLen } from '@/utils/validators';
import { addCreator } from '@/utils/creatorStore';
import type { CreatorApplication, PayoutMethod } from '@/utils/types';

async function uploadOrPreview(file: File, tag: string): Promise<string> {
  // Try production flow: ask our API for a presigned POST to S3
  try {
    const signRes = await fetch('/api/uploads/sign', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ filename: file.name, contentType: file.type, tag })
    });
    if (signRes.ok) {
      const { url, fields, key } = await signRes.json();
      const form = new FormData();
      Object.entries(fields).forEach(([k,v]) => form.append(k, String(v)));
      form.append('file', file);
      const put = await fetch(url, { method: 'POST', body: form });
      if (!put.ok) throw new Error('S3 upload failed');
      return key as string; // store S3 object key
    }
  } catch {}
  // Demo fallback: return a blob URL (not persistent)
  return URL.createObjectURL(file);
}

export default function CreatorSignup() {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('United States');
  const [username, setUsername] = useState('');
  const [payoutMethod, setPayoutMethod] = useState<PayoutMethod>('PayPal');
  const [payoutAccount, setPayoutAccount] = useState('');
  const [cats, setCats] = useState<string[]>([]);
  const [referredBy, setReferredBy] = useState('');
  const [over18, setOver18] = useState(false);
  const [accepted, setAccepted] = useState(false);

  // NEW: files + background check
  const [idFront, setIdFront] = useState<File | null>(null);
  const [idBack, setIdBack] = useState<File | null>(null);
  const [idSelfie, setIdSelfie] = useState<File | null>(null);
  const [bgConsent, setBgConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [uploadBusy, setUploadBusy] = useState(false);

  function toggleCategory(c: string) {
    setCats(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  }

  function validate(): string[] {
    const e: string[] = [];
    if (!nonEmpty(displayName)) e.push('Display name is required.');
    if (!isEmail(email)) e.push('Valid email is required.');
    if (!minLen(username, 3)) e.push('Username must be at least 3 characters.');
    if (!nonEmpty(payoutAccount)) e.push('Payout account is required.');
    if (!idFront) e.push('Front of ID is required.');
    if (!idBack) e.push('Back of ID is required.');
    if (!idSelfie) e.push('Selfie holding ID is required.');
    if (!over18) e.push('You must confirm you are 18+.');
    if (!bgConsent) e.push('You must consent to a background check.');
    if (!accepted) e.push('You must accept the Terms of Service.');
    return e;
  }

  async function onSubmit() {
    const e = validate();
    setErrors(e);
    if (e.length) return;

    setUploadBusy(true);
    try {
      // Upload or create previews; get keys/urls
      const [frontKey, backKey, selfieKey] = await Promise.all([
        uploadOrPreview(idFront!, 'idFront'),
        uploadOrPreview(idBack!, 'idBack'),
        uploadOrPreview(idSelfie!, 'idSelfie'),
      ]);

      const app: CreatorApplication = {
        id: (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)),
        createdAt: new Date().toISOString(),
        displayName, email, country, username,
        payoutMethod, payoutAccount,
        categories: cats, referredBy,
        over18, acceptedTOS: accepted, status: 'submitted',
        idFrontKey: frontKey,
        idBackKey: backKey,
        idSelfieKey: selfieKey,
        bgCheckConsent: bgConsent,
        bgCheckStatus: 'pending'
      };
      addCreator(app);
      setSubmitted(true);
    } finally {
      setUploadBusy(false);
    }
  }

  if (submitted) {
    return (
      <main className="container py-8">
        <Card>
          <CardHeader><CardTitle>Application received 🎉</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>Thanks, <span className="font-medium">{displayName}</span>! We saved your application.</p>
            <p>Next step: complete your background check.</p>
            <div className="flex gap-3">
              <a href="/dashboard/creators" className="underline">View submissions</a>
              <a href="/support" className="underline">Need help?</a>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  const accept = { accept: 'image/*,.pdf' };

  return (
    <main className="container py-8">
      <Card>
        <CardHeader><CardTitle>Creator Sign-up</CardTitle></CardHeader>
        <CardContent className="space-y-4 text-sm">
          {errors.length>0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700">
              <ul className="list-disc pl-5">{errors.map((e,i)=><li key={i}>{e}</li>)}</ul>
            </div>
          )}

          {/* Basic fields */}
          <div className="grid gap-3 md:grid-cols-2">
            <div><div className="mb-1 font-medium">Display name</div>
              <input className="w-full rounded border px-2 py-1" value={displayName} onChange={e=>setDisplayName(e.target.value)} />
            </div>
            <div><div className="mb-1 font-medium">Email</div>
              <input className="w-full rounded border px-2 py-1" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
            <div><div className="mb-1 font-medium">Country</div>
              <input className="w-full rounded border px-2 py-1" value={country} onChange={e=>setCountry(e.target.value)} />
            </div>
            <div><div className="mb-1 font-medium">Username (public)</div>
              <input className="w-full rounded border px-2 py-1" value={username} onChange={e=>setUsername(e.target.value)} placeholder="e.g. haven_rose" />
            </div>
            <div>
              <div className="mb-1 font-medium">Payout method</div>
              <div className="flex gap-2">
                {(['PayPal','BankTransfer'] as PayoutMethod[]).map(m=>(
                  <Button key={m} variant={payoutMethod===m?'primary':'outline'} onClick={()=>setPayoutMethod(m)}>{m}</Button>
                ))}
              </div>
            </div>
            <div><div className="mb-1 font-medium">Payout account</div>
              <input className="w-full rounded border px-2 py-1" value={payoutAccount} onChange={e=>setPayoutAccount(e.target.value)} placeholder="PayPal email or IBAN / account #" />
            </div>
          </div>

          {/* Categories */}
          <div>
            <div className="mb-1 font-medium">Categories</div>
            <div className="flex flex-wrap gap-2">
              {['Chat','Cosplay','ASMR','Fitness','Music','Cooking'].map(c=>(
                <button key={c} type="button"
                  onClick={()=>toggleCategory(c)}
                  className={'pill ' + (cats.includes(c) ? 'bg-black text-white border-black' : '')}>{c}</button>
              ))}
            </div>
          </div>

          {/* NEW: Identity uploads */}
          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <div className="mb-1 font-medium">Front of ID (image/pdf)</div>
              <input type="file" {...accept} onChange={e=>setIdFront(e.target.files?.[0] ?? null)} />
            </div>
            <div>
              <div className="mb-1 font-medium">Back of ID (image/pdf)</div>
              <input type="file" {...accept} onChange={e=>setIdBack(e.target.files?.[0] ?? null)} />
            </div>
            <div>
              <div className="mb-1 font-medium">Selfie holding ID (image)</div>
              <input type="file" accept="image/*" onChange={e=>setIdSelfie(e.target.files?.[0] ?? null)} />
            </div>
          </div>

          {/* NEW: Background check consent */}
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={bgConsent} onChange={e=>setBgConsent(e.target.checked)} />
            <span>I consent to a background check and identity verification.</span>
          </label>

          {/* Age + TOS */}
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={over18} onChange={e=>setOver18(e.target.checked)} />
            <span>I confirm I’m 18+.</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={accepted} onChange={e=>setAccepted(e.target.checked)} />
            <span>I accept the <a className="underline" href="/legal/tos">Terms</a> and <a className="underline" href="/legal/privacy">Privacy</a>.</span>
          </label>

          <div className="text-right">
            <Button onClick={onSubmit} disabled={uploadBusy}>
              {uploadBusy ? 'Uploading…' : 'Submit application'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}

