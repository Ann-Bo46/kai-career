import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

/** Чипс. `color` (hex) красит текст и полупрозрачный фон. */
export function Badge({ children, color, className }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span
      className={cn('inline-flex items-center rounded-full border border-border/10 bg-surface-2 px-2.5 py-0.5 text-xs font-medium capitalize text-muted', className)}
      style={color ? { color, background: `${color}1f`, borderColor: `${color}33` } : undefined}
    >
      {children}
    </span>
  );
}
