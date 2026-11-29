// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { Menu } from './Menu';
import type { MenuOption } from './Menu';
import './ContextMenu.css';

export interface ContextMenuProps {
  /** Menu options (the same as in Menu). */
  options: MenuOption[];
  /** Called after an option is chosen. */
  onSelect?: (option: MenuOption) => void;
  /** The area where a right-click opens the menu. */
  children: ReactNode;
  /** Menu label for screen readers. Defaults to "Context menu". */
  'aria-label'?: string;
  className?: string;
}

/** Context menu — right-clicking the content opens the Menu component at the cursor. */
export const ContextMenu = function ContextMenu({
  options,
  onSelect,
  children,
  'aria-label': ariaLabel = 'Context menu',
  className,
}: ContextMenuProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  const close = () => setPosition(null);

  const onContextMenu = (event: ReactMouseEvent<HTMLSpanElement>) => {
    event.preventDefault();
    setPosition({ x: event.clientX, y: event.clientY });
  };

  // A click (including right-click) outside the panel closes it; a right-click on the area
  // reopens the menu through its own onContextMenu handler.
  useEffect(() => {
    if (position == null) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setPosition(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [position]);

  // Scroll and window resize shift the fixed position out of place — we close.
  useEffect(() => {
    if (position == null) return;
    const closeOnMove = () => setPosition(null);
    window.addEventListener('resize', closeOnMove);
    window.addEventListener('scroll', closeOnMove, true);
    return () => {
      window.removeEventListener('resize', closeOnMove);
      window.removeEventListener('scroll', closeOnMove, true);
    };
  }, [position]);

  // The menu never leaves the viewport edges.
  useLayoutEffect(() => {
    if (position == null) return;
    const panel = panelRef.current;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    if (rect.right > window.innerWidth - 8) {
      setPosition((current) => (current ? { ...current, x: window.innerWidth - 8 - rect.width } : current));
    }
    if (rect.bottom > window.innerHeight - 8) {
      setPosition((current) => (current ? { ...current, y: window.innerHeight - 8 - rect.height } : current));
    }
  }, [position]);

  return (
    <span
      ref={rootRef}
      onContextMenu={onContextMenu}
      className={['creu-context-menu', className].filter(Boolean).join(' ')}
    >
      {children}
      {position != null ? (
        <div
          ref={panelRef}
          className="creu-context-menu__panel"
          style={{ left: position.x, top: position.y }}
        >
          <Menu
            options={options}
            autoFocus
            aria-label={ariaLabel}
            onRequestClose={close}
            onSelect={(option) => {
              onSelect?.(option);
              close();
            }}
          />
        </div>
      ) : null}
    </span>
  );
};
