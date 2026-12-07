import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export function Card({ hover, className, ...rest }: HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div
      className={cn(
        'rounded-card border border-border/10 bg-surface shadow-soft transition duration-300',
        hover && 'hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift',
        className,
      )}
      {...rest}
    />
  );
}
