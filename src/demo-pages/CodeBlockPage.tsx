import { CodeBlock } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { stack } from './demo-helpers';

const width = { width: 460, maxWidth: '100%' } as const;

const codeBlockCode = `import { CodeBlock } from '@crystalplatforms/creu';

<CodeBlock label="install.sh">
  {\`npm install
npm run dev\`}
</CodeBlock>`;

export default function CodeBlockPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Code Block</h1>
      </header>

      <section className="docs-section">
        <h2>Code</h2>
        <div className="docs-canvas" style={stack}>
          <CodeBlock style={width}>
            {`import { Button } from '../creu';

export function App() {
  return <Button>Press me</Button>;
}`}
          </CodeBlock>
        </div>
      </section>

      <section className="docs-section">
        <h2>With label</h2>
        <div className="docs-canvas" style={stack}>
          <CodeBlock label="install.sh" style={width}>
            {`npm install
npm run dev`}
          </CodeBlock>
        </div>
      </section>

      <section className="docs-section">
        <h2>Long line</h2>
        <div className="docs-canvas" style={stack}>
          <CodeBlock label="example.ts" style={width}>
            {`export const veryLongLine = 'The quick brown fox jumps over the lazy dog and keeps going to force horizontal scrolling';`}
          </CodeBlock>
        </div>
      </section>
      <DocsCodeBlock code={codeBlockCode} />
    </article>
  );
}
