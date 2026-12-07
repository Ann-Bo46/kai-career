import { Search } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { cn } from '@/utils/cn';

export type FormFilter = 'all' | 'очная' | 'заочная';
const OPTIONS: { value: FormFilter; label: string }[] = [
  { value: 'all', label: 'Все формы' },
  { value: 'очная', label: 'Очная' },
  { value: 'заочная', label: 'Заочная' },
];

interface Props {
  query: string;
  onQuery: (v: string) => void;
  form: FormFilter;
  onForm: (f: FormFilter) => void;
}

export function SpecialityFilters({ query, onQuery, form, onForm }: Props) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <Input className="w-full md:max-w-sm" label="Поиск по названию или коду" icon={Search} type="search" placeholder="Например, 09.03.02 или экономика" value={query} onChange={(e) => onQuery(e.target.value)} />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Форма обучения">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={form === o.value}
            onClick={() => onForm(o.value)}
            className={cn('h-11 rounded-full border px-5 text-sm font-medium transition', form === o.value ? 'border-transparent bg-brand text-white shadow-soft' : 'border-border/15 bg-surface text-muted hover:border-brand hover:text-brand')}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
