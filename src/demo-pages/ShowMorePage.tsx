import { ShowMore, Text } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { stack } from './demo-helpers';

const width = { width: 460, maxWidth: '100%' } as const;

const showMoreCode = `import { ShowMore, Text } from '@crystalplatforms/creu';

<ShowMore collapsedHeight={120}>
  <Text>The rest of this story is hidden until the reader asks for it.</Text>
</ShowMore>`;

export default function ShowMorePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Show More</h1>
      </header>

      <section className="docs-section">
        <h2>Show more</h2>
        <div className="docs-canvas" style={stack}>
          <ShowMore style={width}>
            <Text>
              Creu started as a set of buttons with a light neumorphic touch: a resting surface
              without a shadow, a hover that reveals the border, and a press that sinks the
              element into itself. Those three states grew into a full library.
            </Text>
            <Text tone="muted">
              Every primitive shares the same tokens, so pages assembled from them read as one
              continuous surface rather than a stack of separate widgets.
            </Text>
          </ShowMore>
        </div>
      </section>

      <section className="docs-section">
        <h2>Custom labels</h2>
        <div className="docs-canvas" style={stack}>
          <ShowMore style={width} moreLabel="Read the rest" lessLabel="Collapse" collapsedHeight={56}>
            <Text>
              The demo above collapses at 56 pixels this time, so the control appears sooner
              and the labels follow whatever wording fits the page you are building.
            </Text>
          </ShowMore>
        </div>
      </section>

      <section className="docs-section">
        <h2>Below the limit</h2>
        <div className="docs-canvas" style={stack}>
          <ShowMore style={width} collapsedHeight={160}>
            <Text>This short text fits comfortably under the limit.</Text>
          </ShowMore>
        </div>
        <p className="docs-note">No control appears when the content fits the collapsed height.</p>
      </section>
      <DocsCodeBlock code={showMoreCode} />
    </article>
  );
}
