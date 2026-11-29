import { AspectRatio, Card, CardBody, Image } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { gradientPhoto } from './demo-media';
import { column } from './demo-helpers';

const forest = gradientPhoto('#065f46', '#84cc16', 640, 360);
const ocean = gradientPhoto('#0c4a6e', '#22d3ee', 640, 480);
const dune = gradientPhoto('#b45309', '#fbbf24', 480, 640);

const aspectRatioCode = `import { AspectRatio, Image } from '@crystalplatforms/creu';

<AspectRatio ratio={16 / 9} maxWidth={480}>
  <Image
    src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=640"
    alt="Forest canopy at sunrise"
    height="100%"
    radius="none"
  />
</AspectRatio>`;

export default function AspectRatioPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Aspect Ratio</h1>
      </header>

      <section className="docs-section">
        <h2>16 / 9</h2>
        <div className="docs-canvas" style={column}>
          <AspectRatio ratio={16 / 9}>
            <Image src={forest} alt="Forest canopy at sunrise" height="100%" radius="none" />
          </AspectRatio>
        </div>
        <p className="docs-note">The frame follows the width of its container and keeps the ratio.</p>
      </section>

      <section className="docs-section">
        <h2>Ratios</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <AspectRatio ratio={1} maxWidth={180}>
            <Image src={ocean} alt="Ocean waves" height="100%" radius="none" />
          </AspectRatio>
          <AspectRatio ratio="4 / 3" maxWidth={240}>
            <Image src={forest} alt="Forest canopy at sunrise" height="100%" radius="none" />
          </AspectRatio>
          <AspectRatio ratio="3 / 4" maxWidth={135}>
            <Image src={dune} alt="Sand dune" height="100%" radius="none" />
          </AspectRatio>
          <AspectRatio ratio={21 / 9} maxWidth={315}>
            <Image src={ocean} alt="Ocean waves" height="100%" radius="none" />
          </AspectRatio>
        </div>
        <p className="docs-note">Square, 4 / 3, portrait 3 / 4 and a cinematic 21 / 9.</p>
      </section>

      <section className="docs-section">
        <h2>Any content</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <AspectRatio ratio={4 / 3} maxWidth={280}>
            <Card variant="raised" style={{ width: '100%' }}>
              <CardBody>
                A card inside a fixed-ratio frame. Longer content is clipped by the frame instead of
                changing its height, so the layout never shifts.
              </CardBody>
            </Card>
          </AspectRatio>
          <AspectRatio ratio={1} maxWidth={210}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--creu-fg-muted)',
                fontSize: 'var(--creu-text-sm)',
                background: 'linear-gradient(135deg, var(--creu-surface-raised), var(--creu-surface-inset))',
              }}
            >
              Raw div
            </div>
          </AspectRatio>
        </div>
      </section>

      <section className="docs-section">
        <h2>Half width</h2>
        <div className="docs-canvas" style={column}>
          <AspectRatio ratio={16 / 9} maxWidth="50%">
            <Image src={dune} alt="Sand dune" height="100%" radius="none" />
          </AspectRatio>
        </div>
      </section>
      <DocsCodeBlock code={aspectRatioCode} />
    </article>
  );
}
