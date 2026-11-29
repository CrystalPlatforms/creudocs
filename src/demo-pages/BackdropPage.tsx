import { useState } from 'react';
import { Backdrop, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const centeredStyle = {
  position: 'fixed',
  inset: 0,
  zIndex: 210,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
} as const;

const backdropCode = `import { Backdrop } from '@crystalplatforms/creu';

<Backdrop open onClose={() => {}} blur />`;

export default function BackdropPage() {
  const [open, setOpen] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Backdrop</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setOpen(true)}>
            Show backdrop
          </Button>
        </div>
        <p className="docs-hint">Click anywhere to dismiss.</p>
        <Backdrop open={open} onClose={() => setOpen(false)} blur />
        {open ? (
          <div style={centeredStyle}>
            <Button variant="accent" onClick={() => setOpen(false)}>
              Done
            </Button>
          </div>
        ) : null}
      </section>
      <DocsCodeBlock code={backdropCode} />
    </article>
  );
}
