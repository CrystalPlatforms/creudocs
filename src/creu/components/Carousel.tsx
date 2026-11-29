// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Children, forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { IconChevronLeft, IconChevronRight } from './icons';
import { inertRef } from './inert';
import { usePrefersReducedMotion } from './motion';
import './Carousel.css';

export interface CarouselProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    'onChange' | 'onKeyDown' | 'onPointerDown' | 'onPointerMove' | 'onPointerUp' | 'onPointerCancel'
  > {
  /** Active slide — controlled mode. */
  index?: number;
  /** Initial active slide. Defaults to 0. */
  defaultIndex?: number;
  /** Called after the slide changes. */
  onIndexChange?: (index: number) => void;
  /** Wraps around after the last slide. Defaults to false. */
  loop?: boolean;
  /** Automatic advancing. Disabled under prefers-reduced-motion; pauses on hover,
   *  focus and while dragging. Defaults to false. */
  autoplay?: boolean;
  /** Delay between slides during autoplay, in ms. Defaults to 4000. */
  autoplayInterval?: number;
  /** Region name for screen readers. Defaults to "Carousel". */
  label?: string;
  /** Shows the previous / next buttons. Defaults to true. */
  showControls?: boolean;
  /** Shows the slide indicators. Defaults to true. */
  showIndicators?: boolean;
  /** Slides — each direct child is one slide. */
  children?: ReactNode;
}

/** Minimum movement we treat as a drag rather than a click. */
const DRAG_THRESHOLD_PX = 8;
/** A shift smaller than this value (px) snaps back into place. */
const SWIPE_COMMIT_PX = 40;

/** setPointerCapture throws when the pointer is no longer active — dragging then simply proceeds without capture. */
const capturePointer = (element: HTMLElement, pointerId: number) => {
  try {
    element.setPointerCapture(pointerId);
  } catch {
    // The pointer vanished between events — not a state error.
  }
};

/**
 * Carousel — slides scrolled with a transform, buttons and indicators, arrow keys,
 * dragging via pointer events. Inactive slides are `inert` and aria-hidden,
 * so they never receive Tab focus or reach screen readers.
 */
