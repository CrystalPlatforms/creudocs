import { useState } from 'react';
import { ThemeSwitcher } from '../creu';
import type { CreuResolvedTheme, CreuThemeMode } from '../creu';
import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react';

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;
const column = { alignItems: 'stretch' } as const;

interface ThemeSwitcherPageProps {
  /** Tryb strony dokumentacji — jedno źródło prawdy, wspólne z przełącznikiem w rogu. */
  mode: CreuThemeMode;
  /** Motyw zastosowany na <html data-theme>. */
  resolvedTheme: CreuResolvedTheme;
  onModeChange: (mode: CreuThemeMode) => void;
}

export default function ThemeSwitcherPage({ mode, resolvedTheme, onModeChange }: ThemeSwitcherPageProps) {
  const [standaloneResolved, setStandaloneResolved] = useState<CreuResolvedTheme | null>(null);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Theme Switcher</h1>
      </header>

      <section className="docs-section">
        <h2>This site</h2>
        <div className="docs-canvas">
          <ThemeSwitcher value={mode} onChange={onModeChange} />
        </div>
        <p className="docs-note" aria-live="polite">
          Mode: {mode}. Resolved: {resolvedTheme}. This switcher and the sun / moon toggle at the top right share one
          source of truth (<code>useCreuTheme</code>), so they cannot disagree; in system mode the page follows the OS.
        </p>
      </section>

      <section className="docs-section">
        <h2>Standalone with storage</h2>
        <div className="docs-canvas" style={column}>
          <div>
            <ThemeSwitcher
              defaultValue="system"
              storageKey="creudocs-demo-theme"
              onResolvedThemeChange={setStandaloneResolved}
              aria-label="Demo color theme"
            />
          </div>
          <p className="docs-note" style={{ marginTop: 0 }}>
            Remembers its own choice under <code>creudocs-demo-theme</code> and leaves the page alone. Resolved so
            far: {standaloneResolved ?? 'not reported yet'}.
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Icon only</h2>
        <div className="docs-canvas">
          <ThemeSwitcher
            showLabels={false}
            defaultValue="dark"
            lightIcon={<IconSun {...iconProps} />}
            darkIcon={<IconMoon {...iconProps} />}
            systemIcon={<IconDeviceDesktop {...iconProps} />}
          />
        </div>
        <p className="docs-note">Each button keeps its name from the label props, so only the visible text is hidden.</p>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <ThemeSwitcher size="sm" defaultValue="light" aria-label="Small theme switcher" />
          <ThemeSwitcher size="md" defaultValue="dark" aria-label="Medium theme switcher" />
          <ThemeSwitcher size="lg" defaultValue="system" aria-label="Large theme switcher" />
        </div>
      </section>
    </article>
  );
}
