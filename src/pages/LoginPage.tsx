import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthCard } from '@/components/auth/AuthCard';
import { LoginForm } from '@/components/auth/LoginForm';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/profile';
  // Редирект по факту появления пользователя — работает и при входе, и если уже вошли
  useEffect(() => { if (user) navigate(from, { replace: true }); }, [user, from, navigate]);

  return (
    <AuthCard title="Вход" footer={<>Нет аккаунта? <Link to="/register" className="font-medium text-brand hover:underline">Зарегистрироваться</Link></>}>
      <LoginForm />
    </AuthCard>
  );
}
