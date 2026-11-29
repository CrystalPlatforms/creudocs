// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Kbd } from './Kbd';
import { IconSearch } from './icons';
import { useDelayedUnmount } from './overlay';
import './CommandMenu.css';

/** A single command in the palette. */
export interface CommandItem {
  /** Unique value passed to onSelect. */
  value: string;
  /** Command text. */
  label: string;
  /** Element before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Keyboard shortcut rendered with the Kbd component. */
  shortcut?: string;
  /** Extra words included when searching. */
  keywords?: string;
  /** Destructive entry — red text. */
  destructive?: boolean;
}

export interface CommandMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Whether the palette is open — fully controlled mode. */
  open: boolean;
  /** Called when closing is requested (Escape, backdrop click, command selection). */
  onClose: () => void;
  /** List of commands. */
  commands: CommandItem[];
  /** Called after a command is chosen. */
  onSelect?: (command: CommandItem) => void;
  /** Search field placeholder. Defaults to "Type a command or search…". */
  placeholder?: string;
  /** Window label for screen readers. Defaults to "Command menu". */
  'aria-label'?: string;
  className?: string;
}

/** Command palette (Cmd+K) — a search field above a filtered list of actions. */
export const CommandMenu = function CommandMenu({
  open,
  onClose,
  commands,
  onSelect,
  placeholder = 'Type a command or search…',
  'aria-label': ariaLabel = 'Command menu',
  className,
  ...rest
}: CommandMenuProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const listId = useId();

  // Same layer pattern as Dialog/Drawer: stay mounted through the exit
  // animation, then unmount.
  const mounted = useDelayedUnmount(open);
  const closing = mounted && !open;

  // Reset on every open: empty query, focus in the field, remember the trigger.
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  // When the exit animation is done, focus returns to the opener.
  useEffect(() => {
    if (open || mounted) return;
    restoreFocusRef.current?.focus();
    restoreFocusRef.current = null;
  }, [open, mounted]);

  const normalized = query.trim().toLowerCase();
  const results = commands.filter((command) => {
    if (!normalized) return true;
    const haystack = `${command.label} ${command.keywords ?? ''} ${command.value}`.toLowerCase();
    return haystack.includes(normalized);
  });
  const safeIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  // After filtering, the active result must still exist.
  useEffect(() => {
    setActiveIndex(0);
  }, [normalized]);

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [safeIndex, normalized]);

  if (!mounted) return null;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => (results.length ? (current + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = results[safeIndex];
      if (!command) return;
      onSelect?.(command);
      onClose();
    }
  };

  return (
    <div
      className={['creu-command', closing ? 'creu-command--closing' : '', className]
        .filter(Boolean)
        .join(' ')}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      {...rest}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className="creu-command__panel"
        onKeyDown={onKeyDown}
      >
        <div className="creu-command__search">
          <IconSearch size={16} className="creu-command__search-icon" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[safeIndex] ? `${listId}-option-${safeIndex}` : undefined}
            aria-label={ariaLabel}
            placeholder={placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="creu-command__input"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <div ref={listRef} role="listbox" id={listId} className="creu-command__list">
          {results.map((command, index) => (
            <button
              key={command.value}
              type="button"
              role="option"
              id={`${listId}-option-${index}`}
              aria-selected={index === safeIndex}
              data-active={index === safeIndex || undefined}
              className={[
                'creu-command__item',
                command.destructive ? 'creu-command__item--destructive' : '',
              ].filter(Boolean).join(' ')}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => {
                onSelect?.(command);
                onClose();
              }}
            >
              {command.icon ? <span className="creu-command__icon">{command.icon}</span> : null}
              <span className="creu-command__label">{command.label}</span>
              {command.shortcut ? <Kbd size="sm" className="creu-command__shortcut">{command.shortcut}</Kbd> : null}
            </button>
          ))}
          {results.length === 0 ? (
            <div className="creu-command__empty">No results found.</div>
          ) : null}
        </div>
        <div className="creu-command__footer" aria-hidden>
          <span><Kbd size="sm">↑</Kbd><Kbd size="sm">↓</Kbd> navigate</span>
          <span><Kbd size="sm">↵</Kbd> select</span>
          <span><Kbd size="sm">esc</Kbd> close</span>
        </div>
      </div>
    </div>
  );
};
