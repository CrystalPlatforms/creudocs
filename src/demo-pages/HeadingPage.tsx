import { Heading } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { stack } from './demo-helpers';

const headingCode = `import { Heading } from '@crystalplatforms/creu';

<Heading level={2}>Level two</Heading>
<Heading level={3} tone="muted">Muted subtitle</Heading>`;

export default function HeadingPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Heading</h1>
      </header>

      <section className="docs-section">
        <h2>Levels</h2>
        <div className="docs-canvas" style={stack}>
          <Heading level={1}>Level one</Heading>
          <Heading level={2}>Level two</Heading>
          <Heading level={3}>Level three</Heading>
          <Heading level={4}>Level four</Heading>
          <Heading level={5}>Level five</Heading>
          <Heading level={6}>Level six</Heading>
        </div>
      </section>

      <section className="docs-section">
        <h2>Families</h2>
        <div className="docs-canvas" style={stack}>
          <Heading level={3}>Sans heading</Heading>
          <Heading level={3} family="serif">Serif heading</Heading>
        </div>
      </section>

      <section className="docs-section">
        <h2>Tones</h2>
        <div className="docs-canvas" style={stack}>
          <Heading level={3}>Default heading</Heading>
          <Heading level={3} tone="muted">Muted heading</Heading>
          <Heading level={3} tone="accent">Accent heading</Heading>
        </div>
      </section>
      <DocsCodeBlock code={headingCode} />
    </article>
  );
}
