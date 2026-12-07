import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Avatar } from '@/components/ui/Avatar';
import { buttonStyles } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';

const LINKS = [
  { to: '/', label: 'Главная' },
  { to: '/specialities', label: 'Специальности' },
  { to: '/test', label: 'Тест' },
  { to: '/admission', label: 'Поступление' },
  { to: '/life', label: 'Студенческая жизнь' },
];
const linkCls = ({ isActive }: { isActive: boolean }) =>
  cn('rounded-control px-2.5 py-2 text-[13px] font-semibold transition-colors hover:text-brand', isActive ? 'text-brand' : 'text-muted');

export function Header() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  const name = user?.full_name || user?.email || '';

  return (
    <header className="glass sticky top-0 z-40 border-b">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Профориентация КНИТУ-КАИ — на главную">
          <img src="/images/kai-logo.png" alt="Логотип КНИТУ-КАИ" className="h-9 w-auto max-w-[116px] object-contain" />
          <span className="font-display font-extrabold leading-tight">
            КНИТУ-КАИ
            <span className="block text-xs font-medium text-muted">Профориентация</span>
          </span>
        </Link>

        <nav aria-label="Основная навигация" className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          {user ? (
            <>
            {user.role === 'admin' && <Link to="/admin" className={buttonStyles({ variant: 'secondary', size: 'sm' })}><ShieldCheck className="h-4 w-4"/> Админ</Link>}
            <Link to="/profile" className="flex items-center gap-2 rounded-control p-1.5 transition hover:bg-surface-2" aria-label="Личный кабинет">
              <Avatar name={name} />
              <span className="hidden max-w-[10rem] truncate text-sm font-medium sm:block">{name}</span>
            </Link>
            </>
          ) : (
            <>
              <Link to="/login" className={buttonStyles({ variant: 'ghost', size: 'sm' })}>Войти</Link>
              <Link to="/register" className={cn(buttonStyles({ size: 'sm' }), 'hidden sm:inline-flex')}>Регистрация</Link>
            </>
          )}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-control text-muted hover:bg-surface-2 md:hidden"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Мобильная навигация" className="overflow-hidden border-t md:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div className="container flex flex-col py-2">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={(s) => cn(linkCls(s), 'py-3 text-base')}>{l.label}</NavLink>
              ))}
              {user?.role === 'admin' && <NavLink to="/admin" className={(s) => cn(linkCls(s), 'py-3 text-base')}>Панель администратора</NavLink>}
              {!user && <NavLink to="/register" className={(s) => cn(linkCls(s), 'py-3 text-base')}>Регистрация</NavLink>}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
