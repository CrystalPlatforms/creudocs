import { Badge } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const badgeCode = `import { Badge } from '@crystalplatforms/creu';

<Badge variant="accent" dot>Online</Badge>
<Badge variant="destructive">Failed</Badge>`;

export default function BadgePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Badge</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <Badge>Neutral</Badge>
          <Badge variant="accent">Active</Badge>
          <Badge variant="destructive">Blocked</Badge>
        </div>
      </section>

      <section className="docs-section">
        <h2>With dot</h2>
        <div className="docs-canvas">
          <Badge dot>Offline</Badge>
          <Badge variant="accent" dot>Online</Badge>
          <Badge variant="destructive" dot>Failed</Badge>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Badge size="sm" variant="accent">Small</Badge>
          <Badge size="md" variant="accent">Medium</Badge>
          <Badge size="sm">Small neutral</Badge>
          <Badge size="md">Medium neutral</Badge>
        </div>
      </section>

      <section className="docs-section">
        <h2>Numbers</h2>
        <div className="docs-canvas">
          <Badge variant="accent">3</Badge>
          <Badge variant="accent">12</Badge>
          <Badge variant="destructive">99+</Badge>
        </div>
      </section>
      <DocsCodeBlock code={badgeCode} />
    </article>
  );
}
