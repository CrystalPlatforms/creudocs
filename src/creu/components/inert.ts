// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

/**
 * Callback ref that sets the `inert` attribute directly in the DOM — internal, not public API.
 * The only spelling that is clean in React 18 and 19 at once: React 18 doesn't know `inert`
 * and drops the boolean value, while React 19 reads an empty string as false (and warns
 * about strings). The ref callback runs in the commit phase, before paint, so the inert
 * content isn't clickable or focusable even during the transition frame.
 */
export const inertRef =
  (inert: boolean) =>
  (node: HTMLElement | null): void => {
    if (node) node.toggleAttribute('inert', inert);
  };
