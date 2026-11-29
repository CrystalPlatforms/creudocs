import { Skeleton } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const skeletonCode = `import { Skeleton } from '@crystalplatforms/creu';

<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <Skeleton height={40} circle />
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
    <Skeleton width="45%" height={12} />
    <Skeleton width="78%" height={10} />
  </div>
</div>`;

export default function SkeletonPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Skeleton</h1>
      </header>

      <section className="docs-section">
        <h2>Text lines</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Skeleton width="92%" height={14} />
          <Skeleton width="100%" height={14} />
          <Skeleton width="64%" height={14} />
        </div>
      </section>

      <section className="docs-section">
        <h2>Card layout</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Skeleton height={40} circle />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
              <Skeleton width="45%" height={12} />
              <Skeleton width="78%" height={10} />
            </div>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Blocks</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <Skeleton width={220} height={120} />
          <Skeleton width={120} height={28} />
        </div>
      </section>
      <DocsCodeBlock code={skeletonCode} />
    </article>
  );
}
