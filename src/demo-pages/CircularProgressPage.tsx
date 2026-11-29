import { CircularProgress } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const circularProgressCode = `import { CircularProgress } from '@crystalplatforms/creu';

<CircularProgress value={62} size={44}>62%</CircularProgress>
<CircularProgress indeterminate />`;

export default function CircularProgressPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Circular Progress</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <CircularProgress value={24} />
          <CircularProgress value={62} />
          <CircularProgress value={91} />
        </div>
      </section>

      <section className="docs-section">
        <h2>With value</h2>
        <div className="docs-canvas">
          <CircularProgress value={62} size={44}>
            62%
          </CircularProgress>
          <CircularProgress value={91} size={44}>
            91%
          </CircularProgress>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <CircularProgress value={45} size={24} />
          <CircularProgress value={45} size={36} />
          <CircularProgress value={45} size={56} />
        </div>
      </section>

      <section className="docs-section">
        <h2>Indeterminate</h2>
        <div className="docs-canvas">
          <CircularProgress indeterminate />
          <CircularProgress indeterminate size={56} />
        </div>
      </section>
      <DocsCodeBlock code={circularProgressCode} />
    </article>
  );
}
