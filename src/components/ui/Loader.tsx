import { Loader2 } from 'lucide-react';

export function Loader() {
  return (
    <div role="status" className="flex justify-center py-20 text-brand">
      <Loader2 className="h-8 w-8 animate-spin" aria-hidden />
      <span className="sr-only">Загрузка…</span>
    </div>
  );
}
