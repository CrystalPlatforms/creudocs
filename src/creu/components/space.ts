/**
 * Wewnętrzny, wspólny dla komponentów układu (Box, Container, Grid, Stack, Masonry):
 * skala odstępów `--creu-space-*` z tokens.css. Typ jest publiczny, bo wchodzi w propsy.
 */
export type CreuSpace = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** Klasa modyfikatora dla kroku skali, np. spaceClass('grid', 'gap', 'md') → "creu-grid--gap-md". */
export const spaceClass = (block: string, key: string, value: CreuSpace): string =>
  `creu-${block}--${key}-${value}`;

/** Liczba jako px; string (jednostka CSS) przechodzi bez zmian. */
export const toLength = (value: number | string): string =>
  typeof value === 'number' ? `${value}px` : value;
