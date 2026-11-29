import { useState } from 'react';
import { NumberField, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const numberFieldCode = `import { NumberField } from '@crystalplatforms/creu';

<NumberField
  min={0}
  max={10}
  defaultValue={1}
  onValueChange={(value) => console.log(value)}
  aria-label="Quantity"
/>`;

export default function NumberFieldPage() {
  const [quantity, setQuantity] = useState<number | null>(2);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Number Field</h1>
      </header>

        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NumberField placeholder="Any number" />
            </div>
            <div className="docs-field">
              <NumberField min={0} max={10} defaultValue={1} aria-label="Quantity" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Step</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NumberField step={0.1} defaultValue={0.5} aria-label="Price step 0.1" />
            </div>
            <div className="docs-field">
              <NumberField step={5} defaultValue={100} min={0} aria-label="Price step 5" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NumberField size="sm" defaultValue={1} aria-label="Small number field" />
            </div>
            <div className="docs-field">
              <NumberField size="md" defaultValue={2} aria-label="Medium number field" />
            </div>
            <div className="docs-field">
              <NumberField size="lg" defaultValue={3} aria-label="Large number field" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NumberField min={0} max={10} value={quantity} onValueChange={setQuantity} aria-label="Quantity" />
            </div>
            <Pill variant="accent">Quantity: {quantity ?? '—'}</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Hide steppers</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NumberField hideSteppers defaultValue={42} aria-label="Number without steppers" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NumberField disabled defaultValue={7} aria-label="Disabled number field" />
            </div>
            <div className="docs-field">
              <NumberField disabled min={0} max={10} aria-label="Disabled empty number field" placeholder="Disabled" />
            </div>
          </div>
        </section>
      <DocsCodeBlock code={numberFieldCode} />
    </article>
  );
}
