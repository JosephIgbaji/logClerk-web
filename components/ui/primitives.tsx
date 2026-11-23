import * as React from 'react';
import { cn } from '@/lib/utils';

export function Container({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function SurfaceCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div
      className={cn(
        'rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export type StatusVariant =
  | 'success'
  | 'warning'
  | 'destructive'
  | 'info'
  | 'neutral';

export function StatusBadge({
  variant = 'neutral',
  children,
  className,
}: {
  variant?: StatusVariant;
  children: React.ReactNode;
  className?: string;
}): React.JSX.Element {
  const styles: Record<StatusVariant, string> = {
    success:
      'bg-[var(--success-surface)] text-[var(--success)] border-[var(--success-border)]',
    warning:
      'bg-[var(--warning-surface)] text-[var(--warning)] border-[var(--warning-border)]',
    destructive:
      'bg-[var(--destructive-surface)] text-[var(--destructive)] border-[var(--destructive-border)]',
    info: 'bg-[var(--info-surface)] text-[var(--info)] border-[var(--info-border)]',
    neutral:
      'bg-[var(--surface-muted)] text-[var(--muted-foreground)] border-[var(--border)]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium',
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
