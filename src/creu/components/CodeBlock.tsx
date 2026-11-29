import type { HTMLAttributes, ReactNode } from 'react';
import './CodeBlock.css';

export interface CodeBlockProps extends HTMLAttributes<HTMLPreElement> {
  /** Block header — file name or language. */
  label?: string;
  /** Code as text. Whitespace is preserved literally. */
  children: ReactNode;
}

/** Code block — a well in an inset surface, with an optional header. */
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
