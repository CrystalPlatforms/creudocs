// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Backdrop } from './Backdrop';
import { usePrefersReducedMotion } from './motion';
import { useDelayedUnmount } from './overlay';
import './BrowserPreview.css';

/** Window restore animation duration — matches the backdrop fade (Backdrop) so the return stays in step. */
const CLOSE_MS = 160;
/** How long the window stays in the DOM after closing — the same as Backdrop keeps its layer. */
const UNMOUNT_MS = 180;
/** Expand animation duration. */
const OPEN_MS = 220;
/** Margin of the expanded window from the viewport edges. */
const SCREEN_MARGIN = 16;

export interface BrowserPreviewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Address in the bar — usually a dummy, non-interactive. */
  url?: string;
  /** Elements on the right of the toolbar, e.g. a refresh button. */
  toolbar?: ReactNode;
  /** Content window height — a px number or CSS unit. Defaults to 320. In the expanded window the content fills the window. */
  height?: number | string;
  /** Expanded window width — a px number or CSS unit. Without it the window takes up almost the whole viewport. */
  width?: number | string;
  /** Collapsed preview width. Without it the container's natural width. */
  collapsedWidth?: number | string;
  /** Scrollable region name for screen readers. */
  label?: string;
  /** Content inside the browser window. */
  children?: ReactNode;
}

/** FLIP transform from the `to` rect to the `from` rect (transform-origin 0 0). */
const flipTransform = (from: DOMRect, to: DOMRect): string =>
  `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;

/**
 * Browser Preview — a browser window chrome (bar with traffic lights and address) around
 * any content. The green light is a button: it expands the window to nearly
 * fullscreen (or to `width`) as a separate window over the blurred page; the window grows
 * out of its place and returns with an animation. Clicking again, clicking the backdrop, and Escape
 * all restore it. The red and yellow lights are decorative. Content taller than the window scrolls inside.
 */
export const BrowserPreview = forwardRef<HTMLDivElement, BrowserPreviewProps>(function BrowserPreview(
  { url, toolbar, height = 320, width, collapsedWidth, label, className, style, onKeyDown, children, ...rest },
  ref,
) {
  const [expanded, setExpanded] = useState(false);
  // The expanded window stays in the DOM for another UNMOUNT_MS after closing (restore animation).
  // `mounted` from useDelayedUnmount only flips in an effect, so on open
  // `expanded` drives it — otherwise the animation would start before the window is position: fixed.
  const mounted = useDelayedUnmount(expanded, UNMOUNT_MS);
  const shown = expanded || mounted;
  const closing = mounted && !expanded;
  const reducedMotion = usePrefersReducedMotion();
  const lightRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  // Collapsed preview rect captured at expand time — target of the restore animation
  // (the page doesn't scroll behind the backdrop, so the position stays the same).
  const originRef = useRef<DOMRect | null>(null);
  // The restore animation holds its final state (forwards) for the full CLOSE_MS — once the window
  // is back in flow it must be cancelled, or its transform would scale the now-ordinary element.
  const closingAnimationRef = useRef<Animation | null>(null);

  // Escape also works when focus is outside the window.
  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [expanded]);

  // Focus stays on the light (Tab leads to the bar and the content window); after closing,
  // if focus was inside the window (the content stays in the DOM, only its position changes), it returns to the light.
  useEffect(() => {
    if (!expanded && shown === false && rootRef.current?.contains(document.activeElement)) {
      lightRef.current?.focus({ preventScroll: true });
    }
  }, [expanded, shown]);

  // Expansion: the window "grows" out of its place in the page (FLIP). We measure once, after
  // layout, once the window is position: fixed — the key is `shown`, not `expanded`
  // (with expanded the window is still in flow and the transform would come out identity).
  // Only transform and opacity animate; under reduced motion the window appears immediately.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!expanded || closing || !el || reducedMotion || !originRef.current) return;
    const from = flipTransform(originRef.current, el.getBoundingClientRect());
    el.animate(
      [{ transform: from, opacity: 0.6 }, { transform: 'none', opacity: 1 }],
      { duration: OPEN_MS, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  }, [expanded, closing, reducedMotion]);

  // Restore: the window stays fixed and shrinks to the remembered spot in step with the backdrop fade
  // (CLOSE_MS = the Backdrop fade time); only then does it return to flow — without a jump.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!closing || !el || reducedMotion || !originRef.current) return undefined;
    const to = flipTransform(originRef.current, el.getBoundingClientRect());
    closingAnimationRef.current = el.animate(
      // No opacity ramp: the window would end at 60% and jump to 100% when returning to flow.
      [{ transform: 'none' }, { transform: to }],
      { duration: CLOSE_MS, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' },
    );
    return () => {
      closingAnimationRef.current?.cancel();
      closingAnimationRef.current = null;
    };
  }, [closing, reducedMotion]);

  const toggle = () => {
    if (expanded) {
      setExpanded(false);
      return;
    }
    originRef.current = rootRef.current?.getBoundingClientRect() ?? null;
    setExpanded(true);
  };

  const classes = ['creu-browser-preview'];
  if (shown) classes.push('creu-browser-preview--expanded');
  if (className) classes.push(className);

  // Collapsed: its own width (or the container's). Expanded: a separate window over the blurred page —
  // `width` (centered) or almost the whole viewport; no container max-width cap.
  // The window sits above its backdrop (200) and below dialogs (210).
  const sizing: CSSProperties = shown
    ? {
        position: 'fixed',
        top: SCREEN_MARGIN,
        right: width != null ? 'auto' : SCREEN_MARGIN,
        bottom: SCREEN_MARGIN,
        left: width != null ? `calc((100vw - ${typeof width === 'number' ? `${width}px` : width}) / 2)` : SCREEN_MARGIN,
        width: width != null ? width : `calc(100vw - ${SCREEN_MARGIN * 2}px)`,
        maxWidth: 'none',
        zIndex: 205,
        transformOrigin: '0 0',
      }
    : { width: collapsedWidth };

  return (
    <>
      <Backdrop open={expanded} blur onClose={() => setExpanded(false)} />
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        className={classes.join(' ')}
        style={{ ...sizing, ...style }}
        data-state={shown ? (closing ? 'closing' : 'expanded') : undefined}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.key === 'Escape' && shown) {
            event.preventDefault();
            setExpanded(false);
          }
        }}
        {...rest}
      >
        <div className="creu-browser-preview__bar">
          <span className="creu-browser-preview__lights">
            <i className="creu-browser-preview__light creu-browser-preview__light--close" aria-hidden="true" />
            <i className="creu-browser-preview__light creu-browser-preview__light--minimize" aria-hidden="true" />
            <button
              ref={lightRef}
              type="button"
              className="creu-browser-preview__light creu-browser-preview__light--expand"
              aria-label={shown ? 'Restore preview' : 'Expand preview'}
              aria-expanded={shown}
              onClick={toggle}
            />
          </span>
          <span className="creu-browser-preview__address">{url}</span>
          {toolbar != null ? <div className="creu-browser-preview__toolbar">{toolbar}</div> : null}
        </div>
        <div
          className="creu-browser-preview__viewport"
          style={shown ? undefined : { height }}
          role={label ? 'region' : undefined}
          aria-label={label}
          tabIndex={0}
        >
          {children}
        </div>
      </div>
    </>
  );
});
