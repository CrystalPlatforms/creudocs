import { forwardRef, isValidElement, useEffect, useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './IconButton.css';

export type IconButtonVariant = 'bordered' | 'accent' | 'plain' | 'destructive';
export type IconButtonSize = 'sm' | 'md' | 'lg';
export type IconButtonShape = 'square' | 'circle';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Ikona — pojedynczy element, zwykle SVG. */
  children: ReactNode;
  /** Dostępna nazwa (aria-label). Ikona nie niesie tekstu, więc jest wymagana. */
  label: string;
  /** Styl przycisku. Domyślnie "bordered". */
  variant?: IconButtonVariant;
  /** Rozmiar. Domyślnie "md". */
  size?: IconButtonSize;
  /** Kształt: kwadratowy lub okrągły. Domyślnie "square". */
  shape?: IconButtonShape;
  /** Pokazuje spinner i blokuje kliknięcia. */
  loading?: boolean;
}

const variantClass: Record<IconButtonVariant, string> = {
  bordered: 'creu-icon-button--bordered',
  accent: 'creu-icon-button--accent',
  plain: 'creu-icon-button--plain',
  destructive: 'creu-icon-button--destructive',
};

const sizeClass: Record<IconButtonSize, string> = {
  sm: 'creu-icon-button--sm',
  md: 'creu-icon-button--md',
  lg: 'creu-icon-button--lg',
};

/** Czas trwania fazy blur-out w ms — musi się zgadzać z --creu-duration-fast w IconButton.css. */
const SWAP_OUT_MS = 100;

/** Tożsamość ikony: typ elementu + key. Zmiana tej wartości odpala animację przejścia,
    więc dwie różne ikony powinny mieć różne typy lub różne key.
    Typy komponentów (w tym forwardRef z Tabler) rozróżniamy przez WeakMap —
    String(typ) dałby "[object Object]" dla każdej ikony i animacja by nie odpalała. */
const typeIds = new WeakMap<object, number>();
let typeCounter = 0;

const iconId = (node: ReactNode): string => {
  if (!isValidElement(node)) return String(node);
  const { type, key } = node;
  let typeId: string;
  if (typeof type === 'string') {
    typeId = type;
  } else if (typeof type === 'symbol') {
    typeId = String(type);
  } else {
    let id = typeIds.get(type);
    if (id === undefined) {
      id = typeCounter++;
      typeIds.set(type, id);
    }
    typeId = String(id);
  }
  return `${typeId}#${String(key ?? '')}`;
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    variant = 'bordered',
    size = 'md',
    shape = 'square',
    loading = false,
    disabled,
    className,
    children,
    type = 'button',
    ...rest
  },
  ref,
) {
  const nextId = iconId(children);
  const [current, setCurrent] = useState({ id: nextId, node: children });
  const [leaving, setLeaving] = useState<ReactNode>(null);

  // Zmiana ikony: dotychczasowa trafia do stanu "leaving" (blur-out), a po
  // SWAP_OUT_MS jest usuwana. Nowa wchodzi blur-in z opóźnieniem tej fazy.
  if (nextId !== current.id) {
    setLeaving(current.node);
    setCurrent({ id: nextId, node: children });
  }

  useEffect(() => {
    if (leaving == null) return undefined;
    const timer = window.setTimeout(() => setLeaving(null), SWAP_OUT_MS);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  const classes = [
    'creu-icon-button',
    variantClass[variant],
    sizeClass[size],
    `creu-icon-button--${shape}`,
  ];
  if (className) classes.push(className);

  return (
    <button
      ref={ref}
      type={type}
      className={classes.join(' ')}
      aria-label={label}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <span className="creu-icon-button__loader" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
      ) : (
        <span className="creu-icon-button__icon">
          {leaving != null ? (
            <span className="creu-icon-button__swap creu-icon-button__swap--out" aria-hidden="true">
              {leaving}
            </span>
          ) : null}
          <span key={current.id} className="creu-icon-button__swap creu-icon-button__swap--in">
            {current.node}
          </span>
        </span>
      )}
    </button>
  );
});
