import { useEffect, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './ShowMore.css';

export interface ShowMoreProps extends HTMLAttributes<HTMLDivElement> {
  /** Wysokość zwiniętej treści w px. Domyślnie 80. */
  collapsedHeight?: number;
  /** Etykieta rozwinięcia. Domyślnie "Show more". */
  moreLabel?: string;
  /** Etykieta zwinięcia. Domyślnie "Show less". */
  lessLabel?: string;
  /** Zwijana treść. */
  children: ReactNode;
}

/** Show more — zwija długą treść i odsłania ją przyciskiem.
    Gdy treść mieści się w limicie, przycisk w ogóle nie występuje. */
export function ShowMore({
  collapsedHeight = 80,
  moreLabel = 'Show more',
  lessLabel = 'Show less',
  className,
  children,
  ...rest
}: ShowMoreProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [fullHeight, setFullHeight] = useState<number | null>(null);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return undefined;
    const check = () => {
      setFullHeight(el.scrollHeight);
      setOverflowing(el.scrollHeight > collapsedHeight);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [collapsedHeight]);

  const classes = ['creu-show-more'];
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')} {...rest}>
      <div
        ref={contentRef}
        className="creu-show-more__content"
        data-expanded={expanded || undefined}
        data-clipped={!expanded && overflowing ? '' : undefined}
        style={{ maxHeight: expanded ? fullHeight ?? 'none' : collapsedHeight }}
      >
        {children}
      </div>
      {overflowing ? (
        <button
          type="button"
          className="creu-show-more__toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? lessLabel : moreLabel}
        </button>
      ) : null}
    </div>
  );
}
