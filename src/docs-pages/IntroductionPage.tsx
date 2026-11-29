import BlurLens from '../components/BlurLens';
import { CodeBlock } from '../creu';
import { componentCount, componentGroupLinks } from '../data/docsNav';

interface IntroductionPageProps {
  /** Theme-dependent logo, shared with the sidebar brand. */
  logoSrc: string;
}

const quickStartTerminal = 'npm install @crystalplatforms/creu';

const quickStartTsx = `import '@crystalplatforms/creu/creu.css';
import { Button } from '@crystalplatforms/creu';

<Button variant="accent">Ship it</Button>`;

const quickStartHtml = '<html lang="en" data-theme="dark">';

export default function IntroductionPage({ logoSrc }: IntroductionPageProps) {
  return (
    <article className="docs-page docs-intro">
      <div className="introduction-logo introduction-logo--compact">
        <BlurLens src={logoSrc} alt="Creu" blur={50} lensSize={0.3} />
      </div>

      <header className="docs-header">
        <h1>Introduction</h1>
      </header>

      <div className="docs-prose">
        <p>
          Creu is a React component library. Its visual language is Creumorphism: light
          neumorphism on neutral surfaces, soft pressed-in shadows and a single green accent.
        </p>
        <p>
          The kit ships {componentCount} components, from Button to Data Grid. Everything is
          driven by plain CSS variables and the whole look lives in one stylesheet. The dark
          theme is the default; a light theme activates through one{' '}
          <code>data-theme</code> attribute on <code>&lt;html&gt;</code>. The library has zero
          runtime dependencies, and components take icons as <code>ReactNode</code> props, so it
          never locks you into an icon set.
        </p>
      </div>

      <section className="docs-section">
        <h2>Quick start</h2>
        <div className="docs-prose">
          <p>Install the package and import the stylesheet once:</p>
        </div>
        <CodeBlock label="Terminal">{quickStartTerminal}</CodeBlock>
        <CodeBlock label="TSX">{quickStartTsx}</CodeBlock>
        <div className="docs-prose docs-prose--spaced">
          <p>Set the theme on the root element. Dark is the default:</p>
        </div>
        <CodeBlock label="HTML">{quickStartHtml}</CodeBlock>
        <p className="docs-note">
          The tokens reference three typefaces: ABeeZee (sans), IBM Plex Mono (mono) and
          Source Serif 4 (serif). The package ships CSS, not font files. Load the families
          yourself, from Google Fonts or self-hosted, the way this docs site does.
        </p>
      </section>

      <section className="docs-section">
        <h2>The catalog</h2>
        <div className="docs-prose">
          <p>
            {componentCount} components in seven groups. The sidebar lists them all; each group
            starts here:
          </p>
          <ul className="docs-group-links">
            {componentGroupLinks.map((group) => (
              <li key={group.label}>
                <a href={group.href}>{group.label}</a>
                <span>
                  {group.count} {group.count === 1 ? 'component' : 'components'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="docs-section">
        <h2>Next</h2>
        <div className="docs-prose">
          <p>
            <a href="/theming">Theming</a> explains the token system with a live theme switch.
            Press <code>⌘K</code> (or <code>Ctrl+K</code>) anywhere to search the catalog.
          </p>
        </div>
      </section>
    </article>
  );
}
