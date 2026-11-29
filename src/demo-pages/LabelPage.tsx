import { Label } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { stack } from './demo-helpers';

const labelCode = `import { Label } from '@crystalplatforms/creu';

<Label htmlFor="email">Email address</Label>`;

export default function LabelPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Label</h1>
      </header>

      <section className="docs-section">
        <h2>Labels</h2>
        <div className="docs-canvas" style={stack}>
          <Label>Project name</Label>
          <Label>Email address</Label>
          <Label>Working folder</Label>
        </div>
      </section>

      <section className="docs-section">
        <h2>Tones</h2>
        <div className="docs-canvas" style={stack}>
          <Label>Default label</Label>
          <Label tone="muted">Muted label</Label>
          <Label tone="destructive">Destructive label</Label>
        </div>
      </section>
      <DocsCodeBlock code={labelCode} />
    </article>
  );
}
