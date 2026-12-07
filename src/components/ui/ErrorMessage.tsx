import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

export function ErrorMessage({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-card border border-danger/30 bg-danger/5 p-8 text-center">
      <AlertTriangle className="h-8 w-8 text-danger" aria-hidden />
      <p className="font-medium">Что-то пошло не так</p>
      <p className="text-sm text-muted">{message}</p>
      {onRetry && <Button variant="secondary" size="sm" onClick={onRetry}>Повторить</Button>}
    </div>
  );
}
