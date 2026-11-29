// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { IconButton } from './IconButton';
import type { IconButtonShape, IconButtonSize, IconButtonVariant } from './IconButton';
import './CopyButton.css';

export interface CopyButtonProps {
  /** Text copied to the clipboard. */
  value: string;
  /** Resting-state icon. Without it the button shows the text "Copy". */
  children?: ReactNode;
  /** Icon after copying (usually a checkmark). Without it the text "Copied". */
  copiedChildren?: ReactNode;
  /** Accessible name. Defaults to "Copy to clipboard". */
  label?: string;
  /** Accessible name after copying. Defaults to "Copied". */
  copiedLabel?: string;
  /** How long (ms) the copied state is held. Defaults to 2000. */
  duration?: number;
  /** Style and geometry inherited from Icon Button. */
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  shape?: IconButtonShape;
  className?: string;
}

/** Copy-to-clipboard button — a confirmation bubble after copying. */
export function CopyButton({
  value,
  children,
  copiedChildren,
  label = 'Copy to clipboard',
  copiedLabel = 'Copied',
  duration = 2000,
  variant = 'bordered',
  size = 'md',
  shape = 'square',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const copy = () => {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), duration);
    }).catch(() => {
      // No clipboard access (e.g. an insecure context) — no copied state.
    });
  };

  const classes = ['creu-copy-button'];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')}>
      <IconButton
        label={copied ? copiedLabel : label}
        variant={variant}
        size={size}
        shape={shape}
        onClick={copy}
        aria-live="polite"
      >
        {copied ? (copiedChildren ?? 'Copied') : (children ?? 'Copy')}
      </IconButton>
    </span>
  );
}
