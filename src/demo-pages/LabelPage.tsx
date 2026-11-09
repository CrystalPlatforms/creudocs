import { Label } from '../creu';

const stack = { flexDirection: 'column', alignItems: 'flex-start' } as const;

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
    </article>
  );
}
