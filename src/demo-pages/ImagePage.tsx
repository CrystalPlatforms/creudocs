import { useState } from 'react';
import { Button, Image } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconPhoto, IconRefresh } from '@tabler/icons-react';
import { brokenImage, gradientPhoto, wideStrip } from './demo-media';
import { column, iconProps } from './demo-helpers';

const meadow = gradientPhoto('#15803d', '#bef264', 640, 480);
const dusk = gradientPhoto('#4c1d95', '#f472b6', 640, 480);
// A 4:1 image inside a 4:3 frame — every fit option treats it differently (side cropping, bars, stretching).
const pattern = wideStrip();

const fits = ['cover', 'contain', 'fill', 'none', 'scale-down'] as const;

const imageCode = `import { Image } from '@crystalplatforms/creu';

<Image
  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=640"
  alt="Forest canopy at sunrise"
  width={320}
  aspectRatio="21 / 9"
  radius="lg"
  onLoad={() => console.log('loaded')}
/>`;

export default function ImagePage() {
  const [reloadKey, setReloadKey] = useState(0);
  const [lastState, setLastState] = useState('idle');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Image</h1>
      </header>

      <section className="docs-section">
        <h2>Fit</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          {fits.map((fit) => (
            <figure key={fit} style={{ margin: 0, width: 160 }}>
              <div style={{ boxShadow: '0 0 0 1px var(--creu-border-strong)', borderRadius: 6 }}>
                <Image src={pattern} alt={`Wide strip fitted with ${fit}`} width={160} height={120} fit={fit} radius="sm" />
              </div>
              <figcaption className="docs-hint" style={{ textAlign: 'center' }}>
                {fit}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="docs-note">A 400 × 100 strip in a 160 × 120 frame (outlined): cover crops the sides, contain adds bars, fill stretches, none keeps the natural size, scale-down shrinks to fit.</p>
      </section>

      <section className="docs-section">
        <h2>Radius</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <Image src={dusk} alt="Dusk gradient" width={120} height={120} radius="none" />
          <Image src={dusk} alt="Dusk gradient" width={120} height={120} radius="sm" />
          <Image src={dusk} alt="Dusk gradient" width={120} height={120} radius="md" />
          <Image src={dusk} alt="Dusk gradient" width={120} height={120} radius="lg" />
          <Image src={dusk} alt="Dusk gradient" width={120} height={120} radius="pill" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Reserved box</h2>
        <div className="docs-canvas" style={column}>
          <Image key={`w-${reloadKey}`} src={meadow} alt="Meadow" width={320} height={180} onLoad={() => setLastState('loaded')} />
          <Image key={`r-${reloadKey}`} src={dusk} alt="Dusk gradient" width={160} aspectRatio={1} radius="md" />
          <Image key={`f-${reloadKey}`} src={meadow} alt="Meadow" width="100%" aspectRatio="21 / 9" radius="lg" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Button
              size="sm"
              onClick={() => {
                setLastState('loading');
                setReloadKey((current) => current + 1);
              }}
            >
              <IconRefresh {...iconProps} /> Reload
            </Button>
            <p className="docs-note" style={{ margin: 0 }} aria-live="polite">
              Last state: {lastState}
            </p>
          </div>
        </div>
        <p className="docs-note">
          Width + height, a ratio instead of height, or a full-width frame. Space is reserved before the
          image arrives, so nothing shifts. Images load lazily and decode asynchronously by default.
        </p>
      </section>

      <section className="docs-section">
        <h2>Error fallback</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <Image src={brokenImage} alt="Could not load meadow" width={160} height={120} />
          <Image
            src={brokenImage}
            alt=""
            width={160}
            height={120}
            radius="lg"
            fallback={
              <>
                <IconPhoto {...iconProps} /> Preview unavailable
              </>
            }
          />
          <Image
            src={brokenImage}
            alt="Could not load dusk"
            width={120}
            aspectRatio={1}
            radius="pill"
            fallback="Retry later"
          />
        </div>
        <p className="docs-note">The default fallback is a photo icon; pass any node to replace it.</p>
      </section>

      <section className="docs-section">
        <h2>Natural size</h2>
        <div className="docs-canvas" style={column}>
          <Image src={pattern} alt="Pattern at natural proportions" width={200} radius="md" loading="eager" />
          <p className="docs-note" style={{ marginTop: 0 }}>
            Without height or ratio the frame takes the image proportions once loaded. Such images should load eagerly
            or get explicit dimensions.
          </p>
        </div>
      </section>
      <DocsCodeBlock code={imageCode} />
    </article>
  );
}
