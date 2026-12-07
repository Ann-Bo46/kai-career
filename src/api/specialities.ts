import local from '@/data/specialities.json';
import type { Speciality } from '@/types';
import { supabase } from './supabase';

export async function fetchSpecialities(): Promise<Speciality[]> {
  if (supabase) {
    const { data, error } = await supabase.from('specialities').select('*').order('code');
    if (error) throw new Error(`Не удалось загрузить специальности: ${error.message}`);
    // дополняем строки БД расширенным контентом (фото, тексты) из локальных данных
    const extras = new Map((local as unknown as Speciality[]).map((x) => [x.id, x]));
    return (data as Speciality[]).map((r) => ({ ...extras.get(r.id), ...r }));
  }
  return local as unknown as Speciality[];
}

export async function getSpeciality(id: string): Promise<Speciality | null> {
  return (await fetchSpecialities()).find((s) => s.id === id) ?? null;
}
