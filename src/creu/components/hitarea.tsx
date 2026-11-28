import type { MouseEventHandler } from 'react';
import './hitarea.css';

interface HitAreaProps {
  /** Adres — obszar staje się linkiem rozciągniętym na kontener. */
  href?: string;
  /** Klik w obszar. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Wyłącza obszar (przycisk) lub blokuje link. */
  disabled?: boolean;
  /** Stan wciśnięcia (aria-pressed) — dla kontenerów działających jak przełącznik. */
  pressed?: boolean;
  /** Oznaczenie bieżącej pozycji (aria-current) — dla linków. */
  current?: boolean;
  /** Dostępna nazwa — obszar jest niewidoczny, więc nazwa jest wymagana. */
  label: string;
  /** Id elementu, który nazywa obszar (aria-labelledby); label zostaje jako nazwa zapasowa. */
  labelledBy?: string;
}

/** Wewnętrzny, niewidoczny element kliknięcia rozciągnięty na cały klikalny kontener
 *  (Card, Item, Entity, Material). Dzięki niemu kontener zostaje zwykłym divem,
 *  a zagnieżdżone przyciski i linki nadal są prawidłowym HTML-em.
 *  Rodzic musi mieć position: relative; rodzeństwo unosi się nad obszarem przez z-index,
 *  a pierścień focusu rysuje rodzic przez :has(.creu-hitarea:focus-visible). */
export function HitArea({ href, onClick, disabled, pressed, current, label, labelledBy }: HitAreaProps) {
  const handleClick: MouseEventHandler<HTMLElement> = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  if (href != null) {
    return (
      <a
        href={href}
        className="creu-hitarea"
        aria-labelledby={labelledBy}
        aria-label={label}
        aria-current={current ? 'true' : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
      />
    );
  }

  return (
    <button
      type="button"
      className="creu-hitarea"
      aria-labelledby={labelledBy}
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={handleClick}
    />
  );
}
