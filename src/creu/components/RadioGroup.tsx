import { createContext, forwardRef, useId, useContext, useState } from 'react';
import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import './RadioGroup.css';

export type RadioSize = 'sm' | 'md';
export type RadioOrientation = 'vertical' | 'horizontal';

interface RadioGroupContextValue {
  /** Wspólna nazwa natywnych radio — daje nawigację strzałkami za darmo. */
  name: string;
  /** Aktualnie wybrana wartość. */
  value: string | null;
  /** Zmiana wyboru z poziomu grupy. */
  setValue: (value: string) => void;
  /** Rozmiar przekazywany Radio wewnątrz grupy. */
  size: RadioSize;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

const sizeClass: Record<RadioSize, string> = {
  sm: 'creu-radio--sm',
  md: 'creu-radio--md',
};

export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Wybrana wartość — tryb kontrolowany. */
  value?: string;
  /** Wartość początkowa — tryb niekontrolowany. */
  defaultValue?: string;
  /** Wywoływane po zmianie wyboru. */
  onValueChange?: (value: string) => void;
  /** Rozmiar. Domyślnie "md". */
  size?: RadioSize;
  /** Kierunek układu opcji. Domyślnie "vertical". */
  orientation?: RadioOrientation;
  /** Etykieta grupy dla czytników ekranu. */
  'aria-label'?: string;
  /** Opcje — zwykle Radio. */
  children?: ReactNode;
}

/** Grupa radio — trzyma wybór w jednym miejscu i rozdaje go Radio przez kontekst.
 *  Opcje współdzielą natywną nazwę, więc strzałki przełączają je bez dodatkowego JS. */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  { value, defaultValue, onValueChange, size = 'md', orientation = 'vertical', className, children, ...rest },
  ref,
) {
  const autoName = useId();
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue ?? null);

  const controlled = value !== undefined;
  const current = controlled ? value : internalValue;

  return (
    <div
      ref={ref}
      role="radiogroup"
      className={[
        'creu-radio-group',
        orientation === 'horizontal' ? 'creu-radio-group--horizontal' : '',
        className ?? '',
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <RadioGroupContext.Provider
        value={{
          name: autoName,
          value: current,
          setValue: (next) => {
            if (!controlled) setInternalValue(next);
            onValueChange?.(next);
          },
          size,
        }}
      >
        {children}
      </RadioGroupContext.Provider>
    </div>
  );
});

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'checked'> {
  /** Wartość opcji — unikalna wewnątrz grupy. */
  value: string;
  /** Etykieta opcji. */
  children?: ReactNode;
}

/** Pojedyncza opcja — wymaga RadioGroup po rodzicu. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, disabled, className, children, ...rest },
  ref,
) {
  const group = useContext(RadioGroupContext);

  const classes = [
    'creu-radio',
    sizeClass[group?.size ?? 'md'],
    className ?? '',
  ].filter(Boolean).join(' ');

  return (
    <label className={classes} data-disabled={disabled || undefined}>
      <input
        ref={ref}
        type="radio"
        name={group?.name}
        className="creu-radio__input"
        checked={group ? group.value === value : undefined}
        disabled={disabled}
        onChange={() => group?.setValue(value)}
        {...rest}
      />
      <span className="creu-radio__circle" aria-hidden="true">
        <span className="creu-radio__dot" />
      </span>
      {children != null && children !== false ? (
        <span className="creu-radio__text">{children}</span>
      ) : null}
    </label>
  );
});
