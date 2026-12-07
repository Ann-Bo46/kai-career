import { AnimatePresence, motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import specs from '@/data/specialities.json';
import { questions } from '@/data/questions';
import { Card } from '@/components/ui/Card';
import { Img } from '@/components/ui/Img';
import { cn } from '@/utils/cn';
import type { TestCategory } from '@/types';

const FACTS = [
  'Всё вокруг — от смартфона до моста — сначала было чертежом или моделью.',
  'Хороший экономист читает цифры как историю: что было, почему и что будет дальше.',
  'Менеджер почти не работает в одиночку: главный инструмент — умение договариваться.',
  'Лучшая авария — та, которой не случилось. Специалисты по безопасности работают на опережение.',
  'Программисту не обязательно любить математику, но логику любить придётся.',
  'Станок с ЧПУ повторяет программу с точностью, недоступной руке человека.',
  'Рынок труда меняется, а умение учиться остаётся самым востребованным навыком.',
  'Инженеру одинаково важны расчёты, чертежи и умение объяснить идею коллегам.',
];
const CAT_SPEC: Record<TestCategory, string> = { tech: 'ist', economy: 'eco', management: 'mgmt', safety: 'bez' };

interface Props {
  step: number;
  answers: Record<string, string>;
  reach: number; // максимальный доступный номер вопроса
  onGo: (i: number) => void;
}

export function TestAside({ step, answers, reach, onGo }: Props) {
  const q = questions[step];
  const image = specs.find((s) => s.id === CAT_SPEC[q.category])?.image;
  return (
    <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start" aria-label="Подсказки и навигация">
      <div className="relative min-h-[220px] overflow-hidden rounded-2xl bg-navy p-5 text-white">
        <Img src={image} alt="" className="absolute inset-0 h-full w-full opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-brand/30" aria-hidden />
        <div className="relative flex h-full min-h-[180px] flex-col justify-end">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-300"><Lightbulb className="h-4 w-4" aria-hidden />Знаете ли вы?</p>
          <AnimatePresence mode="wait">
            <motion.p key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-lg font-medium leading-snug">{FACTS[step % FACTS.length]}</motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Card className="p-4">
        <p className="mb-3 text-sm font-semibold">Навигация по вопросам</p>
        <div className="grid grid-cols-8 gap-1.5">
          {questions.map((qq, i) => (
            <button
              key={qq.id}
              type="button"
              disabled={i > reach}
              onClick={() => onGo(i)}
              aria-label={`Вопрос ${i + 1}`}
              aria-current={i === step}
              className={cn(
                'h-8 rounded-md text-xs font-semibold transition disabled:cursor-not-allowed',
                i === step ? 'bg-brand text-white shadow-soft' : answers[qq.id] ? 'bg-brand/15 text-brand hover:bg-brand/25' : 'bg-surface-2 text-muted disabled:opacity-50',
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </Card>
    </aside>
  );
}
