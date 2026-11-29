import { Card, CardBody, Image, Item, List, Scroller } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconFileText, IconFolder, IconInbox, IconStar, IconUsers } from '@tabler/icons-react';
import { gradientPhoto } from './demo-media';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;

const rows = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  title: `Document ${String(index + 1).padStart(2, '0')}`,
  description: index % 3 === 0 ? 'Shared with the team' : index % 3 === 1 ? 'Edited yesterday' : 'Needs review',
}));

const cards = ['#0f766e', '#9a3412', '#4c1d95', '#14532d', '#581c87', '#1e3a8a'].map((color, index) => ({
  id: index,
  title: ['Field notes', 'Budget', 'Roadmap', 'Interviews', 'Brand', 'Reports'][index],
  photo: gradientPhoto(color, '#fcd34d', 320, 180),
}));

const icons = [IconInbox, IconStar, IconUsers, IconFolder, IconFileText];

const scrollerCode = `import { Scroller } from '@crystalplatforms/creu';

<Scroller height={220} label="Release notes">
  <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
    <strong>2.4</strong> Card, Item and List joined the Data group.
    <strong>2.3</strong> Hotfix for the date picker on Safari.
    <strong>2.2</strong> New tokens for motion.
  </div>
</Scroller>`;

export default function ScrollerPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Scroller / Scroll Area</h1>
      </header>

      <section className="docs-section">
        <h2>Vertical</h2>
        <div className="docs-canvas" style={column}>
          <Scroller height={220} label="Recent documents" style={{ border: '1px solid var(--creu-border)', borderRadius: 'var(--creu-radius-lg)' }}>
            <List variant="plain" dividers="inset">
              {rows.map((row) => (
                <Item key={row.id} leading={<IconFileText {...iconProps} />} title={row.title} description={row.description} meta="2m" />
              ))}
            </List>
          </Scroller>
        </div>
        <p className="docs-note">Tab to the region, then use the arrow keys or Page Down to scroll it with the keyboard.</p>
      </section>

      <section className="docs-section">
        <h2>Horizontal</h2>
        <div className="docs-canvas" style={column}>
          <Scroller orientation="horizontal" label="Recent galleries">
            <div style={{ display: 'flex', gap: 12, padding: '2px 2px 6px' }}>
              {cards.map((card) => (
                <Card key={card.id} padding="none" style={{ flex: '0 0 220px' }}>
                  <Image src={card.photo} alt="" width="100%" aspectRatio="16 / 9" radius="none" />
                  <CardBody>{card.title}</CardBody>
                </Card>
              ))}
            </div>
          </Scroller>
        </div>
        <p className="docs-note">Cards keep their width; the row scrolls instead of pushing the page sideways.</p>
      </section>

      <section className="docs-section">
        <h2>Both directions</h2>
        <div className="docs-canvas" style={column}>
          <Scroller orientation="both" height={200} label="Wide table of documents">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 200px)', gap: 1, background: 'var(--creu-border)', minWidth: 'max-content' }}>
              {Array.from({ length: 25 }, (_, index) => {
                const Icon = icons[index % icons.length];
                return (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'var(--creu-surface)' }}>
                    <Icon {...iconProps} />
                    <span style={{ fontSize: 'var(--creu-text-sm)' }}>Cell {index + 1}</span>
                  </div>
                );
              })}
            </div>
          </Scroller>
        </div>
      </section>

      <section className="docs-section">
        <h2>Scrollbars on hover</h2>
        <div className="docs-canvas" style={column}>
          <Scroller scrollbars="hover" height={160} label="Release notes" style={{ border: '1px solid var(--creu-border)', borderRadius: 'var(--creu-radius-lg)' }}>
            <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 'var(--creu-text-sm)', lineHeight: 1.55 }}>
              <strong>2.4</strong> Card, Item and List joined the Data group. Image List got link tiles.
              <strong>2.3</strong> Hotfix for the date picker on Safari.
              <strong>2.2</strong> New tokens for motion; reduced-motion guards across the library.
              <strong>2.1</strong> Choicebox and Input OTP.
              <strong>2.0</strong> First public release.
            </div>
          </Scroller>
        </div>
        <p className="docs-note">The thumb appears on hover or keyboard focus. Touch devices keep their native scrollbars.</p>
      </section>
      <DocsCodeBlock code={scrollerCode} />
    </article>
  );
}
