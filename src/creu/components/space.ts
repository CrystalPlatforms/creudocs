// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

/**
 * Internal, shared by the layout components (Box, Container, Grid, Stack, Masonry):
 * the `--creu-space-*` spacing scale from tokens.css. The type is public because
 * it appears in props.
 */
export type CreuSpace = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** Modifier class for a scale step, e.g. spaceClass('grid', 'gap', 'md') → "creu-grid--gap-md". */
export const spaceClass = (block: string, key: string, value: CreuSpace): string =>
  `creu-${block}--${key}-${value}`;

/** Numbers become px; strings (CSS units) pass through unchanged. */
export const toLength = (value: number | string): string =>
  typeof value === 'number' ? `${value}px` : value;
