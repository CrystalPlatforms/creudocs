import { HoverCard, Link } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconBrandGithub } from '@tabler/icons-react';

const hoverCardCode = `import { HoverCard, Link } from '@crystalplatforms/creu';

<HoverCard
  aria-label="Creu repository preview"
  width={260}
  content={
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <strong>creu/creudocs</strong>
      <span style={{ color: 'var(--creu-fg-muted)' }}>
        Design system docs. 1.2k stars · updated today.
      </span>
    </div>
  }
>
  <Link href="/" variant="accent">repository</Link>
</HoverCard>`;

export default function HoverCardPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Hover Card</h1>
      </header>

      <section className="docs-section">
        <h2>Profile</h2>
        <div className="docs-canvas">
          <HoverCard
            aria-label="Marta Lis profile"
            content={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span
                    aria-hidden
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'var(--creu-accent-soft)',
                      color: 'var(--creu-accent)',
                      fontWeight: 600,
                    }}
                  >
                    ML
                  </span>
                  <div>
                    <strong>Marta Lis</strong>
                    <div style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)' }}>
                      @mlis · Design engineer
                    </div>
                  </div>
                </div>
                <span style={{ color: 'var(--creu-fg-muted)' }}>
                  Maintains the Creu token pipeline and the docs site.
                </span>
              </div>
            }
          >
            @mlis
          </HoverCard>
          <HoverCard
            aria-label="Kai Werner profile"
            placement="bottom-end"
            content={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <strong>Kai Werner</strong>
                <span style={{ color: 'var(--creu-fg-muted)' }}>
                  Frontend developer. Last active 12 minutes ago.
                </span>
              </div>
            }
          >
            @kaiw
          </HoverCard>
        </div>
      </section>

      <section className="docs-section">
        <h2>On a link</h2>
        <div className="docs-canvas">
          <HoverCard
            aria-label="Creu repository preview"
            width={260}
            content={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <IconBrandGithub size={18} stroke={1.75} aria-hidden />
                  <strong>creu/creudocs</strong>
                </div>
                <span style={{ color: 'var(--creu-fg-muted)' }}>
                  Design system docs. 1.2k stars · updated today.
                </span>
              </div>
            }
          >
            <Link href="/" variant="accent">
              repository
            </Link>
          </HoverCard>
        </div>
      </section>
      <DocsCodeBlock code={hoverCardCode} />
    </article>
  );
}
