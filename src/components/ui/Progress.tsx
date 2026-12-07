import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

export function Progress({ value, className, label }: { value: number; className?: string; label?: string }) {
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={label} className={cn('h-2.5 overflow-hidden rounded-full bg-surface-2', className)}>
      <motion.div className="h-full rounded-full bg-brand-gradient" initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} />
    </div>
  );
}
