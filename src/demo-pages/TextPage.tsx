import { Text } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { stack } from './demo-helpers';

const textCode = `import { Text } from '@crystalplatforms/creu';

<Text size="lg">Large paragraph</Text>
<Text tone="muted">Muted paragraph</Text>`;

export default function TextPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Text</h1>
      </header>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas" style={stack}>
          <Text size="lg">Text lg</Text>
          <Text size="md">Text md</Text>
          <Text size="sm">Text sm</Text>
          <Text size="xs">Text xs</Text>
        </div>
      </section>

      <section className="docs-section">
        <h2>Tones</h2>
        <div className="docs-canvas" style={stack}>
          <Text>Default paragraph</Text>
          <Text tone="muted">Muted paragraph</Text>
          <Text tone="accent">Accent paragraph</Text>
          <Text tone="destructive">Destructive paragraph</Text>
        </div>
      </section>

      <section className="docs-section">
        <h2>In paragraph</h2>
        <div className="docs-canvas" style={stack}>
          <Text style={{ maxWidth: 420 }}>
            Creu is a component library with a light neumorphic touch. Every primitive shares
            the same tokens, so pages assembled from them feel like one surface.
          </Text>
        </div>
      </section>
      <DocsCodeBlock code={textCode} />
    </article>
  );
}
