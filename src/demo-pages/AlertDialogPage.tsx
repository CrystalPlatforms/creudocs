import { useState } from 'react';
import { AlertDialog, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const alertDialogCode = `import { AlertDialog } from '@crystalplatforms/creu';

<AlertDialog
  open
  onClose={() => {}}
  onConfirm={() => console.log('project deleted')}
  title="Delete this project?"
  confirmLabel="Delete"
>
  All documents, versions and comments will be permanently removed.
</AlertDialog>`;

export default function AlertDialogPage() {
  const [deleted, setDeleted] = useState(false);
  const [publish, setPublish] = useState(false);
  const [device, setDevice] = useState(false);
  const [confirmed, setConfirmed] = useState('nothing yet');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Alert Dialog</h1>
      </header>

      <section className="docs-section">
        <h2>Destructive</h2>
        <div className="docs-canvas">
          <Button variant="destructive" onClick={() => setDeleted(true)}>
            Delete project
          </Button>
        </div>
        <p className="docs-hint">Last action: {confirmed}</p>
        <AlertDialog
          open={deleted}
          onClose={() => setDeleted(false)}
          onConfirm={() => setConfirmed('project deleted')}
          title="Delete this project?"
          confirmLabel="Delete"
        >
          All documents, versions and comments will be permanently removed. This
          action cannot be undone.
        </AlertDialog>
      </section>

      <section className="docs-section">
        <h2>Non-destructive</h2>
        <div className="docs-canvas">
          <Button variant="accent" onClick={() => setPublish(true)}>
            Publish release
          </Button>
        </div>
        <AlertDialog
          open={publish}
          onClose={() => setPublish(false)}
          onConfirm={() => setConfirmed('release published')}
          title="Publish version 2.4?"
          confirmLabel="Publish"
          destructive={false}
        >
          The release will become visible to all workspace members immediately.
        </AlertDialog>
      </section>

      <section className="docs-section">
        <h2>Custom labels</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setDevice(true)}>
            Remove device
          </Button>
        </div>
        <AlertDialog
          open={device}
          onClose={() => setDevice(false)}
          onConfirm={() => setConfirmed('device removed')}
          title="Remove this device?"
          confirmLabel="Remove"
          cancelLabel="Keep it"
        >
          The device will be signed out of your account and lose access.
        </AlertDialog>
      </section>
      <DocsCodeBlock code={alertDialogCode} />
    </article>
  );
}
