import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Backdrop } from './Backdrop';
import { usePrefersReducedMotion } from './motion';
import { useDelayedUnmount } from './overlay';
import './BrowserPreview.css';

/** Czas animacji powrotu okna — tyle, co trwa zanik tła (Backdrop), żeby wracać w kroku. */
const CLOSE_MS = 160;
/** Czas trzymania okna w DOM po zamknięciu — tyle, co Backdrop trzyma swoją warstwę. */
const UNMOUNT_MS = 180;
/** Czas animacji powiększenia. */
const OPEN_MS = 220;
/** Margines powiększonego okna od krawędzi widoku. */
const SCREEN_MARGIN = 16;

export interface BrowserPreviewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Adres w pasku — zwykle fikcyjny, bez akcji. */
  url?: string;
  /** Elementy po prawej stronie paska narzędzi, np. przycisk odświeżenia. */
  toolbar?: ReactNode;
  /** Wysokość okna treści — liczba px lub jednostka CSS. Domyślnie 320. W oknie powiększonym treść wypełnia okno. */
  height?: number | string;
  /** Szerokość powiększonego okna — liczba px lub jednostka CSS. Bez niej okno zajmuje prawie cały widok. */
  width?: number | string;
  /** Szerokość zwiniętego podglądu. Bez niej naturalna szerokość kontenera. */
  collapsedWidth?: number | string;
  /** Nazwa regionu przewijanego dla czytników ekranu. */
  label?: string;
  /** Treść w oknie przeglądarki. */
  children?: ReactNode;
}

/** Przekształcenie FLIP z prostokąta `to` do prostokąta `from` (transform-origin 0 0). */
const flipTransform = (from: DOMRect, to: DOMRect): string =>
  `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;

/**
 * Browser Preview — rama okna przeglądarki (pasek z sygnałami i adresem) wokół
 * dowolnej treści. Zielone światełko jest przyciskiem: powiększa okno do niemal
 * pełnego ekranu (albo do `width`) jako osobne okno nad rozmytą stroną; okno rośnie
 * ze swojego miejsca i wraca animacją. Ponowne kliknięcie, klik w tło i Escape
 * przywracają. Czerwone i żółte są dekoracyjne. Treść wyższa niż okno przewija się w środku.
 */
export const BrowserPreview = forwardRef<HTMLDivElement, BrowserPreviewProps>(function BrowserPreview(
  { url, toolbar, height = 320, width, collapsedWidth, label, className, style, onKeyDown, children, ...rest },
  ref,
) {
  const [expanded, setExpanded] = useState(false);
  // Powiększone okno zostaje w DOM jeszcze UNMOUNT_MS po zamknięciu (animacja powrotu).
  // `mounted` z useDelayedUnmount zmienia się dopiero w efekcie, więc przy otwarciu
  // steruje nim `expanded` — inaczej animacja startowałaby, zanim okno ma pozycję fixed.
  const mounted = useDelayedUnmount(expanded, UNMOUNT_MS);
  const shown = expanded || mounted;
  const closing = mounted && !expanded;
  const reducedMotion = usePrefersReducedMotion();
  const lightRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  // Prostokąt zwiniętego podglądu zapamiętany przy powiększeniu — cel animacji powrotu
  // (strona nie scrolluje pod tłem, więc pozycja się nie zmienia).
  const originRef = useRef<DOMRect | null>(null);
  // Animacja powrotu trzyma stan końcowy (forwards) do końca czasu CLOSE_MS — po powrocie
  // do przepływu trzeba ją anulować, inaczej jej transform skalowałby już zwykły element.
  const closingAnimationRef = useRef<Animation | null>(null);

  // Escape działa także wtedy, gdy fokus jest poza oknem.
  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [expanded]);

  // Fokus zostaje na światełku (Tab prowadzi do paska i okna treści); po zamknięciu,
  // jeśli fokus był wewnątrz okna (treść zostaje w DOM, tylko zmienia położenie), wraca na światełko.
  useEffect(() => {
    if (!expanded && shown === false && rootRef.current?.contains(document.activeElement)) {
      lightRef.current?.focus({ preventScroll: true });
    }
  }, [expanded, shown]);

  // Powiększenie: okno „wyrasta" ze swojego miejsca w stronie (FLIP). Mierzymy raz, po
  // layoutcie, gdy okno ma już pozycję fixed — kluczem jest `shown`, nie `expanded`
  // (przy expanded okno jest jeszcze w przepływie i transform wyszedłby tożsamosciowy).
  // Animujemy wyłącznie transform i krycie; przy reduced motion okno pojawia się od razu.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!expanded || closing || !el || reducedMotion || !originRef.current) return;
    const from = flipTransform(originRef.current, el.getBoundingClientRect());
    el.animate(
      [{ transform: from, opacity: 0.6 }, { transform: 'none', opacity: 1 }],
      { duration: OPEN_MS, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  }, [expanded, closing, reducedMotion]);

  // Powrót: okno zostaje fixed i zmniejsza się do zapamiętanego miejsca w rytm zaniku tła
  // (CLOSE_MS = czas zaniku Backdrop); dopiero potem wraca do przepływu — bez skoku.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!closing || !el || reducedMotion || !originRef.current) return undefined;
    const to = flipTransform(originRef.current, el.getBoundingClientRect());
    closingAnimationRef.current = el.animate(
      // Bez rampy krycia: okno kończyłoby w 60% i wskakiwało na 100% przy powrocie do przepływu.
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

  // Zwinięty: własna szerokość (albo kontenera). Powiększony: osobne okno nad rozmytą stroną —
  // szerokość `width` (wyśrodkowane) albo prawie cały widok; bez limitu max-width kontenera.
  // Okno jest nad swoim tłem (200), a pod oknami dialogowymi (210).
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
