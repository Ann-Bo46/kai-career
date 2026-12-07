import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: LucideIcon;
}

export const Input = forwardRef<HTMLInputElement, Props>(function Input({ label, error, icon: Icon, id, className, ...rest }, ref) {
  const uid = useId();
  const fid = id ?? uid;
  return (
    <div className={className}>
      <label htmlFor={fid} className="mb-1.5 block text-sm font-medium">{label}</label>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />}
        <input
          ref={ref}
          id={fid}
          aria-invalid={!!error}
          aria-describedby={error ? `${fid}-err` : undefined}
          className={cn(
            'h-11 w-full rounded-control border bg-surface px-3.5 text-fg outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15',
            Icon && 'pl-10',
            error ? 'border-danger focus:border-danger focus:ring-danger/15' : 'border-border/15',
          )}
          {...rest}
        />
      </div>
      {error && <p id={`${fid}-err`} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
});
