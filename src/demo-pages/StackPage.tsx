import { Button, Separator, Stack } from '../creu';
import type { CreuSpace, StackDirection } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { Labelled } from './demo-helpers';

const gaps: CreuSpace[] = ['none', 'xs', 'sm', 'md', 'lg'];

const tile = (text: string) => <div className="docs-tile">{text}</div>;

const stackCode = `import { Stack } from '@crystalplatforms/creu';

<Stack direction="row" justify="between" align="center" gap="sm" wrap>
  <strong>Team atlas</strong>
  <span>12 members</span>
</Stack>
<Stack direction="column" divider gap="sm">
  <span>Field notes</span>
  <span>Sketches</span>
  <span>Maps</span>
</Stack>`;

export default function StackPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Stack</h1>
      </header>

      <section className="docs-section">
        <h2>Direction</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start', gap: 24 }}>
          {(
            [
              ['column', false],
              ['row', false],
              ['column', true],
              ['row', true],
            ] as [StackDirection, boolean][]
          ).map(([direction, reverse]) => (
            <Labelled
              key={`${direction}-${reverse}`}
              label={`direction = ${direction}${reverse ? ', reverse' : ''}`}
              width={reverse && direction === 'column' ? 150 : 220}
            >
              <Stack direction={direction} reverse={reverse} gap="sm">
                {tile('One')}
                {tile('Two')}
                {tile('Three')}
              </Stack>
            </Labelled>
          ))}
        </div>
        <p className="docs-note">Reverse flips the visual order only. The DOM order — and the order a screen reader announces — stays One, Two, Three.</p>
      </section>

      <section className="docs-section">
        <h2>Gap</h2>
        <div className="docs-canvas">
          {gaps.map((gap) => (
            <Labelled key={gap} label={`gap = ${gap}`}>
              <Stack direction="row" gap={gap}>
                {tile('Alpha')}
                {tile('Beta')}
                {tile('Gamma')}
              </Stack>
            </Labelled>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Align and justify</h2>
        <div className="docs-canvas">
          <Labelled label="direction = row, align = center (default is stretch)">
            <Stack direction="row" align="center" gap="sm">
              <div className="docs-tile" style={{ width: 90 }}>Short</div>
              <div className="docs-tile docs-tile--tall" style={{ width: 90 }}>
                Tall
              </div>
              <div className="docs-tile" style={{ width: 90 }}>
                Short
              </div>
            </Stack>
          </Labelled>
          <Labelled label="direction = row, align = end">
            <Stack direction="row" align="end" gap="sm">
              <div className="docs-tile" style={{ width: 90 }}>Short</div>
              <div className="docs-tile docs-tile--tall" style={{ width: 90 }}>
                Tall
              </div>
              <div className="docs-tile" style={{ width: 90 }}>Short</div>
            </Stack>
          </Labelled>
          <Labelled label="direction = row, justify = between">
            <Stack direction="row" justify="between" align="center" wrap>
              <strong style={{ fontWeight: 500 }}>Team atlas</strong>
              <span style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)' }}>12 members</span>
            </Stack>
          </Labelled>
          <Labelled label="direction = column, align = end">
            <Stack direction="column" align="end" gap="xs">
              {tile('Right')}
              {tile('aligned')}
            </Stack>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Wrap</h2>
        <div className="docs-canvas">
          <Labelled label="direction = row, wrap, in a 360 px frame" width={360}>
            <div className="docs-frame">
              <Stack direction="row" wrap gap="sm">
                {tile('Ridge')}
                {tile('Valley')}
                {tile('Glacier')}
                {tile('Moraine')}
                {tile('Col')}
                {tile('Scree')}
              </Stack>
            </div>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Divider</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start', gap: 24 }}>
          <Labelled label="direction = column, divider" width={260}>
            <Stack direction="column" divider gap="sm" style={{ fontSize: 'var(--creu-text-md)' }}>
              <span>Field notes</span>
              <span>Sketches</span>
              <span>Maps</span>
            </Stack>
          </Labelled>
          <Labelled label="direction = row, divider" width={300}>
            <Stack
              direction="row"
              divider
              align="center"
              gap="md"
              style={{ fontSize: 'var(--creu-text-sm)', color: 'var(--creu-fg-muted)' }}
            >
              <span>12 km</span>
              <span>4 h 10 min</span>
              <span>1,940 m</span>
            </Stack>
          </Labelled>
          <Labelled label='as = "ul" with divider' width={260}>
            <Stack as="ul" divider>
              <li style={{ padding: '4px 0' }}>Inbox</li>
              <li style={{ padding: '4px 0' }}>Drafts</li>
              <li style={{ padding: '4px 0' }}>Sent</li>
            </Stack>
          </Labelled>
          <Labelled label="custom divider node" width={260}>
            <Stack
              as="ul"
              divider={<Separator orientation="horizontal" style={{ background: 'var(--creu-accent)' }} />}
            >
              <li style={{ padding: '4px 0' }}>Planned</li>
              <li style={{ padding: '4px 0' }}>In progress</li>
              <li style={{ padding: '4px 0' }}>Done</li>
            </Stack>
          </Labelled>
        </div>
        <p className="docs-note">The divider follows the direction: a vertical line in a row, a horizontal one in a column. In a list it is a list item, so the HTML stays valid.</p>
      </section>

      <section className="docs-section">
        <h2>Truncation</h2>
        <div className="docs-canvas">
          <Labelled label="children can shrink, so a truncating child gets an ellipsis" width={360}>
            <div className="docs-frame">
              <Stack direction="row" align="center" gap="sm">
                <span className="docs-truncate" style={{ fontSize: 'var(--creu-text-sm)' }}>
                  A route name that goes on far longer than the box it lives in
                </span>
                <Button size="sm" variant="bordered" style={{ flex: 'none' }}>
                  Open
                </Button>
              </Stack>
            </div>
          </Labelled>
        </div>
      </section>
      <DocsCodeBlock code={stackCode} />
    </article>
  );
}
