// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes } from 'react';
import './MiddleTruncate.css';

export interface MiddleTruncateProps extends HTMLAttributes<HTMLSpanElement> {
  /** Text to shorten — paths, identifiers, long values. */
  children: string;
  /** Total number of visible characters, ellipsis included. Defaults to 24. */
  length?: number;
}

/** Shortens long text in the middle: start + "…" + end.
    The full value sits in the title attribute (hover tooltip). */
export function MiddleTruncate({
  children,
  length = 24,
  className,
  title,
  ...rest
}: MiddleTruncateProps) {
  let display = children;
  if (children.length > length) {
    const visible = Math.max(length - 1, 1);
    const head = Math.ceil(visible / 2);
    const tail = visible - head;
    display = tail > 0
      ? `${children.slice(0, head)}…${children.slice(-tail)}`
      : `${children.slice(0, head)}…`;
  }

  const classes = ['creu-middle-truncate'];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')} title={title ?? children} {...rest}>
      {display}
    </span>
  );
}
