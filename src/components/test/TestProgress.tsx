import { Progress } from '@/components/ui/Progress';

export function TestProgress({ step, total, answered }: { step: number; total: number; answered: number }) {
  const percent = Math.round((answered / total) * 100);
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-display text-lg font-bold">Вопрос {step + 1}<span className="text-muted"> / {total}</span></span>
        <span className="text-sm text-muted">Отвечено: {answered} · {percent}%</span>
      </div>
      <Progress value={percent} label="Прогресс теста" />
    </div>
  );
}
