import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

// code-splitting: каждая страница грузится отдельным чанком
const HomePage = lazy(() => import('@/pages/HomePage'));
const AdmissionPage = lazy(() => import('@/pages/AdmissionPage'));
const LifePage = lazy(() => import('@/pages/LifePage'));
const SpecialitiesPage = lazy(() => import('@/pages/SpecialitiesPage'));
const SpecialityDetailPage = lazy(() => import('@/pages/SpecialityDetailPage'));
const TestPage = lazy(() => import('@/pages/TestPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/RegisterPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const AdminPage = lazy(() => import('@/pages/AdminPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="specialities" element={<SpecialitiesPage />} />
        <Route path="admission" element={<AdmissionPage />} />
        <Route path="life" element={<LifePage />} />
        <Route path="speciality/:id" element={<SpecialityDetailPage />} />
        <Route path="test" element={<TestPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
