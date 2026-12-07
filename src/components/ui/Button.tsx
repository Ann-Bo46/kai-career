import type { ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

/** Экспортируем стили, чтобы ссылки (<Link>) выглядели как кнопки. */
export const buttonStyles = cva(
  'inline-flex items-center justify-center gap-2 rounded-control font-medium transition duration-200 hover:scale-[1.02] active:scale-[.98] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-brand-gradient text-white shadow-soft hover:shadow-lift',
        secondary: 'border border-border/20 bg-surface text-fg hover:border-brand hover:text-brand',
        ghost: 'text-fg hover:bg-surface-2',
        danger: 'bg-danger text-white shadow-soft hover:shadow-lift',
      },
      size: { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5', lg: 'h-12 px-7 text-lg' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

interface Props extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonStyles> {
  loading?: boolean;
}

export function Button({ variant, size, loading, className, children, disabled, type = 'button', ...rest }: Props) {
  return (
    <button type={type} className={cn(buttonStyles({ variant, size }), className)} disabled={disabled || loading} {...rest}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
