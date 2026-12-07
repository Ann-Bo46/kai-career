import { useState } from 'react';
import { cn } from '@/utils/cn';

/** Фото с запасным вариантом: если картинка не загрузилась — цветной градиент. */
export function Img({ src, alt, className, accent }: { src?: string; alt: string; className?: string; accent?: string }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) {
    return <div role="img" aria-label={alt} className={cn('bg-brand-gradient', className)} style={accent ? { background: `linear-gradient(135deg, ${accent}, #7C3AED)` } : undefined} />;
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={cn('object-cover', className)} />;
}
