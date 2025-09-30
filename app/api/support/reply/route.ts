// app/api/support/reply/route.ts
import type { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { to, subject, message } = await req.json() as {
      to: string; subject: string; message: string;
    };

    if (!to || !subject || !message) {
      return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
    }

    // SendGrid API call (simple, reliable)
    const apiKey = process.env.SENDGRID_API_KEY;
    const from = process.env.SUPPORT_FROM_EMAIL || 'support@your-domain.com';
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'SENDGRID_API_KEY not set' }), { status: 500 });
    }

    const sgRes = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: from, name: 'HavenLive Support' },
        subject,
        content: [{ type: 'text/plain', value: message }],
      }),
    });

    if (!sgRes.ok) {
      const text = await sgRes.text();
      return new Response(JSON.stringify({ error: 'SendGrid error', details: text }), { status: 502 });
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Unknown error' }), { status: 500 });
  }
}
