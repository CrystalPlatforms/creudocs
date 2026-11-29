import { useState } from 'react';
import { Slider, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const sliderCode = `import { Slider } from '@crystalplatforms/creu';

<Slider
  min={0}
  max={100}
  step={5}
  defaultValue={25}
  onValueChange={(value) => console.log(value)}
  aria-label="Volume"
/>`;

export default function SliderPage() {
  const [volume, setVolume] = useState(40);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Slider</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <Slider defaultValue={0} aria-label="Empty slider" />
          </div>
          <div className="docs-field">
            <Slider min={0} max={100} step={5} defaultValue={25} aria-label="Step 5 slider" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <Slider min={0} max={100} value={volume} onValueChange={setVolume} aria-label="Volume" />
          </div>
          <Pill variant="accent">Volume: {volume}</Pill>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <Slider defaultValue={50} disabled aria-label="Disabled slider" />
          </div>
        </div>
      </section>
      <DocsCodeBlock code={sliderCode} />
    </article>
  );
}
