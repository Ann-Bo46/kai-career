import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Mail, User } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

const schema = z
  .object({
    name: z.string().trim().min(2, 'Введите имя (минимум 2 символа)'),
    email: z.string().min(1, 'Введите email').email('Введите корректный email'),
    password: z.string().min(6, 'Минимум 6 символов'),
    confirm: z.string().min(1, 'Повторите пароль'),
  })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'Пароли не совпадают' });
type Values = z.infer<typeof schema>;

export function RegisterForm() {
  const { register: signUp } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema), mode: 'onTouched' });

  const onSubmit = handleSubmit(async (v) => {
    setError(null);
    setInfo(null);
    const r = await signUp(v.name, v.email, v.password);
    if (r.error) setError(r.error);
    if (r.info) setInfo(r.info);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Input label="Имя" icon={User} autoComplete="name" error={errors.name?.message} {...register('name')} />
      <Input label="Email" type="email" icon={Mail} autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Input label="Пароль" type="password" icon={Lock} autoComplete="new-password" error={errors.password?.message} {...register('password')} />
      <Input label="Подтверждение пароля" type="password" icon={Lock} autoComplete="new-password" error={errors.confirm?.message} {...register('confirm')} />
      {error && <p role="alert" className="rounded-control bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
      {info && <p role="status" className="rounded-control bg-success/10 px-3 py-2 text-sm text-success">{info}</p>}
      <Button type="submit" className="w-full" loading={isSubmitting}>Создать аккаунт</Button>
    </form>
  );
}
