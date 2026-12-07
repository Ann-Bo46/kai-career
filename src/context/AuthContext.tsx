import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { supabase } from '@/api/supabase';
import type { User } from '@/types';

export interface AuthResult {
  error?: string;
  info?: string;
}
type ProfileFields = Pick<User, 'full_name' | 'city' | 'school'>;

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (p: ProfileFields) => Promise<AuthResult>;
}
export const AuthContext = createContext<AuthContextValue | null>(null);

/* ---------- локальный режим (без Supabase): пользователи в localStorage ---------- */
interface LocalUser extends ProfileFields {
  id: string;
  hash: string;
}
const USERS_KEY = 'kai_users';
const SESSION_KEY = 'kai_session';
const readUsers = (): Record<string, LocalUser> => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '{}') as Record<string, LocalUser>;
  } catch {
    return {};
  }
};
const writeUsers = (u: Record<string, LocalUser>) => localStorage.setItem(USERS_KEY, JSON.stringify(u));
async function sha(s: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
const isConfiguredAdmin = (email: string) => (import.meta.env.VITE_ADMIN_EMAILS as string | undefined)?.split(',').map(x => x.trim().toLowerCase()).includes(email.toLowerCase()) ?? false;
const toUser = (email: string, u: LocalUser): User => ({ id: u.id, email, full_name: u.full_name, city: u.city, school: u.school, role: isConfiguredAdmin(email) ? 'admin' : 'user' });

function mapError(m: string): string {
  if (/already registered/i.test(m)) return 'Этот email уже занят';
  if (/invalid login/i.test(m)) return 'Неверный email или пароль';
  if (/not confirmed/i.test(m)) return 'Подтвердите email по ссылке из письма';
  if (/password/i.test(m)) return 'Слишком слабый пароль';
  if (/email/i.test(m)) return 'Некорректный email';
  return `Ошибка: ${m}`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = supabase;
    if (sb) {
      const { data } = sb.auth.onAuthStateChange((_event, session) => {
        if (!session) {
          setUser(null);
          setLoading(false);
          return;
        }
        const { id, email } = session.user;
        // запрос выносим из колбэка, чтобы не словить взаимную блокировку supabase-js
        setTimeout(async () => {
          const { data: p } = await sb.from('profiles').select('full_name,city,school,role').eq('id', id).maybeSingle();
          setUser({ id, email: email ?? '', full_name: p?.full_name ?? null, city: p?.city ?? null, school: p?.school ?? null, role: p?.role === 'admin' ? 'admin' : 'user' });
          setLoading(false);
        }, 0);
      });
      return () => data.subscription.unsubscribe();
    }
    const email = localStorage.getItem(SESSION_KEY);
    const u = email ? readUsers()[email] : undefined;
    setUser(u && email ? toUser(email, u) : null);
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return error ? { error: mapError(error.message) } : {};
    }
    const k = email.toLowerCase();
    const u = readUsers()[k];
    if (!u || u.hash !== (await sha(password))) return { error: 'Неверный email или пароль' };
    localStorage.setItem(SESSION_KEY, k);
    setUser(toUser(k, u));
    return {};
  }, []);

  const register = useCallback(async (name: string, email: string, password: string): Promise<AuthResult> => {
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
      if (error) return { error: mapError(error.message) };
      if (!data.session) return { info: 'Мы отправили письмо — подтвердите email, затем войдите.' };
      return {};
    }
    const k = email.toLowerCase();
    const users = readUsers();
    if (users[k]) return { error: 'Этот email уже занят' };
    const u: LocalUser = { id: crypto.randomUUID(), hash: await sha(password), full_name: name, city: null, school: null };
    writeUsers({ ...users, [k]: u });
    localStorage.setItem(SESSION_KEY, k);
    setUser(toUser(k, u));
    return {};
  }, []);

  const logout = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    else {
      localStorage.removeItem(SESSION_KEY);
      setUser(null);
    }
  }, []);

  const updateProfile = useCallback(
    async (p: ProfileFields): Promise<AuthResult> => {
      if (!user) return { error: 'Нет активной сессии' };
      if (supabase) {
        const { error } = await supabase.from('profiles').update(p).eq('id', user.id);
        if (error) return { error: error.message };
      } else {
        const users = readUsers();
        if (users[user.email]) writeUsers({ ...users, [user.email]: { ...users[user.email], ...p } });
      }
      setUser({ ...user, ...p });
      return {};
    },
    [user],
  );

  const value = useMemo(() => ({ user, loading, login, register, logout, updateProfile }), [user, loading, login, register, logout, updateProfile]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
