import { Fragment, forwardRef, useId, useState } from 'react';
import type { HTMLAttributes } from 'react';
import './Rating.css';

export type RatingSize = 'sm' | 'md' | 'lg';

export interface RatingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Liczba gwiazdek. Domyślnie 5. */
  max?: number;
  /** Wartość — tryb kontrolowany. 0 = brak oceny. */
  value?: number;
  /** Wartość początkowa — tryb niekontrolowany. */
  defaultValue?: number;
  /** Wywoływane po zmianie oceny. */
  onValueChange?: (value: number) => void;
  /** Tylko do odczytu — wyświetla ocenę bez interakcji. */
  readOnly?: boolean;
  /** Wyłącza interakcję. */
  disabled?: boolean;
  /** Rozmiar. Domyślnie "md". */
  size?: RatingSize;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

const sizeClass: Record<RatingSize, string> = {
  sm: 'creu-rating--sm',
  md: 'creu-rating--md',
  lg: 'creu-rating--lg',
};

const STAR_PATH = 'M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z';

/** Rating — gwiazdki na natywnych radio (strzałki działają same).
 *  Kontur gwiazdki ciągle się rysuje (dash animation), najechanie złości
 *  kontur na złoto, a kliknięcie potraca gwiazdkę i zalewa ją kolorem.
 *  Gwiazdki liczą się od lewej — klik w trzecią daje ocenę 3. */
export const Rating = forwardRef<HTMLDivElement, RatingProps>(function Rating(
  {
    max = 5,
    value,
    defaultValue = 0,
    onValueChange,
    readOnly,
    disabled,
    size = 'md',
    className,
    ...rest
  },
  ref,
) {
  const autoName = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const current = value !== undefined ? value : internalValue;

  const commit = (next: number) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const classes = ['creu-rating', sizeClass[size]];
  if (className) classes.push(className);

  // DOM od max do 1: row-reverse w CSS wyświetla je od lewej, a selektor
  // input:checked ~ label świeci wszystko od lewej aż do klikniętej gwiazdki.
  const stars = Array.from({ length: max }, (_, i) => max - i);

  const svg = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path pathLength={360} d={STAR_PATH} />
    </svg>
  );

  return (
    <div
      ref={ref}
      role={readOnly ? 'img' : 'radiogroup'}
      aria-label={rest['aria-label'] ?? (readOnly ? `Rating: ${current} of ${max}` : undefined)}
      className={classes.join(' ')}
      data-disabled={disabled || undefined}
      {...rest}
    >
      {stars.map((starValue) => (
        <Fragment key={starValue}>
          {readOnly ? (
            <span
              className={starValue <= current ? 'creu-rating__star creu-rating__star--static creu-rating__star--checked' : 'creu-rating__star creu-rating__star--static'}
            >
              {svg}
            </span>
          ) : (
            <>
              <input
                type="radio"
                name={autoName}
                id={`${autoName}-star-${starValue}`}
                className="creu-rating__input"
                checked={current === starValue}
                disabled={disabled}
                onChange={() => commit(starValue)}
              />
              <label
                htmlFor={`${autoName}-star-${starValue}`}
                className="creu-rating__star"
                title={`${starValue} of ${max}`}
              >
                {svg}
              </label>
            </>
          )}
        </Fragment>
      ))}
    </div>
  );
});
