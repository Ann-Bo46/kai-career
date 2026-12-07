import weights from '@/data/recommendations.json';
import type { Question, Speciality, TestCategory } from '@/types';

export interface Ranked {
  speciality: Speciality;
  percent: number;
}
export interface TestOutcome {
  ranked: Ranked[]; // все специальности по убыванию совпадения
  shares: Record<TestCategory, number>; // доля ответов по категориям, 0..1
}

export const CATEGORY_LABEL: Record<TestCategory, string> = {
  tech: 'Технический склад ума',
  economy: 'Экономика и финансы',
  management: 'Лидерство и управление',
  safety: 'Безопасность и экология',
};

const WEIGHTS = weights as Record<TestCategory, Record<string, number>>;
export const CATEGORIES: TestCategory[] = ['tech', 'economy', 'management', 'safety'];

/** Баллы по категориям → доли от числа ответов → умножение на вес категории для каждой специальности. */
export function scoreTest(questions: Question[], answers: Record<string, string>, specs: Speciality[]): TestOutcome {
  const pts: Record<TestCategory, number> = { tech: 0, economy: 0, management: 0, safety: 0 };
  let answered = 0;
  for (const q of questions) {
    const opt = q.options.find((o) => o.id === answers[q.id]);
    if (!opt) continue;
    answered++;
    for (const c of CATEGORIES) pts[c] += opt.scores[c] ?? 0;
  }
  const shares = { tech: 0, economy: 0, management: 0, safety: 0 } as Record<TestCategory, number>;
  for (const c of CATEGORIES) shares[c] = answered ? pts[c] / answered : 0;
  const ranked = specs
    .map((speciality) => ({
      speciality,
      percent: Math.round(CATEGORIES.reduce((acc, c) => acc + shares[c] * (WEIGHTS[c][speciality.id] ?? 0), 0) * 100),
    }))
    .sort((a, b) => b.percent - a.percent);
  return { ranked, shares };
}