export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(function Carousel(
  {
    index,
    defaultIndex = 0,
    onIndexChange,
    loop = false,
    autoplay = false,
    autoplayInterval = 4000,
    label = 'Carousel',
    showControls = true,
    showIndicators = true,
    className,
    children,
    ...rest
  },
  ref,
) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const clamp = (value: number) => Math.min(Math.max(value, 0), Math.max(0, count - 1));

  const [internalIndex, setInternalIndex] = useState(() => clamp(defaultIndex));
  const active = clamp(index ?? internalIndex);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const viewportId = useId();

  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; width: number } | null>(null);
  // A drag ends with a click on whatever is under the pointer — that click must be swallowed.
  const suppressClickRef = useRef(false);

  // One element: the forwarded ref plus our own for focus management.
  const setRootRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const goTo = (next: number) => {
    if (count === 0) return;
    if (!loop && (next < 0 || next >= count)) return;
    const target = ((next % count) + count) % count;
    // Focus inside a slide about to become inert moves to the carousel region.
    const focusInTrack = trackRef.current?.contains(document.activeElement) ?? false;
    if (index === undefined) setInternalIndex(target);
    onIndexChange?.(target);
    if (focusInTrack) requestAnimationFrame(() => rootRef.current?.focus());
  };

  // Latest callbacks for the autoplay interval, so it does not restart the timer on every render.
  const latestRef = useRef({ active, goTo, onIndexChange, index });
  latestRef.current = { active, goTo, onIndexChange, index };

  // Track position set directly on the element (no per-frame state),
  // after layout, so there is no flicker between slides.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (track) track.style.transform = `translateX(${-active * 100}%)`;
  }, [active]);

  // Autoplay — not under reduced motion, while paused (hover, focus, dragging),
  // or past the last slide without loop.
  const paused = hovered || focused || dragging;
  const canAutoplay = autoplay && !reducedMotion && !paused && (loop || active < count - 1);
  useEffect(() => {
    if (!canAutoplay) return undefined;
    const id = window.setInterval(() => {
      const { active: current, goTo: go } = latestRef.current;
      go(current + 1);
    }, autoplayInterval);
    return () => window.clearInterval(id);
  }, [canAutoplay, autoplayInterval]);

  // Keyboard on the region: arrows change slides, Home/End jump to the ends.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let target: number | null = null;
    if (event.key === 'ArrowRight') target = active + 1;
    else if (event.key === 'ArrowLeft') target = active - 1;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = count - 1;
    if (target == null) return;
    event.preventDefault();
    goTo(target);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    // The only layout read per gesture — width to convert pixels into percentages.
    const width = viewportRef.current?.getBoundingClientRect().width ?? 0;
    dragRef.current = { startX: event.clientX, startY: event.clientY, width };
    // A gesture that ended without a click (pointercancel) must not swallow the next click.
    suppressClickRef.current = false;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || !viewportRef.current) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    // Direction is decided only after the threshold is crossed, so clicks and vertical scrolling work normally.
    if (!dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX && Math.abs(dy) < DRAG_THRESHOLD_PX) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        dragRef.current = null;
        return;
      }
      capturePointer(viewportRef.current, event.pointerId);
      suppressClickRef.current = true;
      setDragging(true);
    }
    const percent = drag.width > 0 ? (dx / drag.width) * 100 : 0;
    track.style.transform = `translateX(calc(${-active * 100}% + ${percent}%))`;
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track) return;
    dragRef.current = null;
    if (viewportRef.current?.hasPointerCapture(event.pointerId)) {
      viewportRef.current.releasePointerCapture(event.pointerId);
    }
    const dx = event.clientX - drag.startX;
    setDragging(false);
    if (Math.abs(dx) > Math.max(SWIPE_COMMIT_PX, drag.width * 0.15)) {
      goTo(active + (dx < 0 ? 1 : -1));
    } else {
      track.style.transform = `translateX(${-active * 100}%)`;
    }
  };

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const classes = ['creu-carousel'];
  if (className) classes.push(className);

  return (
    <div
      ref={setRootRef}
      className={classes.join(' ')}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      {...rest}
    >
      <div
        ref={viewportRef}
        id={viewportId}
        className="creu-carousel__viewport"
        data-dragging={dragging || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div ref={trackRef} className="creu-carousel__track" data-dragging={dragging || undefined}>
          {slides.map((slide, slideIndex) => {
            const isActive = slideIndex === active;
            return (
              <div
                key={slideIndex}
                className="creu-carousel__slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${slideIndex + 1} of ${count}`}
                aria-hidden={!isActive}
                ref={inertRef(!isActive)}
              >
                {slide}
              </div>
            );
          })}
        </div>
        {showControls && count > 1 ? (
          <>
            <span className="creu-carousel__nav creu-carousel__nav--prev">
              <IconButton
                size="sm"
                shape="circle"
                label="Previous slide"
                aria-controls={viewportId}
                disabled={!loop && active === 0}
                onClick={() => goTo(active - 1)}
              >
                <IconChevronLeft size={16} />
              </IconButton>
            </span>
            <span className="creu-carousel__nav creu-carousel__nav--next">
              <IconButton
                size="sm"
                shape="circle"
                label="Next slide"
                aria-controls={viewportId}
                disabled={!loop && active === count - 1}
                onClick={() => goTo(active + 1)}
              >
                <IconChevronRight size={16} />
              </IconButton>
            </span>
          </>
        ) : null}
      </div>
      <div className="creu-carousel__live" aria-live={autoplay ? 'off' : 'polite'}>
        {count > 0 ? `Slide ${active + 1} of ${count}` : ''}
      </div>
      {showIndicators && count > 1 ? (
        <div className="creu-carousel__indicators">
          {slides.map((_, slideIndex) => (
            <button
              key={slideIndex}
              type="button"
              className="creu-carousel__indicator"
              aria-label={`Go to slide ${slideIndex + 1}`}
              aria-current={slideIndex === active ? 'true' : undefined}
              onClick={() => goTo(slideIndex)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
});
