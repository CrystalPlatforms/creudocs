import { Kbd } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const combo = { display: 'inline-flex', alignItems: 'center', gap: '6px' } as const;

const kbdCode = `import { Kbd } from '@crystalplatforms/creu';

<Kbd>Cmd</Kbd> <Kbd>K</Kbd>`;

export default function KbdPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Kbd / Keyboard Input</h1>
      </header>

      <section className="docs-section">
        <h2>Single keys</h2>
        <div className="docs-canvas">
          <Kbd>Enter</Kbd>
          <Kbd>Tab</Kbd>
          <Kbd>Esc</Kbd>
          <Kbd>Space</Kbd>
        </div>
      </section>

      <section className="docs-section">
        <h2>Combinations</h2>
        <div className="docs-canvas">
          <span style={combo}>
            <Kbd>Cmd</Kbd>
            <span>+</span>
            <Kbd>K</Kbd>
          </span>
          <span style={combo}>
            <Kbd>Shift</Kbd>
            <span>+</span>
            <Kbd>Enter</Kbd>
          </span>
          <span style={combo}>
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>Shift</Kbd>
            <span>+</span>
            <Kbd>P</Kbd>
          </span>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Kbd size="sm">Tab</Kbd>
          <Kbd size="md">Esc</Kbd>
        </div>
      </section>
      <DocsCodeBlock code={kbdCode} />
    </article>
  );
}
