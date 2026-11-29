import { Box, Container, Stack } from '../creu';
import type { ContainerSize, CreuSpace } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const paddings: CreuSpace[] = ['none', 'xs', 'sm', 'md', 'lg', 'xl'];
const sizes: ContainerSize[] = ['sm', 'full'];

const containerCode = `import { Container } from '@crystalplatforms/creu';

<Container maxWidth="md" padding="lg">
  <p>Page content stays centred and readable at any viewport width.</p>
</Container>`;

export default function ContainerPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Container</h1>
      </header>

      <section className="docs-section">
        <h2>Max width</h2>
        <div className="docs-canvas">
          {sizes.map((maxWidth) => (
            <div key={maxWidth} style={{ width: '100%' }}>
              <p className="docs-hint" style={{ marginTop: 0, marginBottom: 8 }}>
                maxWidth = {maxWidth}
              </p>
              <Container maxWidth={maxWidth} padding="none">
                <Box surface="bordered" padding="md" style={{ textAlign: 'center' }}>
                  {maxWidth === 'sm' ? 'At most 480 px wide, centred' : 'No limit: the content follows its parent'}
                </Box>
              </Container>
            </div>
          ))}
        </div>
        <p className="docs-note">
          sm is 480 px, md 760 px, lg 1040 px and xl 1280 px; full has no limit. This column is narrower than md, so the default behaves like full here.
        </p>
      </section>

      <section className="docs-section">
        <h2>Horizontal padding</h2>
        <div className="docs-canvas">
          {paddings.map((padding) => (
            <div key={padding} style={{ width: '100%' }}>
              <p className="docs-hint" style={{ marginTop: 0, marginBottom: 6 }}>
                padding = {padding}
              </p>
              <Container padding={padding} style={{ background: 'var(--creu-surface-inset)' }}>
                <Box surface="raised" padding="sm" style={{ textAlign: 'center', fontSize: 'var(--creu-text-sm)' }}>
                  content
                </Box>
              </Container>
            </div>
          ))}
        </div>
        <p className="docs-note">The padding is part of the width, so no narrow-screen step is needed.</p>
      </section>

      <section className="docs-section">
        <h2>Page structure</h2>
        <div className="docs-canvas">
          {/* One document = one Box; the zones are Containers on three system surfaces:
              a raised header, flat body, inset footer. Container provides the horizontal
              padding; the vertical rhythm comes from paddingBlock — minimum one scale step. */}
          <Box as="article" surface="bordered" padding="none" style={{ width: '100%', overflow: 'hidden' }}>
            <Container
              as="header"
              padding="lg"
              style={{
                paddingBlock: 'var(--creu-space-md)',
                background: 'var(--creu-surface-raised)',
                borderBottom: '1px solid var(--creu-border)',
              }}
            >
              <Stack direction="row" justify="between" align="center" wrap>
                <span style={{ fontSize: 'var(--creu-text-lg)', fontWeight: 500, letterSpacing: 'var(--creu-tracking)' }}>
                  Atlas Field Notes
                </span>
                <span style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)' }}>Issue 14 · Autumn 2026</span>
              </Stack>
            </Container>
            <Container padding="xl" style={{ paddingBlock: 'var(--creu-space-xl)' }}>
              <Container maxWidth="sm" padding="none">
                <span style={{ display: 'block', fontSize: 'var(--creu-text-xl)', fontWeight: 500, lineHeight: 1.3 }}>
                  Ridge line above the valley
                </span>
                <span style={{ display: 'block', marginTop: 4, color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)' }}>
                  By Ava Stone
                </span>
                <p style={{ margin: '14px 0 0', fontSize: 'var(--creu-text-md)', lineHeight: 1.65 }}>
                  We left the refuge before five. The valley was still under cloud, and the ridge
                  held the first light long enough to sketch the line we would follow.
                </p>
                <p style={{ margin: '10px 0 0', fontSize: 'var(--creu-text-md)', lineHeight: 1.65 }}>
                  By noon the wind had turned and we traded the crest for the scree field below the col.
                </p>
              </Container>
            </Container>
            <Container
              as="footer"
              padding="md"
              style={{
                paddingBlock: 'var(--creu-space-md)',
                background: 'var(--creu-surface-inset)',
                boxShadow: 'var(--creu-inset-soft)',
                borderTop: '1px solid var(--creu-border)',
              }}
            >
              <Stack direction="row" justify="between" align="center" wrap>
                <span style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-xs)' }}>
                  Printed in Imlil · 12 November 2026
                </span>
                <span style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-xs)' }}>Page 1 of 14</span>
              </Stack>
            </Container>
          </Box>
        </div>
        <p className="docs-note">
          Header, body and footer are three Containers in one Box, each on a different surface of the system. The article itself is a fourth Container, maxWidth sm, centred inside the body.
        </p>
      </section>
      <DocsCodeBlock code={containerCode} />
    </article>
  );
}
