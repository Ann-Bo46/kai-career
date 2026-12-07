import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface Props {
  title: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthCard({ title, children, footer }: Props) {
  return (
    <div className="relative isolate mx-auto flex max-w-lg justify-center py-6">
      <div aria-hidden className="absolute -z-10 h-72 w-72 rounded-full bg-brand-sky/25 blur-3xl" />
      <Card className="w-full p-8">
        <Link to="/" className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft" aria-label="На главную">
          <GraduationCap className="h-6 w-6" aria-hidden />
        </Link>
        <h1 className="mb-6 text-center text-3xl">{title}</h1>
        {children}
        <p className="mt-6 text-center text-sm text-muted">{footer}</p>
      </Card>
    </div>
  );
}
