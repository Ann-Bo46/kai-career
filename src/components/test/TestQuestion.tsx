import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { CATEGORY_LABEL } from '@/utils/testScoring';
import type { Question } from '@/types';

const LETTERS = ['А', 'Б', 'В', 'Г'];

interface Props {
  question: Question;
  selected?: string;
  onSelect: (optionId: string) => void;
}

export function TestQuestion({ question, selected, onSelect }: Props) {
  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
      <p className="mb-3 inline-block rounded-md bg-brand/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">{CATEGORY_LABEL[question.category]}</p>
      <h2 className="mb-6 text-2xl md:text-3xl" id={`${question.id}-title`}>{question.text}</h2>
      <div role="radiogroup" aria-labelledby={`${question.id}-title`} className="grid gap-3 sm:grid-cols-2">
        {question.options.map((o, i) => {
          const active = selected === o.id;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(o.id)}
              className={cn(
                'group flex min-h-[5.5rem] items-start gap-3 rounded-xl border-2 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-soft',
                active ? 'border-brand bg-brand/10' : 'border-border/10 bg-surface hover:border-brand/50',
              )}
            >
              <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display font-bold transition', active ? 'bg-brand text-white' : 'bg-surface-2 text-brand group-hover:bg-brand/15')}>{LETTERS[i]}</span>
              <span className="pt-1.5 leading-snug">{o.text}</span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
