'use client';
import React, { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

type Role = 'performer' | 'member';
type Message = { id: string; author: string; text: string; system?: boolean; blocked?: boolean };

export default function RoomDemo() {
  const [role, setRole] = useState<Role>('performer');
  const [panic, setPanic] = useState(false);
  const [blockedCount, setBlocked] = useState(0);

  const initial: Message[] = useMemo(
    () => [
      { id: 'm0', author: 'system', text: 'You accepted the performer’s Consent Contract. Respect is required.', system: true },
      { id: 'm1', author: 'Member42', text: 'Hi! Loving your vibe today.' },
      { id: 'm2', author: 'Auto-Mod', text: 'Your message was removed for breaking rules.', system: true, blocked: true }
    ],
    []
  );

  const [messages, setMessages] = useState<Message[]>(initial);
  const push = (text: string) =>
    setMessages((prev) => [...prev, { id: Math.random().toString(36).slice(2), author: 'system', text, system: true }]);

  return (
    <main className="container py-6">
      <div className="flex items-center gap-2 mb-3">
        <Button variant={role === 'performer' ? 'primary' : 'outline'} onClick={() => setRole('performer')}>Performer View</Button>
        <Button variant={role === 'member' ? 'primary' : 'outline'} onClick={() => setRole('member')}>Member View</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Stream Preview */}
        <div className="md:col-span-2">
          <div className={'relative overflow-hidden rounded-2xl border border-gray-200 ' + (panic ? 'grayscale' : '')} style={{ height: 360 }}>
            <div className="grid place-items-center h-full bg-gray-900 text-white">Live Stream Preview</div>
            <div className="absolute left-3 top-3 flex flex-wrap gap-2 text-xs">
              <span className="pill bg-white/70">Consent Active</span>
              <span className="pill bg-white/70">Face Blur</span>
              <span className="pill bg-white/70">Voice Mod</span>
              <span className="pill bg-white/70">Geo-Block</span>
            </div>
            {panic && (
              <div className="absolute inset-0 grid place-items-center bg-red-600/85 text-white text-lg font-semibold">
                Panic Mode Enabled
              </div>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-700">
            <span className="pill">No harassment</span>
            <span className="pill">No recording</span>
            <span className="pill">Requests must match offerings</span>
            <span className="pill">Illegal content not allowed</span>
          </div>
        </div>

        {/* Chat Panel */}
        <div className="flex flex-col gap-3">
          <Card>
            <CardHeader><CardTitle>Chat</CardTitle></CardHeader>
            <CardContent>
              <div className="h-64 overflow-y-auto rounded-lg bg-gray-50 p-3 text-sm space-y-2">
                {messages.map((m) => (
                  <div key={m.id} className={'rounded px-2 py-1 ' + (m.system ? 'text-gray-600' : 'bg-white border')}>
                    <span className="font-medium">{m.system ? 'System' : m.author}:</span>{' '}
                    <span className={m.blocked ? 'line-through opacity-60' : ''}>{m.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-xs text-gray-600">{blockedCount} messages auto-blocked</div>

              <div className="mt-2 flex gap-2">
                <Button
                  className="grow"
                  onClick={() =>
                    setMessages((prev) => [
                      ...prev,
                      {
                        id: Math.random().toString(36).slice(2),
                        author: role === 'performer' ? 'Performer' : 'Me',
                        text: 'Thanks for being respectful!'
                      }
                    ])
                  }
                >
                  Send friendly message
                </Button>

                <Button
                  variant="outline"
                  onClick={() => {
                    setBlocked((c) => c + 1);
                    push('A message was removed for harassment.');
                  }}
                >
                  Simulate block
                </Button>

                <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => setPanic(true)}>
                  Panic
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
