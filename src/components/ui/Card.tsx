import type { HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-glass-border bg-surface-2 shadow-card backdrop-blur ${className}`}
      {...props}
    />
  );
}
