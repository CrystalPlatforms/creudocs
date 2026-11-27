import { useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import './Popover.css';

/** Położenie panelu względem wyzwalacza. */
export type PopoverPlacement =
  | 'bottom-start'
  | 'bottom-end'
  | 'top-start'
  | 'top-end';

export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick' | 'onOpenChange' | 'content'> {
  /** Styl wyzwalacza — jak w Button. Domyślnie "bordered". */
  variant?: ButtonVariant;
  /** Rozmiar wyzwalacza. Domyślnie "md"; nadpisywany przez ButtonGroup. */
  size?: ButtonSize;
  /** Tekst wyzwalacza. */
  children?: ReactNode;
  /** Treść panelu. */
  content: ReactNode;
  /** Położenie panelu. Domyślnie "bottom-start". */
  placement?: PopoverPlacement;
  /** Szerokość panelu w px; domyślnie dopasowuje się do treści. */
  width?: number;
  /** Etykieta panelu i ikonowego wyzwalacza dla czytników ekranu. Domyślnie "Popover". */
  'aria-label'?: string;
  /** Wywoływane przy każdej zmianie stanu otwarcia. */
  onOpenChange?: (open: boolean) => void;
  /** Wyłącza wyzwalacz. */
  disabled?: boolean;
}

/** Popover — pływający panel z dowolną treścią, przypięty do wyzwalacza. */
export const Popover = function Popover({
  variant = 'bordered',
  size,
  children,
  content,
  placement = 'bottom-start',
  width,
  'aria-label': ariaLabel,
  onOpenChange,
  disabled,
  className,
  ...rest
}: PopoverProps) {
  const group = useContext(ButtonGroupContext);
  const resolvedSize = size ?? group.size ?? 'md';

  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const panelId = useId();

  const setOpenState = useCallback((next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  }, [onOpenChange]);

  // Klik poza komponentem zamyka panel.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenState(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, setOpenState]);

  // Panel otwiera się w dole; gdy brakuje miejsca, a jest nad — w górę.
  useLayoutEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const root = rootRef.current;
    if (!panel || !root) return;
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

  const classes = ['creu-popover', `creu-popover--${variant}`, `creu-popover--${resolvedSize}`];
  if (open) classes.push('creu-popover--open');
  if (className) classes.push(className);

  const vertical = flipUp ? 'top' : 'bottom';
  const horizontal = placement.endsWith('end') ? 'end' : 'start';

  const panelLabel = ariaLabel ?? 'Popover';
  const triggerLabel = ariaLabel ?? (children == null || children === false ? 'Popover' : undefined);

  return (
    <div ref={rootRef} className={classes.join(' ')} onKeyDown={onKeyDown} {...rest}>
      <button
        type="button"
        className="creu-popover__trigger"
        onClick={() => setOpenState(!open)}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={triggerLabel}
      >
        <span className="creu-popover__label">{children}</span>
      </button>
      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={panelLabel}
          className={[
            'creu-popover__panel',
            `creu-popover__panel--${vertical}-${horizontal}`,
          ].join(' ')}
          style={width != null ? { width } : undefined}
        >
          {content}
        </div>
      ) : null}
    </div>
  );
};
