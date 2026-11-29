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
    // Bez dostępu do localStorage wybór po prostu nie jest pamiętany.
  }
};

const readSystemTheme = (): CreuResolvedTheme =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia(SYSTEM_QUERY).matches
    ? 'light'
    : 'dark';

export interface UseCreuThemeOptions {
  /** Tryb — tryb kontrolowany. Bez tego komponent prowadzi własny stan. */
  value?: CreuThemeMode;
  /** Tryb na start, gdy nie ma zapamiętanego. Domyślnie "system". */
  defaultValue?: CreuThemeMode;
  /** Wywoływane po wyborze trybu, z już rozwiązanym motywem. */
  onChange?: (mode: CreuThemeMode, resolvedTheme: CreuResolvedTheme) => void;
  /** Wywoływane, gdy zmienia się rozwiązany motyw — także gdy system zmieni prefers-color-scheme. */
  onResolvedThemeChange?: (resolvedTheme: CreuResolvedTheme) => void;
  /** Klucz localStorage do zapamiętania trybu (zapis wygrywa z defaultValue). */
  storageKey?: string;
}

export interface UseCreuThemeResult {
  /** Wybrany tryb. */
  mode: CreuThemeMode;
  /** Motyw do zastosowania: tryb, a dla "system" — bieżący motyw systemu. */
  resolvedTheme: CreuResolvedTheme;
  /** Ustawia tryb (i zapamiętuje, gdy podano storageKey). */
  setMode: (mode: CreuThemeMode) => void;
  /** Bieżący motyw systemu — niezależnie od trybu. */
  systemTheme: CreuResolvedTheme;
}

/**
 * useCreuTheme — stan trybu motywu (light / dark / system) bez dotykania DOM:
 * aplikacja sama ustawia `data-theme` z `resolvedTheme`. Jedno źródło prawdy dla
 * przełącznika w nagłówku i dla Theme Switcher.
 */
export function useCreuTheme({
  value,
  defaultValue = 'system',
  onChange,
  onResolvedThemeChange,
  storageKey,
}: UseCreuThemeOptions = {}): UseCreuThemeResult {
  const [internalMode, setInternalMode] = useState<CreuThemeMode>(() => {
    // Zapamiętany wybór ma pierwszeństwo przed defaultValue — jak układ w Resizable Panel.
    const stored = storageKey ? readStored(storageKey) : null;
    return stored ?? defaultValue;
  });
  const mode = value ?? internalMode;
  const [systemTheme, setSystemTheme] = useState<CreuResolvedTheme>(readSystemTheme);

  // Tryb "system" śledzi zmianę prefers-color-scheme na żywo.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const query = window.matchMedia(SYSTEM_QUERY);
    const update = () => setSystemTheme(query.matches ? 'light' : 'dark');
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const resolvedTheme: CreuResolvedTheme = mode === 'system' ? systemTheme : mode;

  // Raport rozwiązanego motywu tylko przy zmianie, nie na starcie.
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
  /** Tryb — tryb kontrolowany. */
  value?: CreuThemeMode;
  /** Tryb na start — tryb niekontrolowany. Domyślnie "system" (albo zapamiętany). */
  defaultValue?: CreuThemeMode;
  /** Wywoływane po wyborze trybu, z już rozwiązanym motywem. */
  onChange?: (mode: CreuThemeMode, resolvedTheme: CreuResolvedTheme) => void;
  /** Wywoływane, gdy zmienia się rozwiązany motyw (także przy zmianie motywu systemu). */
  onResolvedThemeChange?: (resolvedTheme: CreuResolvedTheme) => void;
  /** Klucz localStorage do zapamiętania trybu. */
  storageKey?: string;
  /** Rozmiar segmentu. Domyślnie "md". */
  size?: ButtonSize;
  /** Pokazuje etykiety tekstowe; bez nich nazwę niesie aria-label każdego przycisku. Domyślnie true. */
  showLabels?: boolean;
  /** Ikony trzech trybów — domyślne z biblioteki. */
  lightIcon?: ReactNode;
  darkIcon?: ReactNode;
  systemIcon?: ReactNode;
  /** Etykieta grupy dla czytników ekranu. Domyślnie "Color theme". */
  'aria-label'?: string;
  /** Nazwy trybów (tekst albo aria-label). Domyślnie "Light", "Dark", "System". */
  lightLabel?: string;
  darkLabel?: string;
  systemLabel?: string;
}

/**
 * Theme Switcher — segment light / dark / system na ToggleGroup. Stan prowadzi
 * useCreuTheme (kontrolowany albo niekontrolowany, z zapisem w localStorage),
 * a aplikacja stosuje `resolvedTheme` na <html data-theme>.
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
        // Klik w aktualny tryb nie odznacza go — motyw musi być zawsze wybrany.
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
