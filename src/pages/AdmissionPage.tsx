import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, CalendarDays, ClipboardCheck, MessageCircle, ExternalLink, AlertCircle } from 'lucide-react';
import { buttonStyles } from '@/components/ui/Button';
import { LINKS } from '@/data/links';

const steps = [
  { icon: ClipboardCheck, title: 'Определи направление', text: 'Изучи специальности, сравни дисциплины и выбери несколько подходящих вариантов.' },
  { icon: FileText, title: 'Подготовь документы', text: 'Заранее уточни в приёмной комиссии актуальный перечень документов и требования к их оформлению.' },
  { icon: CalendarDays, title: 'Проверь сроки и испытания', text: 'Даты приёма, перечень вступительных испытаний и минимальные баллы могут меняться каждый год — сверяй их с официальными правилами.' },
  { icon: MessageCircle, title: 'Задай вопросы', text: 'Уточни количество мест, форму обучения, стоимость и способы подачи документов напрямую в филиале.' },
];

export default function AdmissionPage() {
  const [detailsOpen, setDetailsOpen] = useState(false);
  return <div className="space-y-10">
    <section className="relative overflow-hidden rounded-2xl bg-[#0A2348] p-8 text-white shadow-lift md:p-12">
      <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[38px] border-sky-400/10"/>
      <p className="text-sm font-bold uppercase tracking-[.18em] text-sky-300">Абитуриенту · Лениногорск</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
        <span className="block">Поступление начинается</span>
        <span className="mt-1 block text-sky-300">с правильного вопроса</span>
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-slate-300">Понятный маршрут от выбора направления до общения с приёмной комиссией Лениногорского филиала КНИТУ-КАИ.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/specialities" className="inline-flex h-12 items-center gap-2 rounded-control bg-sky-400 px-6 font-bold text-[#071A3A]">Выбрать специальность <ArrowRight className="h-4 w-4"/></Link>
        <a href="http://lfkai.ru/" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-control border border-white/25 px-6 font-semibold text-white hover:bg-white/10">Официальный сайт <ExternalLink className="h-4 w-4"/></a>
      </div>
    </section>
    <section>
      <div className="mb-6"><p className="text-sm font-bold uppercase tracking-widest text-brand">План действий</p><h2 className="mt-1 text-3xl md:text-4xl">Четыре шага к подаче документов</h2></div>
      <div className="grid gap-4 sm:grid-cols-2">
        {steps.map((s,i)=><article key={s.title} className="rounded-2xl border bg-surface p-6 shadow-soft">
          <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand"><s.icon className="h-6 w-6"/></span><span className="font-mono text-3xl font-bold text-brand/20">0{i+1}</span></div>
          <h3 className="mt-5 text-xl">{s.title}</h3><p className="mt-2 text-sm text-muted">{s.text}</p>
        </article>)}
      </div>
    </section>
    <section className="grid gap-5 lg:grid-cols-[1fr_.8fr]">
      <div className="rounded-2xl border bg-surface p-7 shadow-soft">
        <h2 className="text-2xl">Что важно уточнить</h2>
        <ul className="mt-5 space-y-3 text-sm text-muted">
          {['Перечень вступительных испытаний по выбранному направлению','Минимальные баллы и конкурсная ситуация','Количество бюджетных и платных мест','Формы и сроки подачи документов','Стоимость обучения и варианты оплаты','Возможность обучения по очной или заочной форме'].map(x=><li key={x} className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand"/>{x}</li>)}
        </ul>
      </div>
      <aside className="rounded-2xl bg-amber-50 p-7 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100">
        <AlertCircle className="h-7 w-7"/>
        <h2 className="mt-3 text-xl">Проверь актуальность</h2>
        <p className="mt-2 text-sm leading-relaxed">Эта страница — навигационная памятка, а не официальный регламент приёма. Правила, даты, проходные баллы, перечень документов и стоимость меняются. Перед подачей документов обязательно проверь информацию на сайте филиала и в приёмной комиссии.</p>
        <button type="button" onClick={() => setDetailsOpen(v => !v)} aria-expanded={detailsOpen} className="mt-4 inline-flex items-center rounded-control border border-amber-900/20 px-4 py-2 text-sm font-bold transition hover:bg-amber-900/10 dark:border-amber-100/20 dark:hover:bg-amber-100/10">{detailsOpen ? 'Скрыть' : 'Подробнее'}</button>
        {detailsOpen && <div className="mt-4 space-y-2 border-t border-amber-900/15 pt-4 text-sm leading-relaxed dark:border-amber-100/15"><p><b>Что именно нужно проверить:</b> актуальные направления и профили, контрольные цифры приёма, бюджетные и платные места, вступительные испытания и минимальные баллы.</p><p><b>Где проверять:</b> на официальном сайте университета и филиала, а также напрямую в приёмной комиссии. Если данные на разных ресурсах отличаются, запроси подтверждение у приёмной комиссии.</p><p>Информация на этой странице носит справочный характер и не заменяет официальные правила приёма текущего года.</p><a className="inline-flex items-center gap-2 font-bold underline" href="http://lfkai.ru/" target="_blank" rel="noreferrer">Перейти на сайт филиала <ExternalLink className="h-4 w-4"/></a></div>}
      </aside>
    </section>
    <section className="rounded-2xl border bg-surface p-7 shadow-soft">
      <h2 className="text-2xl">Официальные ресурсы</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">{LINKS.map(l=><a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded-xl bg-surface-2/70 p-4 transition hover:bg-brand/10"><span><b className="block">{l.title}</b><span className="text-sm text-muted">{l.text}</span></span><ExternalLink className="h-4 w-4 shrink-0 text-brand"/></a>)}</div>
    </section>
  </div>;
}
