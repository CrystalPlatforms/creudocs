import { useState } from 'react';
import { Banner, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconSparkles } from '@tabler/icons-react';

const bannerCode = `import { Button, Banner } from '@crystalplatforms/creu';

<Banner
  variant="info"
  title="New version available"
  action={<Button variant="accent" size="sm">Reload</Button>}
>
  Reload the page to pick up version 2.4 of the editor.
</Banner>`;

export default function BannerPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Banner</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Banner variant="neutral" title="Scheduled maintenance">
            The workspace will be read-only on Sunday between 02:00 and 04:00 UTC.
          </Banner>
          <Banner variant="info" title="New version available">
            Reload the page to pick up version 2.4 of the editor.
          </Banner>
          <Banner variant="warning" title="Approaching your plan limit">
            You have used 90% of your document quota for this month.
          </Banner>
          <Banner variant="destructive" title="Connection lost">
            Changes are saved locally and will sync once you are back online.
          </Banner>
        </div>
      </section>

      <section className="docs-section">
        <h2>With action</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Banner
            variant="info"
            icon={<IconSparkles size={18} stroke={1.75} aria-hidden />}
            title="Try the new AI editor"
            action={
              <Button variant="accent" size="sm">
                Enable
              </Button>
            }
          >
            Draft, rewrite and summarize without leaving your document.
          </Banner>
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
              Bring the banner back
            </Button>
          ) : (
            <Banner
              variant="warning"
              title="Session expires soon"
              dismissible
              onDismiss={() => setDismissed(true)}
            >
              You will be signed out in 10 minutes.
            </Banner>
          )}
        </div>
      </section>
      <DocsCodeBlock code={bannerCode} />
    </article>
  );
}
