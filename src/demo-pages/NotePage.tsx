import { Note } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const stack = { flexDirection: 'column', alignItems: 'flex-start', gap: '12px' } as const;
const width = { width: 440, maxWidth: '100%' } as const;

const noteCode = `import { Note } from '@crystalplatforms/creu';

<Note variant="accent" title="Tip">Sync finished two minutes ago.</Note>
<Note variant="destructive" title="Careful">The last deploy failed.</Note>`;

export default function NotePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Note</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas" style={stack}>
          <Note title="Heads up" style={width}>
            The build cache is cold; the first run takes longer than usual.
          </Note>
          <Note variant="accent" title="Tip" style={width}>
            Press Cmd + K to open the command menu from anywhere.
          </Note>
          <Note variant="destructive" title="Careful" style={width}>
            Deleting a branch cannot be undone.
          </Note>
        </div>
      </section>

      <section className="docs-section">
        <h2>Without title</h2>
        <div className="docs-canvas" style={stack}>
          <Note style={width}>Copied paths keep their original order.</Note>
          <Note variant="accent" style={width}>Sync finished two minutes ago.</Note>
          <Note variant="destructive" style={width}>The last deploy failed.</Note>
        </div>
      </section>
      <DocsCodeBlock code={noteCode} />
    </article>
  );
}
