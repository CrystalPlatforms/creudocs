import { Badge, Button, ThemeSwitcher } from '../creu';
import type { CreuResolvedTheme, CreuThemeMode } from '../creu';
import { CodeBlock } from '../creu';

interface ThemingPageProps {
  /** The docs shell's mode, shared with the corner toggle. */
  mode: CreuThemeMode;
  /** The theme applied to <html data-theme>. */
  resolvedTheme: CreuResolvedTheme;
  onModeChange: (mode: CreuThemeMode) => void;
}

interface ColorTokenRow {
  token: string;
  dark: string;
  light: string;
}

interface ValueTokenRow {
  token: string;
  value: string;
}

const surfaceTokens: ColorTokenRow[] = [
  { token: '--creu-bg', dark: '#121212', light: '#ffffff' },
  { token: '--creu-surface', dark: '#121212', light: '#ffffff' },
  { token: '--creu-surface-raised', dark: '#1a1a1a', light: '#f7f7f8' },
  { token: '--creu-surface-inset', dark: '#0d0d0d', light: '#ededf0' },
];

const textTokens: ColorTokenRow[] = [
  { token: '--creu-fg', dark: '#f5f5f5', light: '#252629' },
  { token: '--creu-fg-muted', dark: '#a0a0a0', light: '#74767b' },
];

const lineTokens: ColorTokenRow[] = [
  { token: '--creu-border', dark: '#292929', light: '#e9e9eb' },
  { token: '--creu-border-strong', dark: '#3f3f46', light: '#d4d4d8' },
];

const accentTokens: ColorTokenRow[] = [
  { token: '--creu-accent', dark: '#167c51', light: '#2bc585' },
  { token: '--creu-accent-hover', dark: '#1a905e', light: '#24b478' },
  { token: '--creu-accent-fg', dark: '#ffffff', light: '#212b27' },
  { token: '--creu-accent-soft', dark: 'rgba(99, 227, 146, 0.12)', light: 'rgba(43, 197, 133, 0.12)' },
  { token: '--creu-ring', dark: '#63e392', light: '#2bc585' },
];

const radiusTokens: ValueTokenRow[] = [
  { token: '--creu-radius-sm', value: '8px' },
  { token: '--creu-radius-md', value: '12px' },
  { token: '--creu-radius-lg', value: '16px' },
  { token: '--creu-radius-pill', value: '999px' },
];

const motionTokens: ValueTokenRow[] = [
  { token: '--creu-ease', value: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  { token: '--creu-ease-out', value: 'cubic-bezier(0.23, 1, 0.32, 1)' },
  { token: '--creu-duration', value: '160ms' },
  { token: '--creu-duration-fast', value: '100ms' },
];

function ColorTokenTable({ rows }: { rows: ColorTokenRow[] }) {
  return (
    <table className="docs-token-table">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Dark</th>
          <th scope="col">Light</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.token}>
            <td><code>{row.token}</code></td>
            <td>
              <span className="docs-swatch" style={{ background: row.dark }} aria-hidden="true" />
              <code>{row.dark}</code>
            </td>
            <td>
              <span className="docs-swatch" style={{ background: row.light }} aria-hidden="true" />
              <code>{row.light}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ValueTokenTable({ rows }: { rows: ValueTokenRow[] }) {
  return (
    <table className="docs-token-table">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Value</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.token}>
            <td><code>{row.token}</code></td>
            <td><code>{row.value}</code></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const customTokensCss = `/* After creu.css: retheme the whole kit from one place */
:root {
  --creu-accent: #7c5cff;
  --creu-accent-hover: #9a80ff;
  --creu-radius-md: 10px;
}`;

export default function ThemingPage({ mode, resolvedTheme, onModeChange }: ThemingPageProps) {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Theming</h1>
      </header>

      <div className="docs-prose">
        <p>
          Creu themes with one attribute. Every color, shadow, radius and duration is a{' '}
          <code>--creu-*</code> variable defined on <code>:root</code> in{' '}
          <code>tokens.css</code>, and that block is the dark theme. Adding{' '}
          <code>data-theme="light"</code> to <code>&lt;html&gt;</code> swaps the variable
          values. No component knows a theme exists; they all read{' '}
          <code>var(--creu-*)</code>.
        </p>
        <p>
          The pressed-in neumorphic shadows (<code>--creu-inset</code>,{' '}
          <code>--creu-inset-soft</code>, <code>--creu-inset-accent</code>,{' '}
          <code>--creu-raise</code>) also differ per theme. They live in the same two blocks.
        </p>
      </div>

      <section className="docs-section">
        <h2>Key tokens</h2>
        <h3>Surfaces</h3>
        <ColorTokenTable rows={surfaceTokens} />
        <h3>Text</h3>
        <ColorTokenTable rows={textTokens} />
        <h3>Lines</h3>
        <ColorTokenTable rows={lineTokens} />
        <h3>Accent</h3>
        <ColorTokenTable rows={accentTokens} />
        <h3>Radii</h3>
        <ValueTokenTable rows={radiusTokens} />
        <h3>Motion</h3>
        <ValueTokenTable rows={motionTokens} />
        <p className="docs-note">
          The full set, including the chart palette, is in <code>tokens.css</code> of the
          package.
        </p>
      </section>

      <section className="docs-section">
        <h2>Try it</h2>
        <div className="docs-canvas docs-theme-demo">
          <ThemeSwitcher value={mode} onChange={(next) => onModeChange(next)} />
          <span className="docs-theme-demo__divider" aria-hidden="true" />
          <Button>Bordered</Button>
          <Button variant="accent">Accent</Button>
          <Badge variant="accent">Badge</Badge>
        </div>
        <p className="docs-note">
          The switch drives the same <code>data-theme</code> attribute as the corner toggle;
          the resolved theme right now is <strong>{resolvedTheme}</strong>.
        </p>
      </section>

      <section className="docs-section">
        <h2>Custom tokens</h2>
        <div className="docs-prose">
          <p>
            Every component reads tokens through <code>var()</code>, so overriding a variable
            on <code>:root</code> rethemes the whole kit. Load <code>creu.css</code> first,
            then set your values:
          </p>
        </div>
        <CodeBlock label="CSS">{customTokensCss}</CodeBlock>
        <p className="docs-note">
          A third theme works the same way: a selector that resets the variables, for example{' '}
          <code>[data-theme=&quot;sepia&quot;]</code>. For the switching UI, use the exported{' '}
          <code>ThemeSwitcher</code> component or the <code>useCreuTheme</code> hook.
        </p>
      </section>
    </article>
  );
}
