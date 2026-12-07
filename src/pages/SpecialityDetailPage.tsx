import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, ChevronRight, ClipboardList, Landmark } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fetchSpecialities, getSpeciality } from '@/api/specialities';
import { LINKS } from '@/data/links';
import { useFetch } from '@/hooks/useFetch';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Img } from '@/components/ui/Img';
import { LinkCard } from '@/components/ui/LinkCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { EmptyState } from '@/components/ui/EmptyState';
import { buttonStyles } from '@/components/ui/Button';
import { SpecialityCard } from '@/components/specialities/SpecialityCard';
import { iconFor } from '@/utils/icons';

function Side({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 flex items-center gap-2 text-base"><Icon className="h-4 w-4 text-brand" aria-hidden />{title}</h3>
      {children}
    </div>
  );
}
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.55 } };

export default function SpecialityDetailPage() {
  const { id = '' } = useParams();
  const { data: s, status, error, refetch } = useFetch(() => getSpeciality(id), [id]);
  const all = useFetch(fetchSpecialities);

  if (status === 'loading') return <div role="status" className="space-y-4"><Skeleton className="h-6 w-48" /><Skeleton className="h-96 w-full" /><Skeleton className="h-40 w-full" /></div>;
  if (status === 'error') return <ErrorMessage message={error ?? ''} onRetry={refetch} />;
  if (!s) return <EmptyState title="Специальность не найдена" action={<Link to="/specialities" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>Ко всем специальностям</Link>} />;

  const Icon = iconFor(s.code);
  const others = (all.data ?? []).filter((x) => x.id !== s.id).slice(0, 3);
  return (
    <>
      <nav aria-label="Хлебные крошки" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted">
        <Link to="/" className="hover:text-brand">Главная</Link><ChevronRight className="h-4 w-4" aria-hidden />
        <Link to="/specialities" className="hover:text-brand">Специальности</Link><ChevronRight className="h-4 w-4" aria-hidden />
        <span className="text-fg">{s.code}</span>
      </nav>

      <section className="relative overflow-hidden rounded-2xl text-white shadow-lift">
        <Img src={s.image} alt={s.title} accent={s.accent_color} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" aria-hidden />
        <div className="relative flex min-h-[380px] flex-col justify-end p-6 sm:p-10 md:min-h-[480px]">
          <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lift" style={{ background: s.accent_color }}><Icon className="h-7 w-7" aria-hidden /></span>
          <p className="font-mono text-white/80">{s.code}</p>
          <h1 className="max-w-3xl text-3xl text-white md:text-5xl">{s.title}</h1>
          {s.tagline && <p className="mt-3 max-w-2xl text-lg text-white/90">{s.tagline}</p>}
          <div className="mt-4 flex flex-wrap gap-2">{s.forms.map((f) => <Badge key={f} className="border-white/30 bg-white/20 text-white">{f}</Badge>)}</div>
        </div>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          <motion.section {...reveal}>
            <h2 className="text-3xl">О направлении</h2>
            {(s.long ?? [s.description]).map((p) => <p key={p.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-muted">{p}</p>)}
          </motion.section>

          {s.highlights && (
            <section aria-label="Чему вы научитесь" className="grid gap-4 sm:grid-cols-3">
              {s.highlights.map((h, i) => (
                <motion.div key={h.title} {...reveal} transition={{ duration: 0.55, delay: i * 0.1 }}>
                  <Card className="h-full p-5">
                    <span className="font-display text-4xl font-extrabold" style={{ color: s.accent_color }}>0{i + 1}</span>
                    <h3 className="mt-2 text-lg">{h.title}</h3>
                    <p className="mt-1 text-sm text-muted">{h.text}</p>
                  </Card>
                </motion.div>
              ))}
            </section>
          )}

          {s.gallery && (
            <section aria-label="Фотографии" className="grid gap-4 sm:grid-cols-2">
              {s.gallery.map((g, i) => (
                <motion.div key={g} {...reveal} transition={{ duration: 0.55, delay: i * 0.1 }} className="group overflow-hidden rounded-card shadow-soft">
                  <Img src={g} alt={`${s.title} — фото ${i + 1}`} accent={s.accent_color} className="h-60 w-full transition duration-500 group-hover:scale-105" />
                </motion.div>
              ))}
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card className="space-y-6 p-6">
            <Side icon={ClipboardList} title="Вступительные экзамены"><ul className="space-y-1 text-sm text-muted">{s.exams.map((e) => <li key={e}>• {e}</li>)}</ul></Side>
            <Side icon={BookOpen} title="Профильные предметы"><div className="flex flex-wrap gap-2">{s.subjects.map((x) => <Badge key={x} color={s.accent_color}>{x}</Badge>)}</div></Side>
            <Side icon={Briefcase} title="Кем работать"><p className="text-sm text-muted">{s.career}</p></Side>
            <Side icon={Landmark} title="Бюджетные места"><p className="text-sm text-muted">{s.budget_places != null ? `${s.budget_places} мест` : 'Уточняйте в приёмной комиссии.'}</p></Side>
            <Link to="/test" className={buttonStyles({ className: 'w-full' })}>Пройти тест</Link>
          </Card>
          <div className="space-y-3">{LINKS.slice(0, 2).map((l) => <LinkCard key={l.href} {...l} />)}</div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="mt-20" aria-labelledby="more-h">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="more-h" className="text-3xl">Другие направления</h2>
            <Link to="/specialities" className="inline-flex items-center gap-1 font-semibold text-brand">Все <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{others.map((o) => <SpecialityCard key={o.id} s={o} />)}</div>
        </section>
      )}
    </>
  );
}
