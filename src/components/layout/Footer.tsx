import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { LINKS } from '@/data/links';

export function Footer() {
  return (
    <footer className="mt-12 border-t bg-surface-2/60 py-12">
      <div className="container grid gap-10 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-extrabold"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white"><GraduationCap className="h-5 w-5" aria-hidden /></span>КНИТУ-КАИ</p>
          <p className="mt-3 text-sm text-muted">Лениногорский филиал. Помогаем абитуриентам выбрать направление подготовки.</p>
        </div>
        <nav aria-label="Разделы сайта">
          <p className="mb-3 font-display font-bold">Разделы</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-brand" to="/specialities">Специальности</Link></li>
            <li><Link className="hover:text-brand" to="/test">Тест на профориентацию</Link></li>
            <li><Link className="hover:text-brand" to="/admission">Поступление</Link></li>
            <li><Link className="hover:text-brand" to="/life">Студенческая жизнь</Link></li>
            <li><Link className="hover:text-brand" to="/profile">Личный кабинет</Link></li>
          </ul>
        </nav>
        <nav aria-label="Полезные ссылки">
          <p className="mb-3 font-display font-bold">Полезные ссылки</p>
          <ul className="space-y-2 text-sm text-muted">
            {LINKS.map((l) => <li key={l.href}><a className="hover:text-brand" href={l.href} target="_blank" rel="noopener noreferrer">{l.title} ↗</a></li>)}
          </ul>
        </nav>
      </div>
      <p className="container mt-10 text-center text-xs text-muted">© {new Date().getFullYear()} Учебный проект «Профориентация КНИТУ-КАИ». Материалы о приёме требуют проверки по официальным источникам.</p>
    </footer>
  );
}
