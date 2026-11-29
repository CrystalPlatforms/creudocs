// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { IconPlus, IconX } from './icons';
import { FloatingActionButton } from './FloatingActionButton';
import './SpeedDial.css';

/** A single Speed Dial action. */
export interface SpeedDialAction {
  /** Unique value passed to onSelect. */
  value: string;
  /** Label shown next to the action icon. */
  label: string;
  /** Action icon. */
  icon?: ReactNode;
  /** Disables the action. */
  disabled?: boolean;
}

export interface SpeedDialProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Actions expanded next to the main button. */
  actions: SpeedDialAction[];
  /** Called when an action is selected. */
  onSelect?: (action: SpeedDialAction) => void;
  /** Main button icon. Defaults to a plus, which swaps to a cross when open. */
  triggerIcon?: ReactNode;
  /** Direction the action column expands in. Defaults to "up". */
  direction?: 'up' | 'down';
  /** Side of the action labels relative to their icons. Defaults to "right". */
  labelSide?: 'left' | 'right';
  /** Whether the dial is open — controlled mode. */
  open?: boolean;
  /** Called after opening/closing (controlled mode). */
  onOpenChange?: (open: boolean) => void;
  /** Button label for screen readers. Defaults to "Open actions". */
  'aria-label'?: string;
  className?: string;
}

/** Speed Dial — a Floating Action Button that expands a vertical column of labeled actions. */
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

  // A click outside the component closes the dial.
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
