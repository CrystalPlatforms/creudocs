import { RelativeTime, Text } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const stack = { flexDirection: 'column', alignItems: 'flex-start', gap: '8px' } as const;

const ago = (seconds: number) => new Date(Date.now() - seconds * 1000);
const ahead = (seconds: number) => new Date(Date.now() + seconds * 1000);

const relativeTimeCode = `import { RelativeTime, Text } from '@crystalplatforms/creu';

<Text>
  Deploy finished <RelativeTime date={new Date()} />.
</Text>`;

export default function RelativeTimePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Relative Time</h1>
      </header>

      <section className="docs-section">
        <h2>In the past</h2>
        <div className="docs-canvas" style={stack}>
          <Text>Deploy finished <RelativeTime date={ago(20)} />.</Text>
          <Text>Last edited <RelativeTime date={ago(5 * 60)} />.</Text>
          <Text>Server restarted <RelativeTime date={ago(3 * 60 * 60)} />.</Text>
          <Text>Account created <RelativeTime date={ago(2 * 24 * 60 * 60)} />.</Text>
        </div>
      </section>

      <section className="docs-section">
        <h2>In the future</h2>
        <div className="docs-canvas" style={stack}>
          <Text>Standup starts <RelativeTime date={ahead(45 * 60)} />.</Text>
          <Text>Review is due <RelativeTime date={ahead(3 * 24 * 60 * 60)} />.</Text>
        </div>
      </section>

      <section className="docs-section">
        <h2>Frozen</h2>
        <div className="docs-canvas" style={stack}>
          <Text>Snapshot taken <RelativeTime date={ago(90)} live={false} />.</Text>
        </div>
        <p className="docs-note">With live set to false the value stops refreshing.</p>
      </section>
      <DocsCodeBlock code={relativeTimeCode} />
    </article>
  );
}
