import { LoadingDots } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const loadingDotsCode = `import { LoadingDots } from '@crystalplatforms/creu';

<span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
  Assistant is typing
  <LoadingDots size="sm" aria-label="Assistant is typing" />
</span>`;

export default function LoadingDotsPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Loading Dots</h1>
      </header>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <LoadingDots size="sm" />
          <LoadingDots size="md" />
          <LoadingDots size="lg" />
        </div>
      </section>

      <section className="docs-section">
        <h2>As typing indicator</h2>
        <div className="docs-canvas">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 'var(--creu-text-md)' }}>
            Assistant is typing
            <LoadingDots size="sm" aria-label="Assistant is typing" />
          </span>
        </div>
      </section>
      <DocsCodeBlock code={loadingDotsCode} />
    </article>
  );
}
