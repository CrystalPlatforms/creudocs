import { useState } from 'react';
import type { ReactNode } from 'react';
import { Avatar, BrowserPreview, Button, Card, CardBody, CardHeader, IconButton, Image, Item, List } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconFolder, IconInbox, IconRefresh, IconSearch, IconUsers } from '@tabler/icons-react';
import { gradientPhoto, portrait } from './demo-media';
import { column, iconProps } from './demo-helpers';

const hero = gradientPhoto('#0f766e', '#fcd34d', 800, 450);

function MiniApp({ toolbar }: { toolbar?: ReactNode }) {
  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar size="sm" name="Ava Stone" src={portrait('#f59e0b', '#ef4444')} alt="Ava Stone" />
        <strong style={{ fontSize: 'var(--creu-text-md)' }}>Atlas workspace</strong>
        <span style={{ marginLeft: 'auto', display: 'inline-flex' }}>{toolbar}</span>
      </div>
      <Image src={hero} alt="Rolling hills" width="100%" aspectRatio="21 / 9" radius="md" />
      <List size="sm" dividers="inset">
        <Item leading={<IconInbox {...iconProps} />} title="Inbox" meta="4" />
        <Item leading={<IconUsers {...iconProps} />} title="Team" meta="12" />
        <Item leading={<IconFolder {...iconProps} />} title="Shared with me" meta="31" />
      </List>
    </div>
  );
}

const browserPreviewCode = `import { BrowserPreview } from '@crystalplatforms/creu';

<BrowserPreview url="atlas.creu.app" height={220} label="Preview of Atlas workspace">
  <div style={{ padding: 16 }}>
    <strong>Atlas workspace</strong>
    <p style={{ margin: '6px 0 0', color: 'var(--creu-fg-muted)' }}>
      Your app renders inside the window frame.
    </p>
  </div>
</BrowserPreview>`;

export default function BrowserPreviewPage() {
  const [loads, setLoads] = useState(1);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Browser Preview</h1>
      </header>

      <section className="docs-section">
        <h2>Default</h2>
        <div className="docs-canvas" style={column}>
          <BrowserPreview url="atlas.creu.app" height={440} label="Preview of Atlas workspace">
            <MiniApp />
          </BrowserPreview>
        </div>
      </section>

      <section className="docs-section">
        <h2>Toolbar and reload</h2>
        <div className="docs-canvas" style={column}>
          <BrowserPreview
            url="https://northwind.example.com/orders?page=2"
            height={280}
            label="Preview of Northwind orders"
            toolbar={
              <IconButton
                size="sm"
                label="Reload preview"
                onClick={() => setLoads((count) => count + 1)}
              >
                <IconRefresh size={16} stroke={1.75} aria-hidden />
              </IconButton>
            }
          >
            <div key={loads} style={{ padding: 16 }}>
              <Card variant="raised">
                <CardHeader
                  title="Orders"
                  description={`Loaded ${loads} time${loads === 1 ? '' : 's'}`}
                  trailing={<IconSearch {...iconProps} />}
                />
                <CardBody>
                  <List variant="plain" size="sm" dividers="inset">
                    <Item leading={<IconFolder {...iconProps} />} title="#2041" description="Contoso Ltd · 4 items" meta="$1,280" />
                    <Item leading={<IconFolder {...iconProps} />} title="#2042" description="Fabrikam Inc · 1 item" meta="$96" />
                  </List>
                </CardBody>
              </Card>
              <Button size="sm" style={{ marginTop: 12 }}>
                Load more
              </Button>
            </div>
          </BrowserPreview>
        </div>
        <p className="docs-note">The toolbar slot takes any controls; the refresh button remounts the preview content.</p>
      </section>

      <section className="docs-section">
        <h2>Expand</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <div style={{ width: 340, maxWidth: '100%' }}>
            <p className="docs-hint" style={{ marginTop: 0, marginBottom: 8 }}>
              Press the green light
            </p>
            <BrowserPreview url="atlas.creu.app" collapsedWidth={340} width={720} height={220} label="Expandable preview">
              <MiniApp />
            </BrowserPreview>
          </div>
        </div>
        <p className="docs-note">
          The green light grows the frame into a window over a blurred page — 720 px wide here, because a width is set. The light, a click on the backdrop or Escape restore it. Red and yellow stay decorative.
        </p>
      </section>

      <section className="docs-section">
        <h2>Enlarge to the screen</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <BrowserPreview url="m.creu.app" collapsedWidth={300} height={160} label="Preview enlarging to the full screen">
            <div style={{ padding: 16, fontSize: 'var(--creu-text-sm)', lineHeight: 1.55, color: 'var(--creu-fg-muted)' }}>
              Without a width, the window grows to nearly the whole screen; click the backdrop to restore.
            </div>
          </BrowserPreview>
          <div style={{ width: 300, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--creu-border-strong)', borderRadius: 12, color: 'var(--creu-fg-muted)', fontSize: 13 }}>
            Neighbouring column
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Scrolls inside</h2>
        <div className="docs-canvas" style={column}>
          <BrowserPreview url="atlas.creu.app/reports" height={200} label="Long report preview">
            <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {Array.from({ length: 8 }, (_, index) => (
                <Item key={index} leading={<IconFolder {...iconProps} />} title={`Report ${index + 1}`} description="Weekly summary" meta={`${index + 2}m`} />
              ))}
            </div>
          </BrowserPreview>
        </div>
        <p className="docs-note">Taller content scrolls inside the window. Tab to the window to scroll it with the keyboard.</p>
      </section>

      <section className="docs-section">
        <h2>Different container widths</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <div style={{ width: 420, maxWidth: '100%' }}>
            <p className="docs-hint" style={{ marginTop: 0, marginBottom: 8 }}>
              420 px column
            </p>
            <BrowserPreview url="atlas.creu.app" height={200} label="Preview in a wide column">
              <MiniApp />
            </BrowserPreview>
          </div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <p className="docs-hint" style={{ marginTop: 0, marginBottom: 8 }}>
              Remaining width
            </p>
            <BrowserPreview url="m.creu.app" height={200} label="Preview in a narrow column">
              <div style={{ padding: 16, fontSize: 'var(--creu-text-sm)', lineHeight: 1.55, color: 'var(--creu-fg-muted)' }}>
                The frame takes the width of whatever column it is placed in.
              </div>
            </BrowserPreview>
          </div>
        </div>
      </section>
      <DocsCodeBlock code={browserPreviewCode} />
    </article>
  );
}
