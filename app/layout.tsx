import './globals.css';
import React from 'react';

export const metadata = { title: 'HavenLive', description: 'Performer-first cam platform demo' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-20 border-b bg-white/80 backdrop-blur">
          <div className="container flex items-center justify-between py-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-2xl bg-black" />
              <span className="font-semibold">HavenLive</span>
            </div>
           <nav className="flex items-center gap-4 text-sm">
  <a href="/" className="hover:underline">Landing</a>
  <a href="/room" className="hover:underline">Room Demo</a>
  <a href="/dashboard" className="hover:underline">Dashboard</a>
  <a href="/creator-signup" className="hover:underline">Creator Sign-up</a>
  <a href="/dashboard/creators" className="hover:underline">Submissions</a>
  <a href="/support" className="hover:underline">Support</a>
  <a href="/dashboard/support" className="hover:underline">Support Inbox</a>
</nav>

          </div>
        </header>
        {children}
        <footer className="border-t">
          <div className="container py-6 text-xs text-gray-600 flex items-center justify-between">
            <div>© {new Date().getFullYear()} HavenLive — demo</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
