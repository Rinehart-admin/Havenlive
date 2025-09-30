'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Link from 'next/link';
<Link href="/creator-signup">
  <Button>
    Start as Performer
  </Button>
</Link>

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="pill"><span>✓</span> {children}</span>;
}

export default function Page() {
  const [persona, setPersona] = useState<'performer' | 'member' | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <main className="container py-12">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <span className="pill mr-2">Performer-first</span>
          <span className="pill">Privacy-first</span>
          <h1 className="mt-4 text-4xl font-semibold">
            A cam platform where women feel safe, seen, and in control.
          </h1>
          <p className="mt-3 text-gray-600">
            Set boundaries, toggle privacy tools, and get paid transparently.
            Members must accept your rules before entry.
          </p>
          <div className="mt-5 flex gap-3">
            <Button onClick={() => { setPersona('performer'); setOpen(true); }}>
              Start as Performer
            </Button>
            <Button variant="outline" onClick={() => { setPersona('member'); setOpen(true); }}>
              Join as Member
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
            <Pill>2FA by default</Pill>
            <Pill>Consent contracts</Pill>
            <Pill>Geo-block</Pill>
            <Pill>DMCA support</Pill>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Go-Live Safety Preset</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <label className="flex items-center justify-between">
              <span>Face blur</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span>Voice modulation</span>
              <input type="checkbox" />
            </label>
            <label className="flex items-center justify-between">
              <span>Geo-block my country</span>
              <input type="checkbox" />
            </label>
            <label className="flex items-center justify-between">
              <span>Auto-moderate slurs &amp; doxxing</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span>Dynamic watermark</span>
              <input type="checkbox" defaultChecked />
            </label>
            <div className="mt-3 rounded-xl bg-gray-50 p-3 text-xs text-gray-600">
              Change these any time. You’re in control.
            </div>
          </CardContent>
        </Card>
      </section>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-lg font-semibold">Code of Conduct</h4>
              <button className="rounded-full p-1 hover:bg-gray-100" onClick={() => setOpen(false)}>✕</button>
            </div>
            <p className="text-sm text-gray-700">
              {persona === 'performer'
                ? 'Creators deserve safety and control. Continue to accept community standards and use consent tools.'
                : 'Members commit to respect, no harassment, and no recording. Breaches lead to bans.'}
            </p>
            <div className="mt-4 text-right">
              <Button variant="outline" onClick={() => setOpen(false)} className="mr-2">Cancel</Button>
              <Button onClick={() => setOpen(false)}>I Understand &amp; Agree</Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
