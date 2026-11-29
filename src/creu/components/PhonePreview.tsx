// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import './PhonePreview.css';

export interface PhonePreviewProps extends HTMLAttributes<HTMLDivElement> {
  /** Screen width — number in px or a CSS unit. Defaults to 320. */
  width?: number | string;
  /** Screen height — number in px or a CSS unit. Defaults to 640. */
  height?: number | string;
  /** Status bar at the top of the screen, e.g. clock and icons. */
  statusBar?: ReactNode;
  /** Scrollable region name for screen readers. */
  label?: string;
  /** Screen content. Content taller than the screen scrolls inside it. */
  children?: ReactNode;
  /** Bar at the bottom of the screen, outside the scroll area — e.g. a primary action. Always visible above the home indicator. */
  footer?: ReactNode;
}

/**
 * Phone Preview — a phone frame (notch, status bar, home indicator) around arbitrary
 * content. The screen has a fixed width; content scrolls inside it. The content area is
 * focusable so it can be scrolled with the keyboard.
 */
export const PhonePreview = forwardRef<HTMLDivElement, PhonePreviewProps>(function PhonePreview(
  { width = 320, height = 640, statusBar, label, footer, className, children, ...rest },
  ref,
) {
  const classes = ['creu-phone-preview'];
  if (className) classes.push(className);

  // CSS custom properties don't get units from React — numbers must be given px explicitly.
  const toCss = (value: number | string) => (typeof value === 'number' ? `${value}px` : value);
  const style = {
    '--creu-phone-width': toCss(width),
    '--creu-phone-height': toCss(height),
  } as CSSProperties;

  return (
    <div ref={ref} className={classes.join(' ')} style={style} {...rest}>
      <div className="creu-phone-preview__screen">
        <span className="creu-phone-preview__notch" aria-hidden="true" />
        {statusBar != null ? <div className="creu-phone-preview__status">{statusBar}</div> : null}
        <div
          className="creu-phone-preview__viewport"
          role={label ? 'region' : undefined}
          aria-label={label}
          tabIndex={0}
        >
          {children}
        </div>
        {footer != null ? <div className="creu-phone-preview__footer">{footer}</div> : null}
        <span className="creu-phone-preview__home" aria-hidden="true" />
      </div>
    </div>
  );
});
