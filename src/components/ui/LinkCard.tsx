import { ArrowUpRight } from 'lucide-react';

export function LinkCard({ title, text, href }: { title: string; text: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 rounded-card border border-border/10 bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift">
      <span>
        <span className="block font-display text-lg font-bold">{title}</span>
        <span className="mt-1 block text-sm text-muted">{text}</span>
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-brand transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </a>
  );
}
