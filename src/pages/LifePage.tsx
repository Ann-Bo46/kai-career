import { Link } from 'react-router-dom';
import { ArrowRight, Users, Lightbulb, BriefcaseBusiness, BookOpen, Compass } from 'lucide-react';
import { Img } from '@/components/ui/Img';

const cards=[
 {icon:BookOpen,title:'Учёба и практика',text:'Разбирайся в профильных дисциплинах, пробуй применять знания на учебных и практических задачах.'},
 {icon:Users,title:'Командная работа',text:'Обменивайся идеями, учись договариваться и вместе доводи проекты до результата.'},
 {icon:Lightbulb,title:'Проекты и инициативы',text:'Развивай собственные идеи, ищи решения и формируй портфолио учебных работ.'},
 {icon:BriefcaseBusiness,title:'Профессиональный старт',text:'Знакомься с карьерными направлениями и требованиями работодателей в выбранной сфере.'},
];
export default function LifePage(){
 return <div className="space-y-10">
  <section className="relative isolate overflow-hidden rounded-2xl bg-[#0A2348] text-white shadow-lift">
   <Img src="/images/students.webp" alt="Студенты общаются в университете" className="absolute inset-0 -z-20 h-full w-full opacity-35"/>
   <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071A3A] via-[#071A3A]/85 to-[#071A3A]/25"/>
   <div className="max-w-3xl p-8 md:p-14"><p className="text-sm font-bold uppercase tracking-[.18em] text-sky-300">Студенческая жизнь</p><h1 className="mt-4 text-4xl font-extrabold text-white md:text-6xl">Университет — больше, чем пары</h1><p className="mt-5 text-lg text-slate-200">Это время, чтобы пробовать новое, находить единомышленников, развивать навыки и постепенно строить собственную профессиональную историю.</p><Link to="/specialities" className="mt-7 inline-flex h-12 items-center gap-2 rounded-control bg-sky-400 px-6 font-bold text-[#071A3A]">Посмотреть направления <ArrowRight className="h-4 w-4"/></Link></div>
  </section>
  <section><p className="text-sm font-bold uppercase tracking-widest text-brand">Возможности</p><h2 className="mt-1 text-3xl md:text-4xl">Прокачивай не только знания</h2><div className="mt-6 grid gap-4 sm:grid-cols-2">{cards.map(c=><article key={c.title} className="rounded-2xl border bg-surface p-6 shadow-soft"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand"><c.icon className="h-6 w-6"/></span><h3 className="mt-4 text-xl">{c.title}</h3><p className="mt-2 text-sm text-muted">{c.text}</p></article>)}</div></section>
  <section className="grid gap-5 md:grid-cols-2"><Img src="/images/kai-scene.webp" alt="Студенты работают вместе" className="h-72 w-full rounded-2xl"/><div className="flex flex-col justify-center rounded-2xl bg-surface-2/70 p-7"><Compass className="h-8 w-8 text-brand"/><h2 className="mt-3 text-2xl">Найди свой формат</h2><p className="mt-3 text-muted">Уточняй у представителей филиала, какие студенческие объединения, мероприятия, практики и проектные активности доступны в текущем учебном году.</p><p className="mt-3 text-sm text-muted">Конкретные мероприятия и условия участия могут меняться — проверяй объявления филиала.</p><a href="http://lfkai.ru/" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-bold text-brand">Новости филиала <ArrowRight className="h-4 w-4"/></a></div></section>
 </div>
}
