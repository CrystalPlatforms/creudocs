import { useState } from 'react';
import { Toast, Button } from '../creu';
import type { ToastVariant } from '../creu';

interface DemoToast {
  id: number;
  variant: ToastVariant;
  withAction: boolean;
}

let nextId = 1;

export default function ToastPage() {
  const [toasts, setToasts] = useState<DemoToast[]>([]);

  const push = (variant: ToastVariant, withAction = false) => {
    const id = nextId++;
    setToasts((current) => [...current, { id, variant, withAction }]);
  };

  const remove = (id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Toast</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => push('info', true)}>
            Info
          </Button>
          <Button variant="accent" onClick={() => push('success')}>
            Success
          </Button>
          <Button variant="bordered" onClick={() => push('warning')}>
            Warning
          </Button>
          <Button variant="destructive" onClick={() => push('destructive')}>
            Error
          </Button>
        </div>
        <p className="docs-hint">Click a few times — toasts stack in the bottom-right and auto-dismiss after 4 seconds.</p>
      </section>

      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          open
          onClose={() => remove(toast.id)}
          variant={toast.variant}
          title={
            toast.variant === 'destructive' ? 'Something went wrong'
              : toast.variant === 'success' ? 'Changes saved'
                : toast.variant === 'warning' ? 'Storage almost full'
                  : 'Document deleted'
          }
          action={toast.withAction ? (
            <Button variant="plain" size="sm">
              Undo
            </Button>
          ) : undefined}
        >
          {toast.variant === 'destructive' ? 'Please try again in a moment.'
            : toast.variant === 'warning' ? 'Old snapshots will be pruned soon.'
              : 'Moved to trash for 30 days.'}
        </Toast>
      ))}
    </article>
  );
}
