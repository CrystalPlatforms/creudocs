import { Separator, Text } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const stack = { flexDirection: 'column', alignItems: 'flex-start', gap: '14px' } as const;
const row = { display: 'inline-flex', alignItems: 'center', gap: '14px', height: '28px' } as const;

const separatorCode = `import { Separator } from '@crystalplatforms/creu';

<Separator />
<Separator orientation="vertical" />`;

export default function SeparatorPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Separator / Divider</h1>
      </header>

      <section className="docs-section">
        <h2>Horizontal</h2>
        <div className="docs-canvas" style={stack}>
          <Text>Content above the line.</Text>
          <Separator />
          <Text>Content below the line.</Text>
        </div>
      </section>

      <section className="docs-section">
        <h2>Vertical</h2>
        <div className="docs-canvas">
          <span style={row}>
            <span>Start</span>
            <Separator orientation="vertical" />
            <span>Middle</span>
            <Separator orientation="vertical" />
            <span>End</span>
          </span>
        </div>
      </section>
      <DocsCodeBlock code={separatorCode} />
    </article>
  );
}
