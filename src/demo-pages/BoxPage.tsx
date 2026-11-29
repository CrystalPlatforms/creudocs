import { useState } from 'react';
import { Box, Button, Stack } from '../creu';
import type { BoxRadius, BoxSurface, CreuSpace } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const surfaces: BoxSurface[] = ['plain', 'bordered', 'raised', 'inset'];
const paddings: CreuSpace[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
const radii: BoxRadius[] = ['none', 'sm', 'md', 'lg'];

const boxCode = `import { Box, Stack } from '@crystalplatforms/creu';

<Box surface="inset" padding="lg" radius="lg">
  <Stack direction="column" gap="sm">
    <strong>Field report</strong>
    <span>A Box holds the surface; a Stack inside arranges the content.</span>
  </Stack>
</Box>`;

export default function BoxPage() {
  const [status, setStatus] = useState('Nothing saved yet');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Box</h1>
      </header>

      <section className="docs-section">
        <h2>Surfaces</h2>
        <div className="docs-canvas">
          {surfaces.map((surface) => (
            <Box key={surface} surface={surface} style={{ width: 150 }}>
              {surface}
            </Box>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Padding</h2>
        <div className="docs-canvas">
          {paddings.map((padding) => (
            <Box key={padding} surface="bordered" padding={padding} style={{ width: 200 }}>
              {padding}
            </Box>
          ))}
        </div>
        <p className="docs-note">xs, sm and md follow the Card padding scale: 8, 12 and 16 px; lg, xl and 2xl are 24, 32 and 48 px. none is 0.</p>
      </section>

      <section className="docs-section">
        <h2>Radius</h2>
        <div className="docs-canvas">
          {radii.map((radius) => (
            <Box key={radius} surface="raised" radius={radius} style={{ width: 120 }}>
              {radius}
            </Box>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Border on any surface</h2>
        <div className="docs-canvas">
          <Box surface="raised" bordered style={{ width: 150 }}>
            raised + border
          </Box>
          <Box surface="inset" bordered style={{ width: 150 }}>
            inset + border
          </Box>
          <Box surface="plain" bordered style={{ width: 150 }}>
            plain + border
          </Box>
        </div>
      </section>

      <section className="docs-section">
        <h2>As another element</h2>
        <div className="docs-canvas" style={{ alignItems: 'stretch' }}>
          <Box as="section" surface="bordered" padding="lg" aria-labelledby="box-demo-section" style={{ width: '100%' }}>
            <h3 id="box-demo-section" style={{ margin: '0 0 6px', fontSize: 'var(--creu-text-lg)', fontWeight: 500 }}>
              Release notes
            </h3>
            <p style={{ margin: 0, fontSize: 'var(--creu-text-md)', lineHeight: 1.55 }}>
              This Box renders as a <code>&lt;section&gt;</code>, so it is a landmark named by its heading.
            </p>
          </Box>
          <Box as="footer" surface="inset" padding="sm" style={{ width: '100%' }}>
            <Box as="span" style={{ display: 'block', textAlign: 'center', fontSize: 'var(--creu-text-sm)' }}>
              This one is a <code>&lt;footer&gt;</code> with an inset surface.
            </Box>
          </Box>
        </div>
      </section>

      <section className="docs-section">
        <h2>Composition</h2>
        <div className="docs-canvas">
          <Box surface="inset" padding="lg" radius="lg" style={{ width: '100%' }}>
            <Stack direction="column" gap="md">
              <Stack direction="column" gap="xs">
                <strong style={{ fontSize: 'var(--creu-text-lg)', fontWeight: 500 }}>Field report</strong>
                <span style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)', lineHeight: 1.5 }}>
                  A Box holds the surface; a Stack inside arranges the content.
                </span>
              </Stack>
              <Stack direction="row" gap="sm" wrap>
                <Button variant="accent" onClick={() => setStatus('Saved just now')}>Save draft</Button>
                <Button variant="bordered" onClick={() => setStatus('Changes discarded')}>Discard</Button>
              </Stack>
              <span aria-live="polite" style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)' }}>
                {status}
              </span>
            </Stack>
          </Box>
        </div>
      </section>
      <DocsCodeBlock code={boxCode} />
    </article>
  );
}
