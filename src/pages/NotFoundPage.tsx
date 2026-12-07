import { Link } from 'react-router-dom';
import { buttonStyles } from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <p className="text-gradient font-display text-8xl font-extrabold md:text-9xl">404</p>
      <h1 className="mt-4 text-2xl">Страница не найдена</h1>
      <p className="mx-auto mt-2 max-w-md text-muted">Возможно, ссылка устарела или в адресе опечатка.</p>
      <Link to="/" className={buttonStyles({ size: 'lg', className: 'mt-8' })}>На главную</Link>
    </div>
  );
}
