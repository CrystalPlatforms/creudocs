import { useState } from 'react';
import { Button, DestructiveActionModal } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const destructiveActionModalCode = `import { Button, DestructiveActionModal } from '@crystalplatforms/creu';

<DestructiveActionModal
  trigger={<Button variant="destructive">Delete project</Button>}
  title="Delete this project?"
  body="All documents, versions and comments will be permanently removed. This cannot be undone."
  confirmLabel="Delete project"
  onConfirm={() => console.log('project deleted')}
/>`;

export default function DestructiveActionModalPage() {
  const [status, setStatus] = useState('nothing yet');
  const [deviceOpen, setDeviceOpen] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Destructive Action Modal</h1>
      </header>

      <section className="docs-section">
        <h2>Trigger</h2>
        <div className="docs-canvas">
          <DestructiveActionModal
            trigger={<Button variant="destructive">Delete project</Button>}
            title="Delete this project?"
            body="All documents, versions and comments will be permanently removed. This cannot be undone."
            confirmLabel="Delete project"
            onConfirm={() => setStatus('project deleted')}
          />
        </div>
        <p className="docs-note" aria-live="polite">Last action: {status}</p>
      </section>

      <section className="docs-section">
        <h2>Type to confirm</h2>
        <div className="docs-canvas">
          <DestructiveActionModal
            trigger={<Button variant="destructive">Delete workspace</Button>}
            title="Delete the workspace “Atlas Field Notes”?"
            body="Seven members lose access immediately, and the 312 documents inside are removed after 30 days."
            confirmLabel="Delete workspace"
            confirmPhrase="Atlas Field Notes"
            onConfirm={() => setStatus('workspace deleted')}
          />
        </div>
        <p className="docs-note">The confirm button stays disabled until the typed name matches. Focus starts in the field; Escape and Cancel close without acting.</p>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setDeviceOpen(true)}>
            Remove this device
          </Button>
          <DestructiveActionModal
            open={deviceOpen}
            onOpenChange={setDeviceOpen}
            title="Remove this device?"
            body="The device will be signed out of your account and lose access to the workspace."
            confirmLabel="Remove device"
            onConfirm={() => setStatus('device removed')}
          />
        </div>
        <p className="docs-note">The same component with a controlled open state; without a trigger it is opened from anywhere in the app.</p>
      </section>

      <section className="docs-section">
        <h2>Custom labels</h2>
        <div className="docs-canvas">
          <DestructiveActionModal
            trigger={<Button variant="destructive">Archive 14 drafts</Button>}
            title="Archive 14 drafts?"
            body={
              <>
                Archived drafts are hidden from the editor but kept for a year. You can restore them
                one by one from the archive.
              </>
            }
            confirmLabel="Archive drafts"
            cancelLabel="Keep editing"
            size="md"
            onConfirm={() => setStatus('drafts archived')}
          />
        </div>
      </section>
      <DocsCodeBlock code={destructiveActionModalCode} />
    </article>
  );
}
