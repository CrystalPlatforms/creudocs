import { Link } from '../creu';

const row = { display: 'inline-flex', alignItems: 'center', gap: '14px' } as const;

export default function IconsPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Icons</h1>
      </header>

      <section className="docs-section">
        <h2>Tabler Icons</h2>
        <div className="docs-canvas">
          <span>Creu uses the Tabler Icons library.</span>
          <span style={row}>
            <Link href="https://tabler.io/icons" external>Landing page</Link>
            <Link href="https://github.com/tabler/tabler-icons" external>GitHub</Link>
          </span>
        </div>
      </section>
    </article>
  );
}
