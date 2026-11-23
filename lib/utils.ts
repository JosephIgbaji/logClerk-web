import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const SEMANTIC_DESIGN_TOKENS = [
  '--background',
  '--foreground',
  '--surface',
  '--surface-muted',
  '--primary',
  '--secondary',
  '--accent',
  '--border',
  '--input',
  '--ring',
  '--destructive',
  '--success',
  '--warning',
  '--info',
] as const;
