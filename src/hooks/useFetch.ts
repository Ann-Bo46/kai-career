import { useCallback, useEffect, useState } from 'react';
import type { FetchStatus } from '@/types';

/** Универсальная загрузка данных: loading / error / empty / success + refetch. */
export function useFetch<T>(fetcher: () => Promise<T>, deps: readonly unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false; // защита от гонок и обновления после размонтирования
    setLoading(true);
    setError(null);
    fetcher()
      .then((d) => !cancelled && setData(d))
      .catch((e: unknown) => !cancelled && setError(e instanceof Error ? e.message : 'Ошибка сети'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const refetch = useCallback(() => setTick((t) => t + 1), []);
  const isEmpty = data == null || (Array.isArray(data) && data.length === 0);
  const status: FetchStatus = loading ? 'loading' : error ? 'error' : isEmpty ? 'empty' : 'success';
  return { data, error, status, refetch };
}
