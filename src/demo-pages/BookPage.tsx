import { IconBook2, IconComponents, IconPalette } from '@tabler/icons-react';
import { Book } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { size: 18, stroke: 1.75, 'aria-hidden': true } as const;
const stack = { flexDirection: 'column', alignItems: 'flex-start', gap: '12px' } as const;
const stay = (event: { preventDefault: () => void }) => event.preventDefault();

const bookCode = `import { Book } from '@crystalplatforms/creu';

<Book
  href="/docs"
  title="Quick start"
  description="Install Creu and render your first component."
/>`;

export default function BookPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Book</h1>
      </header>

      <section className="docs-section">
        <h2>Books</h2>
        <div className="docs-canvas" style={stack}>
          <Book href="#" onClick={stay} title="Quick start" description="Install Creu and render your first component." />
          <Book href="#" onClick={stay} title="Components" description="Browse the full catalog of primitives." />
          <Book href="#" onClick={stay} title="Theming" description="Tokens, light mode, and the CRS-Theme." />
        </div>
        <p className="docs-note">The links are demo stubs — they do not navigate.</p>
      </section>

      <section className="docs-section">
        <h2>With icon</h2>
        <div className="docs-canvas" style={stack}>
          <Book href="#" onClick={stay} title="Quick start" leading={<IconBook2 {...iconProps} />}>
            Install Creu and render your first component.
          </Book>
          <Book href="#" onClick={stay} title="Components" description="Browse the full catalog of primitives." leading={<IconComponents {...iconProps} />} />
          <Book href="#" onClick={stay} title="Theming" description="Tokens, light mode, and the CRS-Theme." leading={<IconPalette {...iconProps} />} />
        </div>
      </section>
      <DocsCodeBlock code={bookCode} />
    </article>
  );
}
