import { StatusDot } from '../creu';
import CollapsibleSection from '../components/CollapsibleSection';

const row = { display: 'inline-flex', alignItems: 'center', gap: '8px' } as const;

export default function StatusDotPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Status Dot</h1>
      </header>

      <CollapsibleSection title="Variant 1">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <span style={row}>
              <StatusDot />
              <span>Idle</span>
            </span>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <StatusDot size="sm" />
            <StatusDot size="md" />
            <StatusDot size="lg" />
          </div>
        </section>

        <section className="docs-section">
          <h2>Pulse</h2>
          <div className="docs-canvas">
            <StatusDot pulse />
            <StatusDot pulse size="lg" />
          </div>
          <p className="docs-note">The pulse ring turns off under reduced motion.</p>
        </section>

        <section className="docs-section">
          <h2>With text</h2>
          <div className="docs-canvas">
            <span style={row}>
              <StatusDot />
              <span>Draft saved</span>
            </span>
            <span style={row}>
              <StatusDot size="lg" />
              <span>Sync paused</span>
            </span>
          </div>
        </section>
      </CollapsibleSection>

      <CollapsibleSection title="Variant 2">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <span style={row}>
              <StatusDot variant="accent" />
              <span>Online variant 2</span>
            </span>
            <span style={row}>
              <StatusDot variant="destructive" />
              <span>Error variant 2</span>
            </span>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <StatusDot variant="accent" size="sm" />
            <StatusDot variant="accent" size="md" />
            <StatusDot variant="accent" size="lg" />
          </div>
        </section>

        <section className="docs-section">
          <h2>Pulse</h2>
          <div className="docs-canvas">
            <StatusDot variant="accent" pulse />
            <StatusDot variant="destructive" pulse size="lg" />
          </div>
          <p className="docs-note">Carry an accessible name with the label prop.</p>
        </section>

        <section className="docs-section">
          <h2>With text</h2>
          <div className="docs-canvas">
            <span style={row}>
              <StatusDot variant="accent" pulse />
              <span>Connected variant 2</span>
            </span>
            <span style={row}>
              <StatusDot variant="destructive" pulse size="lg" />
              <span>Connection lost variant 2</span>
            </span>
          </div>
        </section>
      </CollapsibleSection>
    </article>
  );
}
