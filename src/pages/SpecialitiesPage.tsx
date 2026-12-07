import { useCallback, useMemo, useState } from 'react';
import { fetchSpecialities } from '@/api/specialities';
import { useFetch } from '@/hooks/useFetch';
import { SpecialityFilters, type FormFilter } from '@/components/specialities/SpecialityFilters';
import { SpecialityList } from '@/components/specialities/SpecialityList';
import { Skeleton } from '@/components/ui/Skeleton';
import { Card } from '@/components/ui/Card';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

export default function SpecialitiesPage() {
  const { data, status, error, refetch } = useFetch(fetchSpecialities);
  const [query, setQuery] = useState('');
  const [form, setForm] = useState<FormFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data ?? []).filter((s) => (form === 'all' || s.forms.includes(form)) && (!q || s.title.toLowerCase().includes(q) || s.code.includes(q)));
  }, [data, query, form]);
  const reset = useCallback(() => { setQuery(''); setForm('all'); }, []);

  return (
    <>
      <section className="blueprint relative isolate mb-8 overflow-hidden rounded-2xl bg-navy p-8 text-white shadow-lift md:p-12">
        <p className="border-l-4 border-brand-sky pl-3 text-sm font-semibold uppercase tracking-widest text-sky-200">Направления подготовки</p>
        <h1 className="mt-4 text-4xl text-white md:text-6xl">Специальности</h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-300">Шесть направлений Лениногорского филиала КНИТУ-КАИ: от IT и машиностроения до экономики и менеджмента. Актуальные перечни экзаменов уточняйте в приёмной комиссии.</p>
      </section>
      <SpecialityFilters query={query} onQuery={setQuery} form={form} onForm={setForm} />

      {status === 'loading' && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Загрузка">
          {Array.from({ length: 6 }, (_, i) => (
            <Card key={i} className="space-y-4 p-6">
              <Skeleton className="h-12 w-12" /><Skeleton className="h-4 w-24" /><Skeleton className="h-6 w-full" /><Skeleton className="h-6 w-2/3" /><Skeleton className="h-9 w-32" />
            </Card>
          ))}
        </div>
      )}
      {status === 'error' && <ErrorMessage message={error ?? ''} onRetry={refetch} />}
      {(status === 'empty' || (status === 'success' && filtered.length === 0)) && (
        <EmptyState title="Ничего не найдено" text="Попробуйте изменить запрос или сбросить фильтры." action={<Button variant="secondary" size="sm" onClick={reset}>Сбросить</Button>} />
      )}
      {status === 'success' && filtered.length > 0 && <SpecialityList items={filtered} />}
    </>
  );
}
