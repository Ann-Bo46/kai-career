import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LogOut, MapPin, School, Trash2, User as UserIcon } from 'lucide-react';
import { deleteResult, listResults } from '@/api/results';
import { fetchSpecialities } from '@/api/specialities';
import { useAuth } from '@/hooks/useAuth';
import { useFetch } from '@/hooks/useFetch';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Loader } from '@/components/ui/Loader';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { EmptyState } from '@/components/ui/EmptyState';
import type { User } from '@/types';
import { Link } from 'react-router-dom';
import { buttonStyles } from '@/components/ui/Button';

const schema = z.object({
  full_name: z.string().trim().min(2, 'Введите имя'),
  city: z.string().trim().max(60, 'Не длиннее 60 символов'),
  school: z.string().trim().max(100, 'Не длиннее 100 символов'),
});
type Values = z.infer<typeof schema>;

function ProfileForm({ user }: { user: User }) {
  const { updateProfile } = useAuth();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { full_name: user.full_name ?? '', city: user.city ?? '', school: user.school ?? '' },
  });
  const onSubmit = handleSubmit(async (v) => {
    const r = await updateProfile({ full_name: v.full_name, city: v.city || null, school: v.school || null });
    setMsg(r.error ? { ok: false, text: r.error } : { ok: true, text: 'Профиль сохранён' });
  });
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 md:grid-cols-3">
      <Input label="Имя" icon={UserIcon} error={errors.full_name?.message} {...register('full_name')} />
      <Input label="Город" icon={MapPin} error={errors.city?.message} {...register('city')} />
      <Input label="Школа" icon={School} error={errors.school?.message} {...register('school')} />
      <div className="flex items-center gap-4 md:col-span-3">
        <Button type="submit" loading={isSubmitting}>Сохранить</Button>
        {msg && <p role="status" className={msg.ok ? 'text-sm text-success' : 'text-sm text-danger'}>{msg.text}</p>}
      </div>
    </form>
  );
}

function ResultsSection({ user }: { user: User }) {
  const results = useFetch(() => listResults(user), [user.id]);
  const specs = useFetch(fetchSpecialities);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const confirmDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await deleteResult(user, toDelete);
      results.refetch();
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  if (results.status === 'loading' || specs.status === 'loading') return <Loader />;
  if (results.status === 'error') return <ErrorMessage message={results.error ?? ''} onRetry={results.refetch} />;
  if (results.status === 'empty') return <EmptyState title="Пока нет результатов" text="Пройдите тест, и результат появится здесь." action={<Link to="/test" className={buttonStyles({ size: 'sm' })}>Пройти тест</Link>} />;

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2">
        {(results.data ?? []).map((r) => {
          const s = specs.data?.find((x) => x.id === r.recommended_speciality_id);
          return (
            <motion.li key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="text-sm text-muted">{new Date(r.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  <p className="mt-1 font-display font-bold">{s ? s.title : 'Специальность'}</p>
                  {s && <p className="font-mono text-sm text-muted">{s.code}</p>}
                  <Badge className="mt-3" color={s?.accent_color}>Совпадение {r.score}%</Badge>
                </div>
                <Button variant="ghost" size="sm" aria-label="Удалить результат" onClick={() => setToDelete(r.id)}><Trash2 className="h-4 w-4 text-danger" /></Button>
              </Card>
            </motion.li>
          );
        })}
      </ul>
      <Modal open={!!toDelete} onClose={() => setToDelete(null)} title="Удалить результат?">
        <p className="text-muted">Это действие нельзя отменить.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setToDelete(null)}>Отмена</Button>
          <Button variant="danger" loading={deleting} onClick={confirmDelete}>Удалить</Button>
        </div>
      </Modal>
    </>
  );
}

export default function ProfilePage() {
  const { user, logout } = useAuth();
  if (!user) return null; // ProtectedRoute уже не пустит сюда гостей
  const name = user.full_name || user.email;
  return (
    <>
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={name} size={64} />
          <div>
            <h1 className="text-3xl">Привет, {name.split(' ')[0]}!</h1>
            <p className="text-muted">{user.email}</p>
          </div>
        </div>
        <Button variant="secondary" onClick={() => void logout()}><LogOut className="h-4 w-4" aria-hidden /> Выйти</Button>
      </header>
      <section aria-labelledby="results-h" className="mb-12">
        <h2 id="results-h" className="mb-4 text-2xl">История тестов</h2>
        <ResultsSection user={user} />
      </section>
      <section aria-labelledby="profile-h">
        <h2 id="profile-h" className="mb-4 text-2xl">Профиль</h2>
        <Card className="p-6"><ProfileForm user={user} /></Card>
      </section>
    </>
  );
}
