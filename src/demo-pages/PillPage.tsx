import { Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const pillCode = `import { Pill } from '@crystalplatforms/creu';

<Pill variant="accent" dot>Online</Pill>
<Pill variant="destructive">99+</Pill>`;

export default function PillPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Pill</h1>
      </header>

        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <Pill>Neutral</Pill>
          </div>
          <div className="docs-canvas">
            <Pill variant="accent">Active variant 2</Pill>
            <Pill variant="destructive">Blocked variant 2</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <Pill size="sm">Small</Pill>
            <Pill size="md">Medium</Pill>
          </div>
          <div className="docs-canvas">
            <Pill size="sm" variant="accent">Small variant 2</Pill>
            <Pill size="md" variant="accent">Medium variant 2</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>With dot</h2>
          <div className="docs-canvas">
            <Pill dot>Away</Pill>
            <Pill size="sm" dot>Draft</Pill>
          </div>
          <div className="docs-canvas">
            <Pill variant="accent" dot>Online variant 2</Pill>
            <Pill variant="destructive" dot>Failed variant 2</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Numbers</h2>
          <div className="docs-canvas">
            <Pill>8</Pill>
            <Pill size="sm">24</Pill>
          </div>
          <div className="docs-canvas">
            <Pill variant="accent">12</Pill>
            <Pill variant="destructive" size="sm">99+ variant 2</Pill>
          </div>
        </section>
      <DocsCodeBlock code={pillCode} />
    </article>
  );
}
