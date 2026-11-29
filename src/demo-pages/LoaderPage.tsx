import { Loader } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const loaderCode = `import { Loader } from '@crystalplatforms/creu';

<Loader size="sm" aria-label="Loading documents" />
<Loader size="lg" aria-label="Loading documents" />`;

export default function LoaderPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Loader</h1>
      </header>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Loader size="sm" />
          <Loader size="md" />
          <Loader size="lg" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Inline with text</h2>
        <div className="docs-canvas">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 'var(--creu-text-md)' }}>
            <Loader size="sm" aria-label="Loading documents" />
            Loading documents…
          </span>
        </div>
      </section>
      <DocsCodeBlock code={loaderCode} />
    </article>
  );
}
