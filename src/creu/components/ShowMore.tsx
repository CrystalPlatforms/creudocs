// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './ShowMore.css';

export interface ShowMoreProps extends HTMLAttributes<HTMLDivElement> {
  /** Collapsed content height in px. Defaults to 80. */
  collapsedHeight?: number;
  /** Expand label. Defaults to "Show more". */
  moreLabel?: string;
  /** Collapse label. Defaults to "Show less". */
  lessLabel?: string;
  /** Collapsible content. */
  children: ReactNode;
}

/** Show more — collapses long content and reveals it again with a button.
    When the content fits within the limit, the button is not rendered at all. */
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
