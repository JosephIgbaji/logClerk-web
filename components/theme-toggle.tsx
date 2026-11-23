'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

export function ThemeToggle(): React.JSX.Element {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle between light and dark theme"
      onClick={handleToggle}
      className={cn(
        'relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-[var(--border)] p-1 transition-colors duration-200',
        isDark ? 'bg-[var(--surface-muted)]' : 'bg-[#E5E7EB]',
      )}
    >
      <span className="sr-only">Toggle light or dark theme</span>
      <Sun
        className={cn(
          'ml-1 h-3.5 w-3.5 transition-opacity',
          isDark ? 'text-[var(--muted-foreground)] opacity-50' : 'opacity-0',
        )}
        aria-hidden="true"
      />
      <Moon
        className={cn(
          'ml-auto mr-1 h-3.5 w-3.5 transition-opacity',
          isDark ? 'opacity-0' : 'text-[var(--muted-foreground)] opacity-60',
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          'pointer-events-none absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--foreground)] shadow-sm transition-transform duration-200',
          isDark ? 'translate-x-6' : 'translate-x-0',
        )}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
