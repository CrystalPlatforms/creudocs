// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useState } from 'react';
import type { HTMLAttributes } from 'react';
import { IconChevronLeft, IconChevronRight, IconDots } from './icons';
import './Pagination.css';

/** Page numbers to display: pages, with "…" between the edges and the middle.
    Every layout has exactly fullLength slots — the bar keeps a constant width,
    so the prev/next arrows never change position. */
const buildPageList = (total: number, page: number, siblings: number): (number | 'dots')[] => {
  // Pages around the current one + first + last + 2x "…" — the full bar's width.
  const fullLength = siblings * 2 + 5;
  if (total <= fullLength) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, total);
  const showLeftDots = left > 3;
  const showRightDots = right < total - 2;
  // Near the start: [1, …, 2..(2s+3), total]
  if (!showLeftDots && showRightDots) {
    const range = Array.from({ length: siblings * 2 + 2 }, (_, index) => index + 2);
    return [1, 'dots' as const, ...range, total];
  }
  // Near the end: [1, (total-2s-2)..(total-1), …, total]
  if (showLeftDots && !showRightDots) {
    const range = Array.from({ length: siblings * 2 + 2 }, (_, index) => total - siblings * 2 - 2 + index);
    return [1, ...range, 'dots' as const, total];
  }
  const range = Array.from({ length: right - left + 1 }, (_, index) => left + index);
  return [1, 'dots' as const, ...range, 'dots' as const, total];
};

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Total number of pages. */
  total: number;
  /** Current page — controlled mode. */
  page?: number;
  /** Initial current page — uncontrolled mode. Defaults to 1. */
  defaultPage?: number;
  /** Called after the page changes. */
  onChange?: (page: number) => void;
  /** Number of neighbors shown on each side of the current page. Defaults to 1. */
  siblingCount?: number;
  /** Disables the whole pagination. */
  disabled?: boolean;
  /** Navigation label for screen readers. Defaults to "Pagination". */
  'aria-label'?: string;
  className?: string;
}

export const Pagination = function Pagination({
  total,
  page,
  defaultPage,
  onChange,
  siblingCount = 1,
  disabled,
  'aria-label': ariaLabel = 'Pagination',
  className,
  ...rest
}: PaginationProps) {
  const [internalPage, setInternalPage] = useState(() => defaultPage ?? 1);
  const current = Math.min(Math.max(page ?? internalPage, 1), Math.max(total, 1));

  const goTo = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), Math.max(total, 1));
    if (clamped === current) return;
    if (page === undefined) setInternalPage(clamped);
    onChange?.(clamped);
  };

  const pageList = buildPageList(Math.max(total, 1), current, siblingCount);

  const navButtonClass = [
    'creu-pagination__nav',
    disabled ? 'creu-pagination__nav--disabled' : '',
  ].filter(Boolean).join(' ');

  return (
    <nav
      aria-label={ariaLabel}
      className={['creu-pagination', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <button
        type="button"
        className={navButtonClass}
        aria-label="Previous page"
        disabled={disabled || current <= 1}
        onClick={() => goTo(current - 1)}
      >
        <IconChevronLeft size={16} />
      </button>
      {pageList.map((entry, index) =>
        entry === 'dots' ? (
          <span key={`dots-${index}`} aria-hidden className="creu-pagination__dots">
            <IconDots size={14} />
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            aria-label={`Page ${entry}`}
            aria-current={entry === current ? 'page' : undefined}
            disabled={disabled}
            className={[
              'creu-pagination__page',
              entry === current ? 'creu-pagination__page--current' : '',
            ].filter(Boolean).join(' ')}
            onClick={() => goTo(entry)}
          >
            {entry}
          </button>
        ),
      )}
      <button
        type="button"
        className={navButtonClass}
        aria-label="Next page"
        disabled={disabled || current >= total}
        onClick={() => goTo(current + 1)}
      >
        <IconChevronRight size={16} />
      </button>
    </nav>
  );
};
