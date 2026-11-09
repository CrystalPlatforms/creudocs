import { Marker } from '../creu';
import CollapsibleSection from '../components/CollapsibleSection';

export default function MarkerPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Marker</h1>
      </header>

      <CollapsibleSection title="Variant 1">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <p style={{ margin: 0 }}>
              Reply to the <Marker>review comment</Marker> before Friday.
            </p>
          </div>
        </section>

        <section className="docs-section">
          <h2>Multiple highlights</h2>
          <div className="docs-canvas">
            <p style={{ margin: 0 }}>
              The <Marker>first</Marker> draft shipped, the <Marker>second</Marker> is in review.
            </p>
          </div>
        </section>

        <section className="docs-section">
          <h2>Line break</h2>
          <div className="docs-canvas">
            <p style={{ margin: 0, maxWidth: 320 }}>
              <Marker>
                This highlight wraps across two lines and keeps clean corners on both of them.
              </Marker>
            </p>
          </div>
        </section>
      </CollapsibleSection>

      <CollapsibleSection title="Variant 2">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <p style={{ margin: 0 }}>
              The release is <Marker variant="accent">on track variant 2</Marker>.
            </p>
            <p style={{ margin: 0 }}>
              The invoice is <Marker variant="destructive">overdue variant 2</Marker>.
            </p>
          </div>
        </section>

        <section className="docs-section">
          <h2>In paragraph</h2>
          <div className="docs-canvas">
            <p style={{ margin: 0 }}>
              Keep the <Marker variant="accent">session notes variant 2</Marker> next to the
              recording so nothing gets lost.
            </p>
          </div>
        </section>
      </CollapsibleSection>
    </article>
  );
}
