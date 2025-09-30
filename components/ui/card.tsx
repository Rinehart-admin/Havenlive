import React from 'react';

export function Card({ children, className='' }: { children: React.ReactNode; className?: string }) {
  return <div className={'card ' + className}>{children}</div>;
}
export function CardHeader({ children, className='' }: { children: React.ReactNode; className?: string }) {
  return <div className={'border-b px-4 py-3 ' + className}>{children}</div>;
}
export function CardTitle({ children, className='' }: { children: React.ReactNode; className?: string }) {
  return <h3 className={'text-base font-semibold ' + className}>{children}</h3>;
}
export function CardContent({ children, className='' }: { children: React.ReactNode; className?: string }) {
  return <div className={'px-4 py-3 ' + className}>{children}</div>;
}
