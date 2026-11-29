import { useState } from 'react';
import { Alert, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconRocket } from '@tabler/icons-react';

const alertCode = `import { Alert } from '@crystalplatforms/creu';

<Alert title="Published" variant="success">
  Version 2.4 is now visible to all workspace members.
</Alert>
<Alert title="Storage almost full" variant="warning">
  You have used 90% of your plan.
</Alert>`;

export default function AlertPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Alert</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Alert title="Draft saved" variant="info">
            Your changes are stored locally and synced when you go back online.
          </Alert>
          <Alert title="Published" variant="success">
            Version 2.4 is now visible to all workspace members.
          </Alert>
          <Alert title="Storage almost full" variant="warning">
            You have used 90% of your plan. Old snapshots will be pruned soon.
          </Alert>
          <Alert title="Payment failed" variant="destructive">
            We could not charge your card. Update billing details to avoid losing data.
          </Alert>
        </div>
      </section>

      <section className="docs-section">
        <h2>Body only</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Alert variant="info">Sync started — you can keep working.</Alert>
          <Alert variant="warning">This document has unsaved changes.</Alert>
        </div>
      </section>

      <section className="docs-section">
        <h2>Custom icon</h2>
        <div className="docs-canvas">
          <Alert
            variant="success"
            title="Release ready"
            icon={<IconRocket size={18} stroke={1.75} aria-hidden />}
          >
            All checks passed. Ship it when you are ready.
          </Alert>
        </div>
      </section>

      <section className="docs-section">
        <h2>Dismissible</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          {dismissed ? (
            <Button
              variant="bordered"
              onClick={() => setDismissed(false)}
              style={{ alignSelf: 'flex-start' }}
            >
              Bring the alert back
            </Button>
          ) : (
            <Alert
              variant="warning"
              title="Session expires soon"
              onDismiss={() => setDismissed(true)}
              dismissible
            >
              You will be signed out in 10 minutes. Save your work.
            </Alert>
          )}
        </div>
      </section>
      <DocsCodeBlock code={alertCode} />
    </article>
  );
}
