import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion, useInView } from 'framer-motion';
import { ArrowRight, ChevronDown, ClipboardList, Compass, Rocket, CalendarDays, Users, MapPin, BookOpen, BriefcaseBusiness, Lightbulb, GraduationCap } from 'lucide-react';
import { fetchSpecialities } from '@/api/specialities';
import { LINKS } from '@/data/links';
import { useFetch } from '@/hooks/useFetch';
import { buttonStyles } from '@/components/ui/Button';
import { Img } from '@/components/ui/Img';
import { LinkCard } from '@/components/ui/LinkCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { iconFor } from '@/utils/icons';
import { cn } from '@/utils/cn';
import type { Speciality } from '@/types';

const PH = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;
const MOSAIC = ['/images/students.webp', '/images/kai-scene.webp', '/images/kai-flag.webp', '/images/branch-building.webp'];

const STATS = [
  { to: 6, label: 'направлений подготовки' },
  { to: 2, label: 'формы обучения' },
  { to: 16, label: 'вопросов в тесте' },
  { to: 1932, label: 'год основания КАИ' },
];
const STEPS = [
  { icon: Compass, title: 'Изучи направления', text: 'Фото, описания, экзамены и карьера — всё о шести специальностях филиала.' },
  { icon: ClipboardList, title: 'Пройди тест', text: '16 вопросов покажут, какая область тебе ближе: техника, финансы, управление или безопасность.' },
  { icon: Rocket, title: 'Сделай шаг', text: 'Сохрани результат в кабинете и переходи к поступлению по ссылкам на официальные сайты.' },
];
const FAQ = [
  { q: 'Нужно ли проходить тест перед поступлением?', a: 'Нет. Тест — это ориентир, который помогает сузить выбор. Подача документов от него не зависит.' },
  { q: 'Результат теста окончательный?', a: 'Нет. Он показывает, какие области вам ближе по ответам. Решение стоит принимать, изучив программы и перечень экзаменов.' },
  { q: 'Как устроен тест?', a: '16 вопросов с четырьмя вариантами. Каждый ответ добавляет баллы одной из четырёх областей, а затем они пересчитываются в совпадение с каждой специальностью.' },
  { q: 'Где узнать условия приёма?', a: 'На официальном сайте филиала и университета — ссылки есть внизу страницы. Перечни экзаменов и количество мест лучше уточнять в приёмной комиссии.' },
];
const TILE = ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2'];
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.5 } };

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.5, onUpdate: (v) => setN(Math.round(v)) });
    return () => { controls.stop(); };
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

