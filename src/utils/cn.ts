import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Склеивает классы и разрешает конфликты Tailwind (побеждает последний). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
