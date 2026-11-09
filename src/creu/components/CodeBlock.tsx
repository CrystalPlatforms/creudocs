import type { HTMLAttributes, ReactNode } from 'react';
import './CodeBlock.css';

export interface CodeBlockProps extends HTMLAttributes<HTMLPreElement> {
  /** Nagłówek bloku — nazwa pliku lub język. */
  label?: string;
  /** Kod jako tekst. Białe znaki są zachowywane dosłownie. */
  children: ReactNode;
}

/** Blok kodu — studnio w powierzchni inset z opcjonalnym nagłówkiem. */
export function CodeBlock({
  label,
  className,
  children,
  ...rest
}: CodeBlockProps) {
  const classes = ['creu-code-block'];
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')}>
      {label ? <div className="creu-code-block__label">{label}</div> : null}
      <pre className="creu-code-block__pre" {...rest}>
        <code>{children}</code>
      </pre>
    </div>
  );
}
