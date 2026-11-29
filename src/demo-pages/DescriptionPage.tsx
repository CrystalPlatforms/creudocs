import { Description, Label } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const stack = { flexDirection: 'column', alignItems: 'flex-start', gap: '6px' } as const;
const pair = { flexDirection: 'column', alignItems: 'flex-start', gap: '18px' } as const;

const descriptionCode = `import { Description, Label } from '@crystalplatforms/creu';

<Label htmlFor="email">Email address</Label>
<Description>We never share it with anyone.</Description>`;

export default function DescriptionPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Description</h1>
      </header>

      <section className="docs-section">
        <h2>With label</h2>
        <div className="docs-canvas" style={pair}>
          <span style={stack}>
            <Label htmlFor="demo-email">Email address</Label>
            <Description>We never share it with anyone.</Description>
          </span>
          <span style={stack}>
            <Label htmlFor="demo-folder">Working folder</Label>
            <Description>Relative paths are resolved from the project root.</Description>
          </span>
        </div>
      </section>

      <section className="docs-section">
        <h2>Standalone</h2>
        <div className="docs-canvas" style={stack}>
          <Description>This field is optional.</Description>
          <Description>Changes apply after the next reload.</Description>
        </div>
      </section>
      <DocsCodeBlock code={descriptionCode} />
    </article>
  );
}
