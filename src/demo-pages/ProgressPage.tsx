import { useEffect, useState } from 'react';
import { Progress } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const progressCode = `import { Progress } from '@crystalplatforms/creu';

<Progress value={64} showValue aria-label="Upload progress" />
<Progress indeterminate aria-label="Loading data" />`;

export default function ProgressPage() {
  const [value, setValue] = useState(64);

  // The bar is alive — it slowly climbs toward 100% and starts over.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setValue((current) => (current >= 100 ? 8 : current + 1));
    }, 180);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Progress</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Progress value={value} showValue aria-label="Upload progress" />
          <Progress value={36} aria-label="Static progress" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Progress size="sm" value={value} aria-label="Small progress" />
          <Progress size="md" value={value} aria-label="Medium progress" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Indeterminate</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Progress indeterminate aria-label="Loading data" />
          <Progress indeterminate size="sm" aria-label="Loading data small" />
        </div>
      </section>
      <DocsCodeBlock code={progressCode} />
    </article>
  );
}
