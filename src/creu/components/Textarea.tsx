// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import './Textarea.css';

export type TextareaSize = 'sm' | 'md' | 'lg';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Size. Defaults to "md". */
  size?: TextareaSize;
  /** Error state — red border and aria-invalid. */
  invalid?: boolean;
}

const sizeClass: Record<TextareaSize, string> = {
  sm: 'creu-textarea--sm',
  md: 'creu-textarea--md',
  lg: 'creu-textarea--lg',
};

/** Multi-line field — same inset as Input, vertical-only resize,
 *  so the form layout doesn't sprawl sideways. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { size = 'md', invalid, className, ...rest },
  ref,
) {
  const classes = ['creu-textarea', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <textarea
      ref={ref}
      className={classes.join(' ')}
      data-invalid={invalid || undefined}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});
