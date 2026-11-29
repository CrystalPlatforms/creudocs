import { Input } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const inputCode = `import { Input } from '@crystalplatforms/creu';

<Input type="email" placeholder="you@example.com" />
<Input invalid placeholder="Required field" />`;

export default function InputPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Input</h1>
      </header>

        <section className="docs-section">
          <h2>Basics</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Input placeholder="Placeholder" />
            </div>
            <div className="docs-field">
              <Input defaultValue="Filled value" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Input size="sm" placeholder="Small" />
            </div>
            <div className="docs-field">
              <Input size="md" placeholder="Medium" />
            </div>
            <div className="docs-field">
              <Input size="lg" placeholder="Large" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Input types</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Input type="email" placeholder="Email" />
            </div>
            <div className="docs-field">
              <Input type="password" placeholder="Password" />
            </div>
            <div className="docs-field">
              <Input type="url" placeholder="https://example.com" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Input invalid defaultValue="not-an-email" type="email" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Input disabled placeholder="Disabled" />
            </div>
            <div className="docs-field">
              <Input disabled defaultValue="Read-only value" />
            </div>
          </div>
        </section>
      <DocsCodeBlock code={inputCode} />
    </article>
  );
}
