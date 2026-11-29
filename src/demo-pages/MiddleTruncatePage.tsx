import { MiddleTruncate, Text } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const stack = { flexDirection: 'column', alignItems: 'flex-start', gap: '8px' } as const;

const middleTruncateCode = `import { MiddleTruncate } from '@crystalplatforms/creu';

<MiddleTruncate length={28}>src/creu/components/FloatingActionButton.tsx</MiddleTruncate>`;

export default function MiddleTruncatePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Middle Truncate</h1>
      </header>

      <section className="docs-section">
        <h2>Truncated</h2>
        <div className="docs-canvas" style={stack}>
          <MiddleTruncate>src/creu/components/FloatingActionButton.tsx</MiddleTruncate>
          <MiddleTruncate>9f2c8a44-1d3e-4b7a-9c2f-6e8d1a5b7c90.json</MiddleTruncate>
        </div>
        <p className="docs-note">Hover a value to see the full text in a tooltip.</p>
      </section>

      <section className="docs-section">
        <h2>Lengths</h2>
        <div className="docs-canvas" style={stack}>
          <MiddleTruncate length={16}>creudocs-theme-local-storage-key</MiddleTruncate>
          <MiddleTruncate length={32}>creudocs-theme-local-storage-key</MiddleTruncate>
        </div>
      </section>

      <section className="docs-section">
        <h2>Short value</h2>
        <div className="docs-canvas">
          <Text>
            The entry file is <MiddleTruncate>README.md</MiddleTruncate> — short values stay
            untouched.
          </Text>
        </div>
      </section>
      <DocsCodeBlock code={middleTruncateCode} />
    </article>
  );
}
