import { ErrorState, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const errorStateCode = `import { Button, ErrorState } from '@crystalplatforms/creu';

<ErrorState
  title="Couldn't load documents"
  description="Check your connection and try again."
  action={<Button variant="accent" size="sm">Try again</Button>}
/>`;

export default function ErrorStatePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Error State</h1>
      </header>

      <section className="docs-section">
        <h2>With retry</h2>
        <div className="docs-canvas">
          <ErrorState
            title="Couldn't load documents"
            action={
              <Button variant="accent" size="sm">
                Try again
              </Button>
            }
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Title only</h2>
        <div className="docs-canvas">
          <ErrorState title="Upload failed" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Compact</h2>
        <div className="docs-canvas">
          <ErrorState
            size="sm"
            title="Failed to load"
            action={
              <Button variant="bordered" size="sm">
                Retry
              </Button>
            }
          />
        </div>
      </section>
      <DocsCodeBlock code={errorStateCode} />
    </article>
  );
}
