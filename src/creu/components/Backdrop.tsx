// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect } from 'react';
import type { HTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import { lockScroll, unlockScroll, useDelayedUnmount } from './overlay';
import './Backdrop.css';

export interface BackdropProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose'> {
  /** Whether the layer is visible — fully controlled mode. */
  open: boolean;
  /** Called when the layer is clicked. */
  onClose?: () => void;
  /** Blurs the page behind the layer. Defaults to false. */
  blur?: boolean;
}

/** Backdrop — dimming layer that covers the page; a base for custom overlays. */
export const Backdrop = function Backdrop({
  open,
  onClose,
  blur = false,
  className,
  ...rest
}: BackdropProps) {
  // The page behind the layer doesn't scroll.
  useEffect(() => {
    if (!open) return;
    lockScroll();
    return () => unlockScroll();
  }, [open]);

  const mounted = useDelayedUnmount(open);
  const closing = mounted && !open;

  if (!mounted) return null;

  const classes = ['creu-backdrop'];
  if (blur) classes.push('creu-backdrop--blur');
  if (closing) classes.push('creu-backdrop--closing');
  if (className) classes.push(className);

  return createPortal(
    <div
      aria-hidden="true"
      className={classes.join(' ')}
      onClick={() => onClose?.()}
      {...rest}
    />,
    document.body,
  );
};
