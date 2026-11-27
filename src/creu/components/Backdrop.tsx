import { useEffect } from 'react';
import type { HTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import { lockScroll, unlockScroll, useDelayedUnmount } from './overlay';
import './Backdrop.css';

export interface BackdropProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose'> {
  /** Czy warstwa jest widoczna — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane po kliknięciu w warstwę. */
  onClose?: () => void;
  /** Rozmywa stronę pod warstwą. Domyślnie false. */
  blur?: boolean;
}

/** Backdrop — zaciemniająca warstwa zamykająca stronę; podstawa pod własne nakładki. */
export const Backdrop = function Backdrop({
  open,
  onClose,
  blur = false,
  className,
  ...rest
}: BackdropProps) {
  // Strona pod warstwą nie scrolluje.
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
