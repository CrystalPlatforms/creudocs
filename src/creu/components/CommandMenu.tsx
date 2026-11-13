import { useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Kbd } from './Kbd';
import { IconSearch } from './icons';
import './CommandMenu.css';

/** Jedna komenda w palecie. */
export interface CommandItem {
  /** Unikalna wartość przekazywana do onSelect. */
  value: string;
  /** Tekst komendy. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Skrót klawiszowy renderowany komponentem Kbd. */
  shortcut?: string;
  /** Dodatkowe słowa uwzględniane przy wyszukiwaniu. */
  keywords?: string;
  /** Pozycja krytyczna — czerwony tekst. */
  destructive?: boolean;
}

export interface CommandMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Czy paleta jest otwarta — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane przy żądaniu zamknięcia (Escape, klik w tło, wybór komendy). */
  onClose: () => void;
  /** Lista komend. */
  commands: CommandItem[];
  /** Wywoływane po wybraniu komendy. */
  onSelect?: (command: CommandItem) => void;
  /** Placeholder pola wyszukiwania. Domyślnie "Type a command or search…". */
  placeholder?: string;
  /** Etykieta okna dla czytników ekranu. Domyślnie "Command menu". */
  'aria-label'?: string;
  className?: string;
}

/** Paleta komend (Cmd+K) — pole wyszukiwania nad filtrowaną listą akcji. */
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
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const listId = useId();

  // Reset przy każdym otwarciu: pusta fraza, fokus w polu.
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const normalized = query.trim().toLowerCase();
  const results = commands.filter((command) => {
    if (!normalized) return true;
    const haystack = `${command.label} ${command.keywords ?? ''} ${command.value}`.toLowerCase();
    return haystack.includes(normalized);
  });
  const safeIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  // Po zafeiltrowaniu aktywny wynik musi nadal istnieć.
  useEffect(() => {
    setActiveIndex(0);
  }, [normalized]);

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [safeIndex, normalized]);

  if (!open) return null;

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
      className={['creu-command', className].filter(Boolean).join(' ')}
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