function Tile({ s, i }: { s: Speciality; i: number }) {
  const Icon = iconFor(s.code);
  const big = i === 0;
  return (
    <Link to={`/speciality/${s.id}`} className={cn('group relative block overflow-hidden rounded-2xl bg-navy text-white shadow-soft', TILE[i])}>
      <Img src={s.image} alt={s.title} accent={s.accent_color} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-brand/25 mix-blend-multiply" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" aria-hidden />
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 backdrop-blur"><Icon className="h-5 w-5" aria-hidden /></span>
        <div>
          <p className="font-mono text-xs text-sky-200">{s.code}</p>
          <h3 className={cn('mt-1 line-clamp-3 text-white', big ? 'text-3xl' : 'text-lg')}>{s.title}</h3>
          {big && <p className="mt-2 max-w-md text-sm text-slate-200">{s.tagline}</p>}
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-300">Подробнее <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const { data, status, error, refetch } = useFetch(fetchSpecialities);
  return (
    <div className="space-y-14">
      {/* HERO: текст + фотомозаика на всю высоту */}
      <section className="blueprint relative isolate overflow-hidden rounded-2xl bg-navy text-white shadow-lift">
        <div className="grid lg:grid-cols-[1.1fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="p-8 md:p-12 lg:p-14">
            <p className="border-l-4 border-brand-sky pl-3 text-sm font-semibold uppercase tracking-widest text-sky-200">Лениногорский филиал КНИТУ-КАИ</p>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
              <span className="block">Твоё будущее</span>
              <span className="mt-1 inline-block bg-brand-sky px-3 py-1 text-navy">начинается</span>
              <span className="mt-1 block">здесь</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">Выбирай направление осознанно: знакомься с профессиями, изучай учебные дисциплины и узнай, как сделать первый шаг к поступлению в Лениногорский филиал КНИТУ-КАИ.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/test" className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-brand-sky px-7 text-lg font-bold text-navy transition hover:brightness-110">Пройти тест <ArrowRight className="h-5 w-5" aria-hidden /></Link>
              <Link to="/specialities" className="inline-flex h-12 items-center justify-center rounded-control border border-white/30 bg-white/10 px-7 text-lg font-medium backdrop-blur transition hover:bg-white/20">Специальности</Link>
            </div>
          </motion.div>
          <div className="grid min-h-[300px] grid-cols-2 grid-rows-2 gap-1 lg:min-h-[460px]" aria-hidden>
            {MOSAIC.map((src, i) => (
              <div key={src} className="relative overflow-hidden">
                <Img src={src} alt="" className="h-full w-full transition duration-700 hover:scale-110" />
                <div className="absolute inset-0 bg-brand/30 mix-blend-multiply" />
                {i === 1 && <span className="absolute bottom-3 left-3 rounded-md bg-navy/85 px-3 py-1.5 text-xs font-semibold backdrop-blur">Студенческая среда</span>}
                {i === 2 && <span className="absolute left-3 top-3 rounded-md bg-brand-sky px-3 py-1.5 text-xs font-bold text-navy">Технологии и знания</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ЦИФРЫ + ЛЕНТА */}
      <section aria-label="В цифрах" className="-mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border bg-surface shadow-lift md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="border-b border-r p-5 text-center last:border-r-0 md:border-b-0">
            <p className="font-display text-4xl font-extrabold text-brand md:text-5xl"><CountUp to={s.to} /></p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </section>
      {/* BENTO СПЕЦИАЛЬНОСТЕЙ */}
      <section aria-labelledby="spec-h">
        <motion.div {...reveal} className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">Направления подготовки</p>
            <h2 id="spec-h" className="text-3xl md:text-4xl">Выбери своё будущее</h2>
          </div>
          <Link to="/specialities" className={buttonStyles({ variant: 'secondary' })}>Все специальности <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </motion.div>
        {status === 'loading' && <div className="grid auto-rows-[230px] gap-3 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-full rounded-2xl" />)}</div>}
        {status === 'error' && <ErrorMessage message={error ?? ''} onRetry={refetch} />}
        {status === 'success' && data && (
          <motion.div {...reveal} className="grid auto-rows-[230px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.map((s, i) => <Tile key={s.id} s={s} i={i} />)}
          </motion.div>
        )}
      </section>

      {/* ШАГИ */}
      <section aria-labelledby="how-h">
        <motion.h2 {...reveal} id="how-h" className="mb-6 text-3xl md:text-4xl">Три шага к выбору</motion.h2>
        <div className="grid gap-3 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div key={s.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.1 }} className="relative flex gap-4 overflow-hidden rounded-2xl border bg-surface p-6 shadow-soft">
              <span aria-hidden className="absolute -right-1 -top-3 font-display text-8xl font-extrabold text-brand/10">{i + 1}</span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand text-white"><s.icon className="h-6 w-6" aria-hidden /></span>
              <div>
                <h3 className="text-xl">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* О ФИЛИАЛЕ + FAQ */}
      <section className="grid gap-5 lg:grid-cols-2">
        <motion.div {...reveal} className="flex flex-col overflow-hidden rounded-2xl border bg-surface shadow-soft">
          <div className="relative aspect-[5/2] w-full overflow-hidden bg-surface-2">
            <Img src={'/images/branch-building.webp'} alt="Здание Лениногорского филиала КНИТУ-КАИ" className="h-full w-full object-cover object-center" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A3A]/15 to-transparent" />
          </div>
          <div className="p-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">О филиале</p>
            <h2 className="mt-1 text-2xl">Университет с историей, филиал рядом с домом</h2>
            <p className="mt-3 text-muted">КНИТУ-КАИ ведёт историю от Казанского авиационного института, основанного в 1932 году. Лениногорский филиал, по открытым данным, начинался в 1997 году как факультет, а в 2002-м получил статус филиала.</p>
            <a href="http://lfkai.ru/" target="_blank" rel="noopener noreferrer" className={buttonStyles({ className: 'mt-5' })}>Сайт филиала</a>
          </div>
        </motion.div>
        <motion.div {...reveal} className="space-y-3" aria-label="Частые вопросы">
          <h2 className="text-2xl">Частые вопросы</h2>
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-xl border bg-surface p-4 shadow-soft open:border-brand/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display font-bold">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </motion.div>
      </section>


      {/* ПУТЕВОДИТЕЛЬ АБИТУРИЕНТА */}
      <section aria-labelledby="guide-title" className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <div className="relative overflow-hidden rounded-2xl bg-[#0A2348] p-7 text-white shadow-lift md:p-9">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[26px] border-sky-400/10" />
          <p className="text-sm font-bold uppercase tracking-[.18em] text-sky-300">Путеводитель</p>
          <h2 id="guide-title" className="mt-3 text-3xl text-white md:text-4xl">Поступление — по шагам</h2>
          <p className="mt-4 text-slate-300">Собери информацию заранее, сравни направления и уточни актуальные правила приёма на официальных ресурсах университета.</p>
          <Link to="/admission" className="mt-7 inline-flex h-12 items-center gap-2 rounded-control bg-sky-400 px-6 font-bold text-[#071A3A] transition hover:bg-sky-300">Как поступить <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {icon:BookOpen,title:'Выбери направление',text:'Сравни учебные дисциплины, вступительные испытания и карьерные траектории.',to:'/specialities'},
            {icon:ClipboardList,title:'Пройди профтест',text:'Ответь на вопросы и посмотри, какие области деятельности тебе ближе.',to:'/test'},
            {icon:CalendarDays,title:'Проверь сроки',text:'Уточни даты подачи документов и этапы зачисления в приёмной комиссии.',to:'/admission'},
            {icon:Users,title:'Узнай о студенчестве',text:'Посмотри, какие возможности открываются во время учёбы.',to:'/life'},
          ].map((item)=>(
            <Link key={item.title} to={item.to} className="group rounded-2xl border bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand"><item.icon className="h-5 w-5"/></span>
              <h3 className="mt-4 text-lg">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand">Открыть раздел <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></span>
            </Link>
          ))}
        </div>
      </section>

      {/* ВОЗМОЖНОСТИ И КАРЬЕРА */}
      <section aria-labelledby="future-title" className="overflow-hidden rounded-2xl border bg-surface shadow-soft">
        <div className="grid lg:grid-cols-2">
          <div className="p-7 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[.16em] text-brand">От обучения к профессии</p>
            <h2 id="future-title" className="mt-2 text-3xl md:text-4xl">Знания, которые становятся делом</h2>
            <p className="mt-4 text-muted">В каталоге направлений собраны разные профессиональные сферы — от цифровых решений и инженерного проектирования до экономики, управления и охраны труда. Выбирай не только по названию: посмотри, чем занимаются специалисты каждый день.</p>
            <div className="mt-6 space-y-4">
              {[
                ['01','Разберись в интересах','Что тебе нравится: создавать, анализировать, организовывать или помогать?'],
                ['02','Сравни учебные планы','Изучи дисциплины и экзамены для каждого направления.'],
                ['03','Поговори с приёмной комиссией','Уточни конкурсные условия, документы, стоимость и сроки.'],
              ].map(([n,t,d])=>(
                <div key={n} className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-brand">{n}</span>
                  <div><h3 className="font-bold">{t}</h3><p className="text-sm text-muted">{d}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[320px]">
            <Img src={'/images/students.webp'} alt="Студент работает над инженерным проектом" className="absolute inset-0 h-full w-full"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#071A3A]/80 via-transparent to-transparent"/>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-widest text-sky-200">Твоя траектория</p>
              <p className="mt-1 text-2xl font-bold">Интерес → знания → профессия</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + ССЫЛКИ */}
      <section className="blueprint relative overflow-hidden rounded-2xl bg-navy p-8 text-white shadow-lift md:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl text-white md:text-4xl">Не знаешь, что выбрать?</h2>
            <p className="mt-3 text-slate-300">Ответь на вопросы о своих интересах и получи ориентир по профессиональным направлениям. Результат поможет начать знакомство со специальностями.</p>
            <Link to="/test" className="mt-6 inline-flex h-12 items-center gap-2 rounded-control bg-brand-sky px-7 text-lg font-bold text-navy transition hover:brightness-110">Начать тест <ArrowRight className="h-5 w-5" aria-hidden /></Link>
          </div>
          <div className="grid gap-3">{LINKS.map((l) => <LinkCard key={l.href} {...l} />)}</div>
        </div>
      </section>
    </div>
  );
}
