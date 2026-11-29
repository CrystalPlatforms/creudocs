// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useCallback, useEffect, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { ToggleGroup } from './ToggleGroup';
import { Toggle } from './Toggle';
import type { ButtonSize } from './Button';
import { IconDeviceDesktop, IconMoon, IconSun } from './icons';
import './ThemeSwitcher.css';

export type CreuThemeMode = 'light' | 'dark' | 'system';
export type CreuResolvedTheme = 'light' | 'dark';

const SYSTEM_QUERY = '(prefers-color-scheme: light)';

const isMode = (value: unknown): value is CreuThemeMode =>
  value === 'light' || value === 'dark' || value === 'system';

const readStored = (key: string): CreuThemeMode | null => {
  try {
    const raw = window.localStorage.getItem(key);
    return isMode(raw) ? raw : null;
  } catch {
    return null;
  }
};

const writeStored = (key: string, mode: CreuThemeMode) => {
  try {
    window.localStorage.setItem(key, mode);
  } catch {
    // Without localStorage access the choice simply isn't remembered.
  }
};

const readSystemTheme = (): CreuResolvedTheme =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia(SYSTEM_QUERY).matches
    ? 'light'
    : 'dark';

export interface UseCreuThemeOptions {
  /** Mode — controlled. Without it the component keeps its own state. */
  value?: CreuThemeMode;
  /** Initial mode when none is stored. Defaults to "system". */
  defaultValue?: CreuThemeMode;
  /** Called after a mode is picked, with the already-resolved theme. */
  onChange?: (mode: CreuThemeMode, resolvedTheme: CreuResolvedTheme) => void;
  /** Called when the resolved theme changes — including when the system changes prefers-color-scheme. */
  onResolvedThemeChange?: (resolvedTheme: CreuResolvedTheme) => void;
  /** localStorage key for persisting the mode (a stored value wins over defaultValue). */
  storageKey?: string;
}

export interface UseCreuThemeResult {
  /** The selected mode. */
  mode: CreuThemeMode;
  /** Theme to apply: the mode itself, and for "system" — the current system theme. */
  resolvedTheme: CreuResolvedTheme;
  /** Sets the mode (and persists it when storageKey is given). */
  setMode: (mode: CreuThemeMode) => void;
  /** Current system theme — regardless of the mode. */
  systemTheme: CreuResolvedTheme;
}

/**
 * useCreuTheme — theme mode state (light / dark / system) without touching the DOM:
 * the app sets `data-theme` itself from `resolvedTheme`. One source of truth for
 * both the header switch and the Theme Switcher.
 */
export function useCreuTheme({
  value,
  defaultValue = 'system',
  onChange,
  onResolvedThemeChange,
  storageKey,
}: UseCreuThemeOptions = {}): UseCreuThemeResult {
  const [internalMode, setInternalMode] = useState<CreuThemeMode>(() => {
    // A stored choice takes precedence over defaultValue — like the layout in Resizable Panels.
    const stored = storageKey ? readStored(storageKey) : null;
    return stored ?? defaultValue;
  });
  const mode = value ?? internalMode;
  const [systemTheme, setSystemTheme] = useState<CreuResolvedTheme>(readSystemTheme);

  // The "system" mode tracks prefers-color-scheme changes live.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const query = window.matchMedia(SYSTEM_QUERY);
    const update = () => setSystemTheme(query.matches ? 'light' : 'dark');
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const resolvedTheme: CreuResolvedTheme = mode === 'system' ? systemTheme : mode;

  // Report the resolved theme only on change, not at startup.
  const lastResolved = useRef(resolvedTheme);
  useEffect(() => {
    if (lastResolved.current === resolvedTheme) return;
    lastResolved.current = resolvedTheme;
    onResolvedThemeChange?.(resolvedTheme);
  }, [resolvedTheme, onResolvedThemeChange]);

  const setMode = useCallback(
    (next: CreuThemeMode) => {
      if (value === undefined) setInternalMode(next);
      if (storageKey) writeStored(storageKey, next);
      onChange?.(next, next === 'system' ? systemTheme : next);
    },
    [value, storageKey, onChange, systemTheme],
  );

  return { mode, resolvedTheme, setMode, systemTheme };
}

export interface ThemeSwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Mode — controlled. */
  value?: CreuThemeMode;
  /** Initial mode — uncontrolled. Defaults to "system" (or the stored one). */
  defaultValue?: CreuThemeMode;
  /** Called after a mode is picked, with the already-resolved theme. */
  onChange?: (mode: CreuThemeMode, resolvedTheme: CreuResolvedTheme) => void;
  /** Called when the resolved theme changes (including system theme changes). */
  onResolvedThemeChange?: (resolvedTheme: CreuResolvedTheme) => void;
  /** localStorage key for persisting the mode. */
  storageKey?: string;
  /** Segment size. Defaults to "md". */
  size?: ButtonSize;
  /** Shows text labels; without them each button carries an aria-label. Defaults to true. */
  showLabels?: boolean;
  /** Icons for the three modes — library defaults. */
  lightIcon?: ReactNode;
  darkIcon?: ReactNode;
  systemIcon?: ReactNode;
  /** Group label for screen readers. Defaults to "Color theme". */
  'aria-label'?: string;
  /** Mode names (text or aria-label). Defaults to "Light", "Dark", "System". */
  lightLabel?: string;
  darkLabel?: string;
  systemLabel?: string;
}

/**
 * Theme Switcher — a light / dark / system segment on ToggleGroup. State is run by
 * useCreuTheme (controlled or uncontrolled, with localStorage persistence),
 * and the app applies `resolvedTheme` to <html data-theme>.
 */
export function ThemeSwitcher({
  value,
  defaultValue,
  onChange,
  onResolvedThemeChange,
  storageKey,
  size = 'md',
  showLabels = true,
  lightIcon = <IconSun />,
  darkIcon = <IconMoon />,
  systemIcon = <IconDeviceDesktop />,
  'aria-label': ariaLabel = 'Color theme',
  lightLabel = 'Light',
  darkLabel = 'Dark',
  systemLabel = 'System',
  className,
  ...rest
}: ThemeSwitcherProps) {
  const { mode, setMode } = useCreuTheme({ value, defaultValue, onChange, onResolvedThemeChange, storageKey });

  const options: { value: CreuThemeMode; label: string; icon: ReactNode }[] = [
    { value: 'light', label: lightLabel, icon: lightIcon },
    { value: 'dark', label: darkLabel, icon: darkIcon },
    { value: 'system', label: systemLabel, icon: systemIcon },
  ];

  return (
    <ToggleGroup
      type="single"
      size={size}
      aria-label={ariaLabel}
      className={['creu-theme-switcher', className].filter(Boolean).join(' ')}
      value={mode}
      onValueChange={(next) => {
        // Clicking the current mode doesn't deselect it — a theme must always be selected.
        if (isMode(next) && next !== mode) setMode(next);
      }}
      {...rest}
    >
      {options.map((option) => (
        <Toggle
          key={option.value}
          value={option.value}
          leading={option.icon}
          aria-label={showLabels ? undefined : option.label}
        >
          {showLabels ? option.label : null}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
