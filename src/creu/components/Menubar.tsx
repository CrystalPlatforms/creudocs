import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { Menu } from './Menu';
import type { MenuOption } from './Menu';
import './Menubar.css';

/** Jedno menu paska — etykieta i jej pozycje. */
export interface MenubarMenu {
  /** Tekst etykiety w pasku, np. "File". */
  label: string;
  /** Pozycje rozwijanego menu. */
  options: MenuOption[];
  /** Wyłączone menu. */
  disabled?: boolean;
}

export interface MenubarProps {
  /** Menu paska, w kolejności od lewej. */
  menus: MenubarMenu[];
  /** Wywoływane po wybraniu pozycji. */
  onSelect?: (option: MenuOption) => void;
  'aria-label'?: string;
  className?: string;
}

export const Menubar = function Menubar({
  menus,
  onSelect,
  'aria-label': ariaLabel,
  className,
}: MenubarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [dropUp, setDropUp] = useState(false);

  const close = (refocus = true) => {
    setOpenIndex(null);
    if (refocus) {
      rootRef.current
        ?.querySelector<HTMLButtonElement>('[data-menubar-label][aria-expanded="true"]')
        ?.focus();
    }
  };

  // Klik poza paskiem zamyka otwarte menu.
  useEffect(() => {
    if (openIndex == null) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenIndex(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [openIndex]);

  // Dropdown otwiera się w dół; gdy brakuje miejsca, a jest nad — w górę.
  useLayoutEffect(() => {
    if (openIndex == null) return;
    const root = rootRef.current;
    if (!root) return;
    const rootRect = root.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rootRect.bottom;
    const spaceAbove = rootRect.top;
    setDropUp(spaceBelow < 260 && spaceAbove > spaceBelow);
  }, [openIndex]);

  // Focus pierwszej pozycji przy otwieraniu klawiaturą załatwia autoFocus w Menu.
  const open = (index: number) => setOpenIndex(index);

  const toggle = (index: number) => (openIndex === index ? close(false) : open(index));

  const onLabelKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const labels = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-menubar-label]:not(:disabled)') ?? [],
    );
    const currentIndex = labels.indexOf(event.currentTarget);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      open(index);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = (currentIndex + 1) % labels.length;
      if (openIndex != null) open(next);
      else labels[next]?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = (currentIndex - 1 + labels.length) % labels.length;
      if (openIndex != null) open(prev);
      else labels[prev]?.focus();
    }
  };

  const onLabelEnter = (index: number) => {
    // Gdy jedno menu jest otwarte, najechanie na inną etykietę je przełącza.
    if (openIndex != null && openIndex !== index) open(index);
  };

  const onLabelMouseDown = (event: MouseEvent<HTMLButtonElement>) => event.preventDefault();

  return (
    <div
      ref={rootRef}
      role="menubar"
      aria-label={ariaLabel}
      className={['creu-menubar', className].filter(Boolean).join(' ')}
    >
      {menus.map((menu, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={menu.label} className="creu-menubar__slot">
            <button
              type="button"
              role="menuitem"
              data-menubar-label
              aria-haspopup="menu"
              aria-expanded={isOpen}
              disabled={menu.disabled}
              className={[
                'creu-menubar__label',
                isOpen ? 'creu-menubar__label--open' : '',
              ].filter(Boolean).join(' ')}
              onClick={() => toggle(index)}
              onKeyDown={(event) => onLabelKeyDown(event, index)}
              onMouseEnter={() => onLabelEnter(index)}
              onMouseDown={onLabelMouseDown}
            >
              {menu.label}
            </button>
            {isOpen ? (
              <div className={['creu-menubar__dropdown', dropUp ? 'creu-menubar__dropdown--top' : ''].filter(Boolean).join(' ')}>
                <Menu
                  options={menu.options}
                  autoFocus
                  aria-label={menu.label}
                  onRequestClose={() => close()}
                  onSelect={(option) => {
                    onSelect?.(option);
                    close(false);
                  }}
                />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
