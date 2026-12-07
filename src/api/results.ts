import type { TestResult, User } from '@/types';
import { supabase } from './supabase';

type NewResult = Pick<TestResult, 'recommended_speciality_id' | 'score' | 'answers'>;
const key = (u: User | null) => `kai_results_${u?.id ?? 'guest'}`;
const readLocal = (u: User | null): TestResult[] => {
  try { return JSON.parse(localStorage.getItem(key(u)) ?? '[]') as TestResult[]; } catch { return []; }
};
const writeLocal = (u: User | null, list: TestResult[]) => localStorage.setItem(key(u), JSON.stringify(list));

export async function listResults(u: User | null): Promise<TestResult[]> {
  if (supabase && u) {
    const { data, error } = await supabase.from('test_results').select('*').order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data as TestResult[];
  }
  return readLocal(u);
}

export async function listAllResults(): Promise<TestResult[]> {
  if (supabase) {
    const { data, error } = await supabase.from('test_results').select('*').order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as TestResult[];
  }
  const all: TestResult[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith('kai_results_')) {
      try { all.push(...JSON.parse(localStorage.getItem(k) ?? '[]')); } catch { /* пропускаем повреждённую запись */ }
    }
  }
  return all.sort((a,b) => +new Date(b.created_at) - +new Date(a.created_at));
}

export async function saveResult(u: User | null, r: NewResult): Promise<void> {
  if (supabase && u) {
    const { error } = await supabase.from('test_results').insert({ ...r, user_id: u.id });
    if (error) throw new Error(error.message);
    return;
  }
  const item: TestResult = { ...r, id: crypto.randomUUID(), user_id: u?.id ?? null, created_at: new Date().toISOString() };
  writeLocal(u, [item, ...readLocal(u)]);
}
export async function deleteResult(u: User | null, id: string): Promise<void> {
  if (supabase && u) {
    const { error } = await supabase.from('test_results').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  writeLocal(u, readLocal(u).filter((r) => r.id !== id));
}
export async function adminUpsertResult(result: TestResult): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('test_results').upsert({
      id: result.id, user_id: result.user_id, recommended_speciality_id: result.recommended_speciality_id,
      score: result.score, answers: result.answers, created_at: result.created_at,
    });
    if (error) throw new Error(error.message);
    return;
  }
  const storageKey = `kai_results_${result.user_id ?? 'guest'}`;
  // При редактировании user_id переносим запись, а не создаём её копию.
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k?.startsWith('kai_results_')) continue;
    try {
      const current: TestResult[] = JSON.parse(localStorage.getItem(k) ?? '[]');
      const filtered = current.filter(r => r.id !== result.id);
      if (filtered.length !== current.length) localStorage.setItem(k, JSON.stringify(filtered));
    } catch { /* пропускаем повреждённую запись */ }
  }
  let rows: TestResult[] = [];
  try { rows = JSON.parse(localStorage.getItem(storageKey) ?? '[]'); } catch { rows = []; }
  localStorage.setItem(storageKey, JSON.stringify([result, ...rows]));
}
export async function adminDeleteResult(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('test_results').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k?.startsWith('kai_results_')) continue;
    try {
      const rows: TestResult[] = JSON.parse(localStorage.getItem(k) ?? '[]');
      if (rows.some(r => r.id === id)) { localStorage.setItem(k, JSON.stringify(rows.filter(r => r.id !== id))); return; }
    } catch { /* пропускаем повреждённую запись */ }
  }
}
