import { Bubble } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const bubbleCode = `import { Bubble } from '@crystalplatforms/creu';

<div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
  <Bubble>Hey, is the editor ready for a smoke test?</Bubble>
  <Bubble own style={{ alignSelf: 'flex-end' }}>
    Shipping in an hour — all checks are green.
  </Bubble>
</div>`;

export default function BubblePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Bubble</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <Bubble>Hey, is the editor ready for a smoke test?</Bubble>
          <Bubble own style={{ alignSelf: 'flex-end' }}>
            Shipping in an hour — all checks are green.
          </Bubble>
          <Bubble>Perfect, I'll take it from there.</Bubble>
        </div>
      </section>

      <section className="docs-section">
        <h2>Long content</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Bubble style={{ maxWidth: 420 }}>
            Short notes wrap safely inside the bubble, even when the line runs
            considerably longer than the container expects it to.
          </Bubble>
        </div>
      </section>
      <DocsCodeBlock code={bubbleCode} />
    </article>
  );
}
