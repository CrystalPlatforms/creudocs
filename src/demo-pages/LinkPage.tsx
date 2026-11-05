import { Link } from '../creu';

export default function LinkPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Link</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <Link href="#/components/link">Accent link</Link>
          <Link href="#/components/link" variant="quiet">
            Quiet link
          </Link>
        </div>
      </section>

      <section className="docs-section">
        <h2>In text</h2>
        <div className="docs-canvas">
          <p style={{ margin: 0, maxWidth: 420, lineHeight: 1.6 }}>
            Creu is a design system built around{' '}
            <Link href="#/introduction" variant="quiet">
              Creumorphism
            </Link>
            , a soft take on{' '}
            <Link href="#/components/button">neumorphic surfaces</Link> with a
            green accent.
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>External</h2>
        <div className="docs-canvas">
          <Link href="https://github.com/CrystalPlatforms/creudocs" external>
            GitHub repository
          </Link>
          <Link href="https://free-for.dev" external variant="quiet">
            free-for.dev
          </Link>
        </div>
        <p className="docs-note">
          External links open in a new tab with rel="noreferrer noopener".
        </p>
      </section>
    </article>
  );
}
