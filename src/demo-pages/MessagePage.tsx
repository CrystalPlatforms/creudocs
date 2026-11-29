import { Message } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const avatarStyle = {
  width: 32,
  height: 32,
  borderRadius: '50%',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'var(--creu-accent-soft)',
  color: 'var(--creu-accent)',
  fontSize: 'var(--creu-text-xs)',
  fontWeight: 500,
} as const;

const messageCode = `import { Message } from '@crystalplatforms/creu';

<Message author="Marta Lis" time="10:24">
  The new token pipeline is ready for review.
</Message>
<Message own author="You" time="10:26">
  Great — I'll take a look after the standup.
</Message>`;

export default function MessagePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Message</h1>
      </header>

      <section className="docs-section">
        <h2>Conversation</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Message
            author="Marta Lis"
            avatar={<span style={avatarStyle}>ML</span>}
            time="10:24"
          >
            The new token pipeline is ready for review.
          </Message>
          <Message
            own
            author="You"
            avatar={<span style={avatarStyle}>Y</span>}
            time="10:26"
          >
            Great — I'll take a look after the standup.
          </Message>
          <Message author="Kai Werner" time="10:31">
            <p style={{ margin: 0 }}>One nit: the radius token on the sheet could use a fallback.</p>
            <p style={{ margin: '6px 0 0' }}>Everything else looks solid.</p>
          </Message>
        </div>
      </section>

      <section className="docs-section">
        <h2>Without avatar</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Message author="System" time="09:00">
            Workspace backup finished.
          </Message>
        </div>
      </section>
      <DocsCodeBlock code={messageCode} />
    </article>
  );
}
