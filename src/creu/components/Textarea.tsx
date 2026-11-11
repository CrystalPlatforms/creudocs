import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import './Textarea.css';

export type TextareaSize = 'sm' | 'md' | 'lg';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Rozmiar. Domyślnie "md". */
  size?: TextareaSize;
  /** Stan błędu — czerwona ramka i aria-invalid. */
  invalid?: boolean;
}

const sizeClass: Record<TextareaSize, string> = {
  sm: 'creu-textarea--sm',
  md: 'creu-textarea--md',
  lg: 'creu-textarea--lg',
};

/** Pole wielolinijkowe — ten sam inset co Input, resize tylko w pionie,
 *  żeby układ formularza nie rozjeżdżał się w bok. */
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
