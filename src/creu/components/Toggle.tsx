import { forwardRef, useContext, useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ToggleGroupContext } from './ToggleGroup';
import type { ButtonVariant } from './Button';
import type { ButtonSize } from './Button';
import './Toggle.css';

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPressedChange'> {
  /** Stan wciśnięcia — tryb kontrolowany (bez grupy). */
  pressed?: boolean;
  /** Stan początkowy — tryb niekontrolowany (bez grupy). */
  defaultPressed?: boolean;
  /** Wywoływane po zmianie stanu. */
  onPressedChange?: (pressed: boolean) => void;
  /** Klucz pozycji — wymagany dla Toggle wewnątrz ToggleGroup. */
  value?: string;
  /** Styl — jak w Button. Domyślnie "bordered". */
  variant?: ButtonVariant;
  /** Kolor stanu wciśniętego: "accent" — zielone tło i tekst, "neutral" — szary inset bez zieleni. Domyślnie "accent". */
  tone?: 'accent' | 'neutral';
  /** Rozmiar. Domyślnie "md"; nadpisywany przez ToggleGroup. */
  size?: ButtonSize;
  /** Element przed tekstem, np. ikona. */
  leading?: ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  bordered: 'creu-toggle--bordered',
  accent: 'creu-toggle--accent',
  plain: 'creu-toggle--plain',
  destructive: 'creu-toggle--destructive',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'creu-toggle--sm',
  md: 'creu-toggle--md',
  lg: 'creu-toggle--lg',
};

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  {
    pressed,
    defaultPressed = false,
    onPressedChange,
    value,
    variant = 'bordered',
    tone,
    size,
    leading,
    disabled,
    className,
    children,
    type = 'button',
    onClick,
    ...rest
  },
  ref,
) {
  const group = useContext(ToggleGroupContext);
  const [internalPressed, setInternalPressed] = useState(defaultPressed);

  // W grupie stan i kliknięcie prowadzi grupa; poza nią — własny stan.
  const inGroup = group != null && value != null;
  const isPressed = inGroup ? group.isPressed(value) : (pressed ?? internalPressed);
  // Kolor stanu: własny props > kontekst grupy > "accent".
  const resolvedTone = tone ?? group?.tone ?? 'accent';

  const classes = [
    'creu-toggle',
    variantClass[variant],
    sizeClass[size ?? group?.size ?? 'md'],
    resolvedTone === 'neutral' ? 'creu-toggle--tone-neutral' : '',
  ].filter(Boolean);
  if (className) classes.push(className);

  return (
    <button
      ref={ref}
      type={type}
      className={classes.join(' ')}
      aria-pressed={isPressed}
      data-pressed={isPressed || undefined}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (inGroup) {
          group.toggle(value);
        } else {
          const next = !isPressed;
          setInternalPressed(next);
          onPressedChange?.(next);
        }
      }}
      {...rest}
    >
      {leading ? <span className="creu-toggle__icon">{leading}</span> : null}
      {children != null && children !== false ? (
        <span className="creu-toggle__label">{children}</span>
      ) : null}
    </button>
  );
});
