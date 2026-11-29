import { useEffect, useRef, useState } from 'react';
import { Button, Toast } from '../creu';
import type { ToastVariantOrLoading } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

interface DemoToast {
  id: number;
  variant: ToastVariantOrLoading;
  title: string;
  body: string;
  withAction: boolean;
  limit: number;
  /** false = the toast animates out; it leaves the list only in onExited. */
  open: boolean;
}

interface DemoCopy {
  variant: ToastVariantOrLoading;
  title: string;
  body: string;
  withAction?: boolean;
}

const COPY: Record<string, DemoCopy> = {
  info: { variant: 'info', title: 'Document deleted', body: 'Moved to trash for 30 days.', withAction: true },
  success: { variant: 'success', title: 'Changes saved', body: 'Moved to trash for 30 days.' },
  warning: { variant: 'warning', title: 'Storage almost full', body: 'Old snapshots will be pruned soon.' },
  destructive: { variant: 'destructive', title: 'Something went wrong', body: 'Please try again in a moment.' },
  loading: { variant: 'loading', title: 'Loading…', body: 'The promise is running.' },
  loaded: { variant: 'success', title: 'This is a success toast!', body: 'Data loaded successfully.' },
  failed: { variant: 'destructive', title: 'Something went wrong', body: 'Please try again.' },
};

const STACK_ORDER: DemoCopy[] = [COPY.info, COPY.success, COPY.warning, COPY.destructive, COPY.info];
const PROMISE_MS = 1500;
const PUSH_STAGGER_MS = 120;

let nextId = 1;

const toastCode = `import { Button, Toast } from '@crystalplatforms/creu';

<Toast open variant="success" title="Changes saved" onClose={() => {}}>
  Moved to trash for 30 days.
</Toast>
<Toast
  open
  variant="info"
  title="Document deleted"
  onClose={() => {}}
  action={<Button variant="plain" size="sm">Undo</Button>}
>
  Moved to trash for 30 days.
</Toast>`;

export default function ToastPage() {
  const [toasts, setToasts] = useState<DemoToast[]>([]);
  const timersRef = useRef<number[]>([]);

  // Fake promises and staggered adds — timers are cleaned up when leaving the page.
  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const push = (copy: DemoCopy, limit = 3): number => {
    const id = nextId++;
    setToasts((current) => [
      ...current,
      { id, variant: copy.variant, title: copy.title, body: copy.body, withAction: Boolean(copy.withAction), limit, open: true },
    ]);
    return id;
  };

  const patch = (id: number, changes: Partial<DemoToast>) => {
    setToasts((current) => current.map((toast) => (toast.id === id ? { ...toast, ...changes } : toast)));
  };

  const runPromise = (fails: boolean) => {
    const id = push(COPY.loading);
    later(() => patch(id, fails ? COPY.failed : COPY.loaded), PROMISE_MS);
  };

  const pushFive = (limit: number) => {
    STACK_ORDER.forEach((copy, index) => {
      later(() => push({ ...copy, withAction: false, title: `Toast ${index + 1} of 5`, body: limit > 3 ? 'Limit set to 5 on this toast.' : 'Older toasts wait behind the limit.' }, limit), index * PUSH_STAGGER_MS);
    });
  };

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Toast</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => push(COPY.info)}>
            Info
          </Button>
          <Button variant="bordered" onClick={() => push(COPY.success)}>
            Success
          </Button>
          <Button variant="bordered" onClick={() => push(COPY.warning)}>
            Warning
          </Button>
          <Button variant="destructive" onClick={() => push(COPY.destructive)}>
            Error
          </Button>
        </div>
        <p className="docs-note">Click a few times: the newest toast sits in front, older ones peek out behind it. Hover the pile or Tab into it to expand.</p>
      </section>

      <section className="docs-section">
        <h2>Promise</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => runPromise(false)}>
            Run promise
          </Button>
          <Button variant="bordered" onClick={() => runPromise(true)}>
            Run failing promise
          </Button>
        </div>
        <p className="docs-note">The toast shows a spinner while the promise runs (1.5 s) and no timer ticks. Once it settles, the toast switches to the result and the 4-second timer starts.</p>
      </section>

      <section className="docs-section">
        <h2>Stack</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => pushFive(3)}>
            Push 5 toasts
          </Button>
          <Button variant="bordered" onClick={() => pushFive(5)}>
            Push 5 with limit 5
          </Button>
        </div>
        <p className="docs-note">At most three toasts are visible (limit prop, default 3); the rest wait behind and slide forward as the front ones dismiss. The pile takes the limit of its newest toast. Hover the pile or Tab into it: the three newest open up and a fourth shows above them, half-faded into the background, hinting that more are waiting. Drag a toast right or down to dismiss it, or press Escape.</p>
      </section>

      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          open={toast.open}
          onClose={() => patch(toast.id, { open: false })}
          onExited={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}
          variant={toast.variant}
          title={toast.title}
          limit={toast.limit}
          action={toast.withAction ? (
            <Button variant="plain" size="sm">
              Undo
            </Button>
          ) : undefined}
        >
          {toast.body}
        </Toast>
      ))}
      <DocsCodeBlock code={toastCode} />
    </article>
  );
}
