import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-card border border-dashed border-border/20 p-10 text-center">
      <SearchX className="h-8 w-8 text-muted" aria-hidden />
      <p className="font-display text-lg font-bold">{title}</p>
      {text && <p className="text-sm text-muted">{text}</p>}
      {action}
    </div>
  );
}
