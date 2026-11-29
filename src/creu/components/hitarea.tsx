// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { MouseEventHandler } from 'react';
import './hitarea.css';

interface HitAreaProps {
  /** Href — the area becomes a link stretched over the container. */
  href?: string;
  /** Click on the area. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Disables the area (button) or blocks the link. */
  disabled?: boolean;
  /** Pressed state (aria-pressed) — for containers that act as toggles. */
  pressed?: boolean;
  /** Marks the current position (aria-current) — for links. */
  current?: boolean;
  /** Accessible name — the area is invisible, so a name is required. */
  label: string;
  /** Id of the element naming the area (aria-labelledby); label stays as the fallback name. */
  labelledBy?: string;
}

/** Internal, invisible click target stretched over the whole clickable container
 *  (Card, Item, Entity, Material). Thanks to it the container stays a plain div,
 *  and nested buttons and links remain valid HTML.
 *  The parent must have position: relative; siblings rise above the area via z-index,
 *  and the focus ring is drawn by the parent through :has(.creu-hitarea:focus-visible). */
export function HitArea({ href, onClick, disabled, pressed, current, label, labelledBy }: HitAreaProps) {
  const handleClick: MouseEventHandler<HTMLElement> = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  if (href != null) {
    return (
      <a
        href={href}
        className="creu-hitarea"
        aria-labelledby={labelledBy}
        aria-label={label}
        aria-current={current ? 'true' : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
      />
    );
  }

  return (
    <button
      type="button"
      className="creu-hitarea"
      aria-labelledby={labelledBy}
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={handleClick}
    />
  );
}
