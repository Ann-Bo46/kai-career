import raw from './questions.json';
import type { Question, TestCategory } from '@/types';

const CATS: TestCategory[] = ['tech', 'economy', 'management', 'safety'];

/** JSON хранит варианты в порядке CATS; здесь их id и «ключ» баллов, а порядок
 *  показа сдвигается на i % 4, чтобы нужный вариант не всегда стоял на одном месте. */
export const questions: Question[] = (raw as string[][]).map((row, i) => {
  const [category, text, ...opts] = row;
  const options = opts.map((t, k) => ({
    id: `q${i + 1}-${CATS[k]}`,
    text: t,
    scores: { [CATS[k]]: 1 } as Partial<Record<TestCategory, number>>,
  }));
  const shift = i % 4;
  return {
    id: `q${i + 1}`,
    text,
    category: category as TestCategory,
    options: [...options.slice(shift), ...options.slice(0, shift)],
  };
});
