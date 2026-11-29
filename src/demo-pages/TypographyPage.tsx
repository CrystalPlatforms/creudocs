import { Typography } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { stack } from './demo-helpers';

const typographyCode = `import { Typography } from '@crystalplatforms/creu';

<Typography as="div" size="xl">ABeeZee heading</Typography>
<Typography as="div" tone="muted">Muted body text</Typography>`;

export default function TypographyPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Typography</h1>
      </header>

      <section className="docs-section">
        <h2>Sans</h2>
        <div className="docs-canvas" style={stack}>
          <Typography family="sans" size="xl" as="div">ABeeZee heading</Typography>
          <Typography family="sans" as="div">ABeeZee body text</Typography>
        </div>
      </section>

      <section className="docs-section">
        <h2>Serif</h2>
        <div className="docs-canvas" style={stack}>
          <Typography family="serif" size="xl" as="div">Source Serif 4 heading</Typography>
          <Typography family="serif" as="div">Source Serif 4 body text</Typography>
        </div>
      </section>

      <section className="docs-section">
        <h2>Monospace</h2>
        <div className="docs-canvas" style={stack}>
          <Typography family="mono" size="xl" as="div">IBM Plex Mono heading</Typography>
          <Typography family="mono" as="div">IBM Plex Mono body text</Typography>
        </div>
      </section>

      <section className="docs-section">
        <h2>Scale</h2>
        <div className="docs-canvas" style={stack}>
          <Typography size="4xl" as="div">Text 4xl</Typography>
          <Typography size="3xl" as="div">Text 3xl</Typography>
          <Typography size="2xl" as="div">Text 2xl</Typography>
          <Typography size="xl" as="div">Text xl</Typography>
          <Typography size="lg" as="div">Text lg</Typography>
          <Typography size="md" as="div">Text md</Typography>
          <Typography size="sm" as="div">Text sm</Typography>
          <Typography size="xs" as="div">Text xs</Typography>
        </div>
      </section>

      <section className="docs-section">
        <h2>Weights</h2>
        <div className="docs-canvas" style={stack}>
          <Typography as="div">Regular weight</Typography>
          <Typography as="div" weight={500}>Medium weight</Typography>
        </div>
        <p className="docs-note">The sans face ships a single weight; 500 is synthesized by the browser.</p>
      </section>

      <section className="docs-section">
        <h2>Tones</h2>
        <div className="docs-canvas" style={stack}>
          <Typography as="div">Default paragraph</Typography>
          <Typography as="div" tone="muted">Muted paragraph</Typography>
          <Typography as="div" tone="accent">Accent paragraph</Typography>
          <Typography as="div" tone="destructive">Destructive paragraph</Typography>
        </div>
      </section>

      <section className="docs-section">
        <h2>Truncation</h2>
        <div className="docs-canvas" style={stack}>
          <Typography as="div" truncate style={{ maxWidth: 280 }}>
            A long sentence that gets cut off with an ellipsis
          </Typography>
        </div>
        <p className="docs-note">Shrink the canvas to see the ellipsis appear.</p>
      </section>
      <DocsCodeBlock code={typographyCode} />
    </article>
  );
}
