import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { Menu } from './Menu';
import type { MenuOption } from './Menu';
import './ContextMenu.css';

export interface ContextMenuProps {
  /** Pozycje menu (te same co w Menu). */
  options: MenuOption[];
  /** Wywoływane po wybraniu pozycji. */
  onSelect?: (option: MenuOption) => void;
  /** Obszar, na którym prawy przycisk myszy otwiera menu. */
  children: ReactNode;
  /** Etykieta menu dla czytników ekranu. Domyślnie "Context menu". */
  'aria-label'?: string;
  className?: string;
}

/** Menu kontekstowe — prawy klik na zawartości otwiera komponent Menu przy kursorze. */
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

  // Klik (także prawy) poza panelem zamyka; prawy klik na obszarze otworzy menu ponownie
  // przez własny handler onContextMenu.
  useEffect(() => {
    if (position == null) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setPosition(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [position]);

  // Scroll i zmiana rozmiaru okna rozjeżdżają pozycję fixed — zamykamy.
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

  // Menu nie wychodzi poza krawędzie viewportu.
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
