import { Snippet, Text } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { stack } from './demo-helpers';

const snippetCode = `import { Snippet, Text } from '@crystalplatforms/creu';

<Text>
  Run <Snippet>npm run dev</Snippet> to start the local server.
</Text>`;

export default function SnippetPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Snippet</h1>
      </header>

      <section className="docs-section">
        <h2>Inline code</h2>
        <div className="docs-canvas" style={stack}>
          <Text>
            Run <Snippet>npm run dev</Snippet> to start the local server.
          </Text>
          <Text>
            Set <Snippet>CREU_THEME</Snippet> to <Snippet>"light"</Snippet> before the build.
          </Text>
        </div>
      </section>

      <section className="docs-section">
        <h2>Long value</h2>
        <div className="docs-canvas" style={stack}>
          <Text style={{ maxWidth: 420 }}>
            The key <Snippet>creudocs-theme</Snippet> lives in local storage and survives
            reloads.
          </Text>
        </div>
      </section>
      <DocsCodeBlock code={snippetCode} />
    </article>
  );
}
