import { Gauge } from '../creu';

export default function GaugeMeterPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Gauge / Meter</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Gauge value={72} label="of 100 GB" />
          <Gauge value={38} label="of 100 GB" />
          <Gauge value={95} label="of 100 GB" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Gauge size="sm" value={64} />
          <Gauge size="md" value={64} />
          <Gauge size="lg" value={64} label="uptime" />
        </div>
      </section>
    </article>
  );
}
