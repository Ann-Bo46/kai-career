import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Printer, RotateCcw } from 'lucide-react';
import { LINKS } from '@/data/links';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Img } from '@/components/ui/Img';
import { iconFor } from '@/utils/icons';
import { CATEGORIES, CATEGORY_LABEL, type TestOutcome } from '@/utils/testScoring';
import { cn } from '@/utils/cn';

interface Props {
  outcome: TestOutcome;
  loggedIn: boolean;
  saved: boolean;
  saving: boolean;
  saveError: string | null;
  onSave: () => void;
  onRestart: () => void;
}

function Bar({ value, color = '#0B5FFF' }: { value: number; color?: string }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-surface-2">
      <motion.div className="h-full rounded-full" style={{ background: color }} initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} />
    </div>
  );
}

const ghost = 'inline-flex h-11 items-center justify-center gap-2 rounded-control border border-white/30 bg-white/10 px-5 font-medium text-white backdrop-blur transition hover:bg-white/20';

export function TestResult({ outcome, loggedIn, saved, saving, saveError, onSave, onRestart }: Props) {
  const { ranked, shares } = outcome;
  const s = ranked[0].speciality;
  const percent = ranked[0].percent;
  const Icon = iconFor(s.code);
  const C = 2 * Math.PI * 54;

  return (
    <article className="space-y-5">
      {/* ШАПКА РЕЗУЛЬТАТА */}
      <section className="blueprint relative isolate overflow-hidden rounded-2xl bg-navy text-white shadow-lift">
        <Img src={s.image} alt="" accent={s.accent_color} className="absolute inset-0 -z-10 h-full w-full opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-brand/40" aria-hidden />
        <div className="grid items-center gap-8 p-6 md:p-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="border-l-4 border-brand-sky pl-3 text-sm font-semibold uppercase tracking-widest text-sky-200">Ваш результат профориентации</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-sky text-navy"><Icon className="h-6 w-6" aria-hidden /></span>
              <span className="font-mono text-lg text-sky-200">{s.code}</span>
            </div>
            <h1 className="mt-3 max-w-3xl text-3xl text-white md:text-5xl">{s.title}</h1>
            {s.tagline && <p className="mt-3 max-w-2xl text-lg text-slate-200">{s.tagline}</p>}
            <div className="mt-6 flex flex-wrap gap-3 print:hidden">
              <Link to={`/speciality/${s.id}`} className="inline-flex h-11 items-center gap-2 rounded-control bg-brand-sky px-5 font-semibold text-navy transition hover:brightness-110">Страница специальности <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              {loggedIn ? (
                <Button onClick={onSave} loading={saving} disabled={saved}>{saved ? <><CheckCircle2 className="h-4 w-4" aria-hidden /> Сохранено</> : 'Сохранить в профиль'}</Button>
              ) : (
                <Link to="/login" className={ghost}>Войти, чтобы сохранить</Link>
              )}
              <button type="button" onClick={() => window.print()} className={ghost}><Printer className="h-4 w-4" aria-hidden /> Печать / PDF</button>
              <button type="button" onClick={onRestart} className={ghost}><RotateCcw className="h-4 w-4" aria-hidden /> Заново</button>
            </div>
            {saveError && <p role="alert" className="mt-3 text-sm text-red-300">{saveError}</p>}
          </div>
          <div className="relative mx-auto h-48 w-48 shrink-0 rounded-full bg-white/5 backdrop-blur" role="img" aria-label={`Совпадение ${percent} процентов`}>
            <svg viewBox="0 0 120 120" className="-rotate-90">
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="9" />
              <motion.circle cx="60" cy="60" r="54" fill="none" stroke="#38BDF8" strokeWidth="9" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - percent / 100) }} transition={{ duration: 1.2, ease: 'easeOut' }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-5xl font-extrabold">{percent}%</span>
              <span className="text-xs uppercase tracking-wider text-sky-200">совпадение</span>
            </div>
          </div>
        </div>
      </section>

      {/* АНАЛИТИКА */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-6">
          <h2 className="mb-1 text-xl">Ваш профиль интересов</h2>
          <p className="mb-5 text-sm text-muted">Как распределились ваши ответы по четырём областям.</p>
          <div className="space-y-4">
            {CATEGORIES.map((c) => (
              <div key={c}>
                <div className="mb-1.5 flex justify-between text-sm"><span>{CATEGORY_LABEL[c]}</span><strong>{Math.round(shares[c] * 100)}%</strong></div>
                <Bar value={Math.round(shares[c] * 100)} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="mb-1 text-xl">Все направления</h2>
          <p className="mb-5 text-sm text-muted">Рейтинг совпадения с вашими ответами.</p>
          <ol className="space-y-3">
            {ranked.map((r, i) => (
              <li key={r.speciality.id}>
                <Link to={`/speciality/${r.speciality.id}`} className="group block">
                  <div className="mb-1 flex justify-between gap-3 text-sm">
                    <span className={cn('line-clamp-1 group-hover:text-brand', i === 0 && 'font-semibold')}>{i + 1}. {r.speciality.title}</span>
                    <strong>{r.percent}%</strong>
                  </div>
                  <Bar value={r.percent} color={i === 0 ? '#0B5FFF' : r.speciality.accent_color} />
                </Link>
              </li>
            ))}
          </ol>
        </Card>

        <Card className="p-6">
          <h2 className="mb-4 text-xl">Что дальше</h2>
          <p className="mb-2 text-sm font-semibold">Вступительные экзамены</p>
          <ul className="mb-4 space-y-1 text-sm text-muted">{s.exams.map((e) => <li key={e}>• {e}</li>)}</ul>
          <p className="mb-2 text-sm font-semibold">Профильные предметы</p>
          <div className="mb-4 flex flex-wrap gap-2">{s.subjects.map((x) => <Badge key={x} color={s.accent_color}>{x}</Badge>)}</div>
          <p className="mb-1 text-sm font-semibold">Кем работать</p>
          <p className="mb-5 text-sm text-muted">{s.career}</p>
          <div className="flex flex-col gap-2 print:hidden">
            {LINKS.slice(0, 2).map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand hover:underline">{l.title} ↗</a>)}
          </div>
        </Card>
      </div>

      {/* ПОДРОБНЕЕ */}
      <Card className="grid gap-6 overflow-hidden p-0 lg:grid-cols-[1.2fr_1fr]">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl">Почему это направление подходит</h2>
          {(s.long ?? [s.description]).map((p) => <p key={p.slice(0, 20)} className="mt-3 text-muted">{p}</p>)}
          {s.highlights && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {s.highlights.map((h) => (
                <li key={h.title} className="rounded-xl bg-ice p-3 dark:bg-surface-2">
                  <p className="font-display font-bold text-brand">{h.title}</p>
                  <p className="mt-1 text-xs text-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid min-h-[260px] grid-cols-2 gap-1">
          {(s.gallery ?? []).slice(0, 2).map((g, i) => <Img key={g} src={g} alt={`${s.title} — фото ${i + 1}`} accent={s.accent_color} className="h-full w-full" />)}
        </div>
      </Card>
    </article>
  );
}
