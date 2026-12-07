import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Mail } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

const schema = z.object({
  email: z.string().min(1, 'Введите email').email('Введите корректный email'),
  password: z.string().min(6, 'Минимум 6 символов'),
});
type Values = z.infer<typeof schema>;

export function LoginForm() {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema), mode: 'onTouched' });

  const onSubmit = handleSubmit(async (v) => {
    setError(null);
    const r = await login(v.email, v.password);
    if (r.error) setError(r.error); // при успехе страница сама перенаправит (см. LoginPage)
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Input label="Email" type="email" icon={Mail} autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Input label="Пароль" type="password" icon={Lock} autoComplete="current-password" error={errors.password?.message} {...register('password')} />
      {error && <p role="alert" className="rounded-control bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
      <Button type="submit" className="w-full" loading={isSubmitting}>Войти</Button>
    </form>
  );
}
