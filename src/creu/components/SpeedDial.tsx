import { useEffect, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { IconPlus, IconX } from './icons';
import { FloatingActionButton } from './FloatingActionButton';
import './SpeedDial.css';

/** Jedna akcja Speed Diala. */
export interface SpeedDialAction {
  /** Unikalna wartość przekazywana do onSelect. */
  value: string;
  /** Etykieta obok ikony akcji. */
  label: string;
  /** Ikona akcji. */
  icon?: ReactNode;
  /** Wyłączona akcja. */
  disabled?: boolean;
}

export interface SpeedDialProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Akcje rozwijane obok przycisku głównego. */
  actions: SpeedDialAction[];
  /** Wywoływane po wybraniu akcji. */
  onSelect?: (action: SpeedDialAction) => void;
  /** Ikona przycisku głównego. Domyślnie plus, po otwarciu zamienia się w krzyżyk. */
  triggerIcon?: ReactNode;
  /** Kierunek rozwijania kolumny akcji. Domyślnie "up". */
  direction?: 'up' | 'down';
  /** Strona etykiet akcji względem ich ikon. Domyślnie "right". */
  labelSide?: 'left' | 'right';
  /** Czy dial jest otwarty — tryb kontrolowany. */
  open?: boolean;
  /** Wywoływane po otwarciu/zamknięciu (tryb kontrolowany). */
  onOpenChange?: (open: boolean) => void;
  /** Etykieta przycisku dla czytników ekranu. Domyślnie "Open actions". */
  'aria-label'?: string;
  className?: string;
}

/** Speed Dial — Floating Action Button rozwijający pionową kolumnę akcji z etykietami. */
export const SpeedDial = function SpeedDial({
  actions,
  onSelect,
  triggerIcon,
  direction = 'up',
  labelSide = 'right',
  open,
  onOpenChange,
  'aria-label': ariaLabel = 'Open actions',
  className,
  ...rest
}: SpeedDialProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  // Klik poza komponentem zamyka diala.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest?.('.creu-speed-dial')) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen, setOpen]);

  const pick = (action: SpeedDialAction) => {
    if (action.disabled) return;
    onSelect?.(action);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      setOpen(false);
    }
  };

  const actionButton = (action: SpeedDialAction) => (
    <button
      type="button"
      aria-label={action.label}
      disabled={action.disabled}
      className="creu-speed-dial__action"
      tabIndex={isOpen ? 0 : -1}
      onClick={() => pick(action)}
    >
      {action.icon}
    </button>
  );

  return (
    <div
      className={[
        'creu-speed-dial',
        `creu-speed-dial--${direction}`,
        isOpen ? 'creu-speed-dial--open' : '',
        className,
      ].filter(Boolean).join(' ')}
      onKeyDown={onKeyDown}
      {...rest}
    >
      <ul
        aria-hidden={!isOpen}
        className={['creu-speed-dial__actions', isOpen ? 'creu-speed-dial__actions--open' : ''].filter(Boolean).join(' ')}
      >
        {actions.map((action) => (
          <li
            key={action.value}
            className={[
              'creu-speed-dial__slot',
              `creu-speed-dial__slot--${labelSide}`,
            ].filter(Boolean).join(' ')}
          >
            {actionButton(action)}
            <span className="creu-speed-dial__tag">{action.label}</span>
          </li>
        ))}
      </ul>
      <FloatingActionButton
        label={ariaLabel}
        aria-expanded={isOpen}
        className="creu-speed-dial__trigger"
        onClick={() => setOpen(!isOpen)}
      >
        {triggerIcon
          ? triggerIcon
          : isOpen
            ? <IconX size={20} key="close" />
            : <IconPlus size={20} key="open" />}
      </FloatingActionButton>
    </div>
  );
};
