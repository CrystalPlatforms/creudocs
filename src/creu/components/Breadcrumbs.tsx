// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Fragment, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { IconChevronRight, IconDots } from './icons';
import './Breadcrumbs.css';

/** A single breadcrumb. */
export interface BreadcrumbItem {
  /** Breadcrumb text. */
  label: string;
  /** URL — the breadcrumb then renders as a link. */
  href?: string;
  /** Called on click (the breadcrumb then acts as a button). */
  onSelect?: () => void;
  /** Element before the text, e.g. an icon. */
  icon?: ReactNode;
}

export interface BreadcrumbsProps {
  /** Breadcrumbs in order from the root to the current page. */
  items: BreadcrumbItem[];
  /** Custom separator between breadcrumbs. Defaults to a chevron. */
  separator?: ReactNode;
  /** Number of visible breadcrumbs; the middle collapses under "…" and a click expands it. */
  maxItems?: number;
  /** Navigation label for screen readers. Defaults to "Breadcrumbs". */
  'aria-label'?: string;
  className?: string;
}

export const Breadcrumbs = function Breadcrumbs({
  items,
  separator,
  maxItems,
  'aria-label': ariaLabel = 'Breadcrumbs',
  className,
}: BreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);

  const collapsible = maxItems != null && maxItems >= 2 && items.length > maxItems && !expanded;
  const firstCount = collapsible ? Math.ceil((maxItems - 1) / 2) : 0;
  const collapsedSlice = collapsible ? items.slice(firstCount, items.length - (maxItems - firstCount)) : [];

  const visible = collapsible
    ? [...items.slice(0, firstCount), ...items.slice(items.length - (maxItems - firstCount))]
    : items;
  const collapsedStartIndex = collapsible ? firstCount : -1;

  const onItemClick = (event: MouseEvent<HTMLAnchorElement>, item: BreadcrumbItem) => {
    if (item.href) return;
    event.preventDefault();
    item.onSelect?.();
  };

  return (
    <nav aria-label={ariaLabel} className={['creu-breadcrumbs', className].filter(Boolean).join(' ')}>
      <ol className="creu-breadcrumbs__list">
        {visible.map((item, index) => {
          const isLast = index === visible.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && (
                <li aria-hidden className="creu-breadcrumbs__separator">
                  {separator ?? <IconChevronRight size={14} />}
                </li>
              )}
              {index === collapsedStartIndex && (
                <li className="creu-breadcrumbs__item">
                  <button
                    type="button"
                    className="creu-breadcrumbs__ellipsis"
                    aria-label={`Show ${collapsedSlice.length} more`}
                    title={`Show ${collapsedSlice.length} more`}
                    onClick={() => setExpanded(true)}
                  >
                    <IconDots size={14} />
                  </button>
                </li>
              )}
              <li className="creu-breadcrumbs__item">
                {isLast ? (
                  <span className="creu-breadcrumbs__link" aria-current="page">
                    {item.icon ? <span className="creu-breadcrumbs__icon">{item.icon}</span> : null}
                    {item.label}
                  </span>
                ) : (
                  <a
                    className="creu-breadcrumbs__link"
                    href={item.href ?? '#'}
                    onClick={(event) => onItemClick(event, item)}
                  >
                    {item.icon ? <span className="creu-breadcrumbs__icon">{item.icon}</span> : null}
                    {item.label}
                  </a>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
