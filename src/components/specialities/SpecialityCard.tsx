import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Img } from '@/components/ui/Img';
import { iconFor } from '@/utils/icons';
import type { Speciality } from '@/types';

// memo: карточка не перерисовывается, пока не изменится сама специальность
export const SpecialityCard = memo(function SpecialityCard({ s }: { s: Speciality }) {
  const Icon = iconFor(s.code);
  return (
    <Card hover className="group relative flex h-full flex-col overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <Img src={s.image} alt={s.title} accent={s.accent_color} className="h-full w-full transition duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-brand/25 mix-blend-multiply" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" aria-hidden />
        <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lift" style={{ background: s.accent_color }}><Icon className="h-5 w-5" aria-hidden /></span>
        <span className="absolute bottom-3 left-4 font-mono text-sm text-white/90">{s.code}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl">
          <Link to={`/speciality/${s.id}`} className="after:absolute after:inset-0 focus-visible:after:rounded-card">{s.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{s.tagline ?? s.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">{s.forms.map((f) => <Badge key={f} color={s.accent_color}>{f}</Badge>)}</div>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Подробнее <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
      </div>
    </Card>
  );
});
