import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { saveResult } from '@/api/results';
import { fetchSpecialities } from '@/api/specialities';
import { questions } from '@/data/questions';
import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { useFetch } from '@/hooks/useFetch';
import { scoreTest } from '@/utils/testScoring';
import { TestAside } from '@/components/test/TestAside';
import { TestProgress } from '@/components/test/TestProgress';
import { TestQuestion } from '@/components/test/TestQuestion';
import { TestResult } from '@/components/test/TestResult';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';
import { ErrorMessage } from '@/components/ui/ErrorMessage';

export default function TestPage() {
  const { user } = useAuth();
  const { data: specs, status, error, refetch } = useFetch(fetchSpecialities);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const guestSaved = useRef(false);

  const q = questions[step];
  const answered = Object.keys(answers).length;
  const firstOpen = questions.findIndex((x) => !answers[x.id]);
  const reach = firstOpen === -1 ? questions.length - 1 : firstOpen;

  const outcome = useMemo(() => (done && specs ? scoreTest(questions, answers, specs) : null), [done, specs, answers]);
  const payload = useMemo(
    () => (outcome ? { recommended_speciality_id: outcome.ranked[0].speciality.id, score: outcome.ranked[0].percent, answers } : null),
    [outcome, answers],
  );

  // Гости: результат автоматически уходит в localStorage (один раз за прохождение)
  useEffect(() => {
    if (payload && !user && !guestSaved.current) {
      guestSaved.current = true;
      void saveResult(null, payload);
    }
  }, [payload, user]);

  const select = useCallback((optionId: string) => setAnswers((a) => ({ ...a, [q.id]: optionId })), [q.id]);
  const next = useCallback(() => (step < questions.length - 1 ? setStep((s) => s + 1) : setDone(true)), [step]);
  const back = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);
  const goTo = useCallback((i: number) => setStep(i), []);
  const restart = useCallback(() => {
    setStep(0); setAnswers({}); setDone(false); setSaved(false); setSaveError(null); guestSaved.current = false;
    window.scrollTo(0, 0);
  }, []);
  const save = useCallback(async () => {
    if (!payload) return;
    setSaving(true); setSaveError(null);
    try {
      await saveResult(user, payload);
      setSaved(true);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : 'Не удалось сохранить результат');
    } finally {
      setSaving(false);
    }
  }, [payload, user]);

  if (user?.role === 'admin') return <Navigate to="/admin" replace />;
  if (status === 'loading') return <Loader />;
  if (status === 'error') return <ErrorMessage message={error ?? ''} onRetry={refetch} />;

  if (done && outcome) {
    return <TestResult outcome={outcome} loggedIn={!!user} saved={saved} saving={saving} saveError={saveError} onSave={save} onRestart={restart} />;
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card className="p-6 md:p-8">
        <h1 className="sr-only">Профориентационный тест</h1>
        <TestProgress step={step} total={questions.length} answered={answered} />
        <AnimatePresence mode="wait">
          <TestQuestion key={q.id} question={q} selected={answers[q.id]} onSelect={select} />
        </AnimatePresence>
        <div className="mt-8 flex justify-between gap-3">
          <Button variant="ghost" onClick={back} disabled={step === 0}>Назад</Button>
          <Button onClick={next} disabled={!answers[q.id]}>{step === questions.length - 1 ? 'Узнать результат' : 'Далее'}</Button>
        </div>
      </Card>
      <TestAside step={step} answers={answers} reach={reach} onGo={goTo} />
    </div>
  );
}
