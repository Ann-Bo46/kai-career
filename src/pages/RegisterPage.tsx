import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthCard } from '@/components/auth/AuthCard';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { useAuth } from '@/hooks/useAuth';

export default function RegisterPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => { if (user) navigate('/profile', { replace: true }); }, [user, navigate]);

  return (
    <AuthCard title="Регистрация" footer={<>Уже есть аккаунт? <Link to="/login" className="font-medium text-brand hover:underline">Войти</Link></>}>
      <RegisterForm />
    </AuthCard>
  );
}
