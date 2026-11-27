import { Fragment, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import './ContextCard.css';

/** Położenie karty względem wyzwalacza. */
export type ContextCardPlacement =
  | 'bottom-start'
  | 'bottom-end'
  | 'top-start'
  | 'top-end';

export interface ContextCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick' | 'onOpenChange' | 'title'> {
  /** Ikona lub avatar na górze karty. */
  icon?: ReactNode;
  /** Tytuł encji. */
  title: ReactNode;
  /** Krótki opis pod tytułem. */
  description?: ReactNode;
  /** Dodatkowy wiersz metadanych pod opisem. */
  meta?: ReactNode;
  /** Stopka z akcjami, zwykle przyciski. */
  footer?: ReactNode;
  /** Tekst wyzwalacza. */
  children?: ReactNode;
  /** Położenie karty. Domyślnie "bottom-start". */
  placement?: ContextCardPlacement;
  /** Szerokość karty w px. Domyślnie 320. */
  width?: number;
  /** Styl wyzwalacza — jak w Button. Domyślnie "bordered". */
  variant?: ButtonVariant;
  /** Rozmiar wyzwalacza. Domyślnie "md"; nadpisywany przez ButtonGroup. */
  size?: ButtonSize;
  /** Wywoływane przy każdej zmianie stanu otwarcia. */
  onOpenChange?: (open: boolean) => void;
  /** Wyłącza wyzwalacz. */
  disabled?: boolean;
}

/** Context Card — strukturyzowana karta podglądu encji otwierana klikiem. */
export const ContextCard = function ContextCard({
  icon,
  title,
  description,
  meta,
  footer,
  children,
  placement = 'bottom-start',
  width = 320,
  variant = 'bordered',
  size,
  onOpenChange,
  disabled,
  className,
  ...rest
}: ContextCardProps) {
  const group = useContext(ButtonGroupContext);
  const resolvedSize = size ?? group.size ?? 'md';

  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const panelId = useId();

  const setOpenState = useCallback((next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  }, [onOpenChange]);

  // Klik poza komponentem zamyka kartę.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenState(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, setOpenState]);

  // Karta otwiera się w dole; gdy brakuje miejsca, a jest nad — w górę.
  useLayoutEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    if (!root) return;
    const panel = root.querySelector<HTMLElement>('.creu-contextcard__panel');
    if (!panel) return;
    const rootRect = root.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rootRect.bottom;
    const spaceAbove = rootRect.top;
    setFlipUp(spaceBelow < panel.offsetHeight + 8 && spaceAbove > spaceBelow);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpenState(false);
    }
  };

  const classes = ['creu-contextcard', `creu-contextcard--${variant}`, `creu-contextcard--${resolvedSize}`];
  if (open) classes.push('creu-contextcard--open');
  if (className) classes.push(className);

  const vertical = flipUp ? 'top' : 'bottom';
  const horizontal = placement.endsWith('end') ? 'end' : 'start';

  // Etykieta tylko z tytułu tekstowego — z elementu React nie da się jej bezpiecznie wyciągnąć.
  const titleText = typeof title === 'string' ? title : undefined;

  return (
    <div ref={rootRef} className={classes.join(' ')} onKeyDown={onKeyDown} {...rest}>
      <button
        type="button"
        className="creu-contextcard__trigger"
        onClick={() => setOpenState(!open)}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={children == null || children === false ? titleText : undefined}
      >
        <span className="creu-contextcard__label">{children}</span>
      </button>
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label={titleText}
          className={`creu-contextcard__panel creu-contextcard__panel--${vertical}-${horizontal}`}
          style={{ width }}
        >
          <div className="creu-contextcard__header">
            {icon != null ? <span className="creu-contextcard__icon">{icon}</span> : null}
            <div className="creu-contextcard__heading">
              <span className="creu-contextcard__title">{title}</span>
              {description != null ? (
                <span className="creu-contextcard__description">{description}</span>
              ) : null}
            </div>
          </div>
          {meta != null ? <div className="creu-contextcard__meta">{meta}</div> : null}
          {footer != null ? (
            <Fragment>
              <div className="creu-contextcard__separator" role="separator" />
              <div className="creu-contextcard__footer">{footer}</div>
            </Fragment>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};
