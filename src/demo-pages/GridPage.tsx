import { Grid, GridItem } from '../creu';
import type { GridAlignItems, GridJustifyContent } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import type { CSSProperties, ReactNode } from 'react';
import { Labelled } from './demo-helpers';

const narrow: CSSProperties = { maxWidth: 300 };

const tiles = (count: number, extra?: (index: number) => ReactNode) =>
  Array.from({ length: count }, (_, index) => (
    <div key={index} className="docs-tile">
      {index + 1}
      {extra ? extra(index) : null}
    </div>
  ));

const gridCode = `import { Grid, GridItem } from '@crystalplatforms/creu';

<Grid columns={4} gap="sm">
  <div>One</div>
  <div>Two</div>
  <GridItem span={2}>
    <div>Spans two columns</div>
  </GridItem>
  <div>Three</div>
</Grid>`;

export default function GridPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Grid</h1>
      </header>

      <section className="docs-section">
        <h2>Automatic columns</h2>
        <div className="docs-canvas">
          <Labelled label="columns = auto, minItemWidth = 160">
            <Grid columns="auto" minItemWidth={160}>
              {tiles(7)}
            </Grid>
          </Labelled>
          <Labelled label="the same grid in a 300 px frame" width={300}>
            <div className="docs-frame" style={narrow}>
              <Grid columns="auto" minItemWidth={160} gap="sm">
                {tiles(4)}
              </Grid>
            </div>
          </Labelled>
        </div>
        <p className="docs-note">Columns come from the width of the grid: as many as fit at 160 px or more, down to a single column. Items keep their DOM order.</p>
      </section>

      <section className="docs-section">
        <h2>Fixed columns</h2>
        <div className="docs-canvas">
          <Labelled label="columns = 3">
            <Grid columns={3}>{tiles(6)}</Grid>
          </Labelled>
          <Labelled label="columns = 4, gap = sm">
            <Grid columns={4} gap="sm">
              {tiles(8)}
            </Grid>
          </Labelled>
          <Labelled label="columns = 4 in a 300 px frame — cells shrink, text wraps" width={300}>
            <div className="docs-frame" style={narrow}>
              <Grid columns={4} gap="xs">
                <div className="docs-tile">Alpha</div>
                <div className="docs-tile">A long label that has nowhere to go but wraps</div>
                <div className="docs-tile">Gamma</div>
                <div className="docs-tile">Delta</div>
              </Grid>
            </div>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Span</h2>
        <div className="docs-canvas">
          <Labelled label="columns = 4: one item spans 2, one spans the full row">
            <Grid columns={4}>
              {tiles(2)}
              <GridItem span={2}>
                <div className="docs-tile">span = 2</div>
              </GridItem>
              <GridItem span="full">
                <div className="docs-tile">span = full</div>
              </GridItem>
              {tiles(3)}
            </Grid>
          </Labelled>
          <Labelled label="auto columns with a span of 3 — in a wide frame and in a 300 px frame">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
              <div className="docs-frame" style={{ maxWidth: 360 }}>
                <Grid columns="auto" minItemWidth={100} gap="sm">
                  {tiles(1)}
                  <GridItem span={3}>
                    <div className="docs-tile">span = 3</div>
                  </GridItem>
                  {tiles(2)}
                </Grid>
              </div>
              <div className="docs-frame docs-frame--narrow">
                <Grid columns="auto" minItemWidth={100} gap="sm">
                  {tiles(1)}
                  <GridItem span={3}>
                    <div className="docs-tile">span = 3</div>
                  </GridItem>
                  {tiles(2)}
                </Grid>
              </div>
            </div>
          </Labelled>
        </div>
        <p className="docs-note">A span never exceeds the columns that exist: in the narrow frame a span of 3 takes one full row instead of pushing the grid out of its container.</p>
      </section>

      <section className="docs-section">
        <h2>Gaps</h2>
        <div className="docs-canvas">
          <Labelled label="gap = xs">
            <Grid columns={3} gap="xs">
              {tiles(3)}
            </Grid>
          </Labelled>
          <Labelled label="columnGap = xl, rowGap = xs">
            <Grid columns={3} columnGap="xl" rowGap="xs">
              {tiles(6)}
            </Grid>
          </Labelled>
          <Labelled label="gap = none">
            <Grid columns={3} gap="none">
              {tiles(3)}
            </Grid>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Alignment</h2>
        <div className="docs-canvas">
          {(['stretch', 'start', 'center'] as GridAlignItems[]).map((align) => (
            <Labelled key={align} label={`align = ${align}`}>
              <Grid columns={3} align={align} gap="sm">
                <div className="docs-tile">Short</div>
                <div className="docs-tile docs-tile--tall">Tall</div>
                <div className="docs-tile docs-tile--tall" style={{ minHeight: 140 }}>
                  Taller
                </div>
              </Grid>
            </Labelled>
          ))}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            {(['start', 'center', 'end', 'between'] as GridJustifyContent[]).map((justify) => (
              <Labelled key={justify} label={`justify = ${justify}`} width={320}>
                <div className="docs-frame">
                  <Grid
                    columns={3}
                    justify={justify}
                    gap="sm"
                    style={{ gridTemplateColumns: 'repeat(3, 80px)' }}
                  >
                    {tiles(3)}
                  </Grid>
                </div>
              </Labelled>
            ))}
          </div>
          <p className="docs-note">justify places the tracks when they do not fill the width — here each track is forced to 80 px.</p>
        </div>
      </section>
      <DocsCodeBlock code={gridCode} />
    </article>
  );
}
