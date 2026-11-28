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
  /** Aktywny slajd — tryb kontrolowany. */
  index?: number;
  /** Aktywny slajd na start. Domyślnie 0. */
  defaultIndex?: number;
  /** Wywoływane po zmianie slajdu. */
  onIndexChange?: (index: number) => void;
  /** Zawijanie po ostatnim slajdzie. Domyślnie false. */
  loop?: boolean;
  /** Automatyczne przełączanie. Wyłączone przy prefers-reduced-motion; pauzuje po najechaniu,
   *  focusie i w trakcie przeciągania. Domyślnie false. */
  autoplay?: boolean;
  /** Odstęp między slajdami przy autoplay, w ms. Domyślnie 4000. */
  autoplayInterval?: number;
  /** Nazwa regionu dla czytników ekranu. Domyślnie "Carousel". */
  label?: string;
  /** Pokazuje przyciski poprzedni / następny. Domyślnie true. */
  showControls?: boolean;
  /** Pokazuje wskaźniki slajdów. Domyślnie true. */
  showIndicators?: boolean;
  /** Slajdy — każdy bezpośredni potomek to jeden slajd. */
  children?: ReactNode;
}

/** Minimalny ruch, który uznajemy za przeciąganie, a nie klik. */
const DRAG_THRESHOLD_PX = 8;
/** Przesunięcie mniejsze niż ta wartość (px) wraca na miejsce. */
const SWIPE_COMMIT_PX = 40;

/** setPointerCapture rzuca, gdy wskaźnik już nie jest aktywny — wtedy przeciąganie po prostu bez przechwycenia. */
const capturePointer = (element: HTMLElement, pointerId: number) => {
  try {
    element.setPointerCapture(pointerId);
  } catch {
    // Wskaźnik zniknął między zdarzeniami — nie jest to błąd stanu.
  }
};

/**
 * Carousel — slajdy przewijane transformem, przyciski i wskaźniki, klawisze strzałek,
 * przeciąganie przez pointer events. Nieaktywne slajdy są `inert` i aria-hidden,
 * więc nie trafiają pod Tab ani do czytników ekranu.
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
  // Przeciąganie kończy się klikiem na tym, co jest pod palcem — ten klik trzeba połknąć.
  const suppressClickRef = useRef(false);

  // Jedny element: ref przekazany dalej i własny do zarządzania focusem.
  const setRootRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const goTo = (next: number) => {
    if (count === 0) return;
    if (!loop && (next < 0 || next >= count)) return;
    const target = ((next % count) + count) % count;
    // Fokus w slajdzie, który za chwilę stanie się inert, przenosimy na region karuzeli.
    const focusInTrack = trackRef.current?.contains(document.activeElement) ?? false;
    if (index === undefined) setInternalIndex(target);
    onIndexChange?.(target);
    if (focusInTrack) requestAnimationFrame(() => rootRef.current?.focus());
  };

  // Najnowsze callbacki dla interwału autoplay, żeby nie restartował timera przy każdym renderze.
  const latestRef = useRef({ active, goTo, onIndexChange, index });
  latestRef.current = { active, goTo, onIndexChange, index };

  // Pozycja toru ustawiana bezpośrednio na elemencie (bez stanu na klatkę),
  // po layoutcie, żeby nie było migotania między slajdami.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (track) track.style.transform = `translateX(${-active * 100}%)`;
  }, [active]);

  // Autoplay — nie przy reduced motion, po zatrzymaniu (hover, focus, przeciąganie)
  // ani po ostatnim slajdzie bez loop.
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

  // Klawiatura na regionie: strzałki zmieniają slajd, Home/End skaczą na końce.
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
    // Jedyny odczyt układu na gest — szerokość do przeliczenia pikseli na procenty.
    const width = viewportRef.current?.getBoundingClientRect().width ?? 0;
    dragRef.current = { startX: event.clientX, startY: event.clientY, width };
    // Gest, który się nie skończył klikiem (pointercancel), nie może połknąć następnego kliku.
    suppressClickRef.current = false;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || !viewportRef.current) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    // Kierunek ustalamy dopiero po przekroczeniu progu, żeby klik i pionowy scroll działały normalnie.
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
