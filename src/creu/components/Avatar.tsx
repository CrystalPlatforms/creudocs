import { Children, forwardRef, useEffect, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconUser } from './icons';
import './Avatar.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'rounded' | 'square';
export type AvatarVariant = 'neutral' | 'accent';
export type AvatarStatus = 'neutral' | 'accent' | 'destructive';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Adres obrazka. Po błędzie ładowania avatar przechodzi na inicjały lub ikonę. */
  src?: string;
  /** Tekst alternatywny. Bez niego brana jest nazwa; bez obu avatar jest dekoracyjny. */
  alt?: string;
  /** Nazwa — źródło inicjałów, gdy brak obrazka, i etykiety dla czytników ekranu. */
  name?: string;
  /** Ikona zamiast domyślnej sylwetki, gdy brak obrazka i nazwy. */
  icon?: ReactNode;
  /** Rozmiar. Domyślnie "md". */
  size?: AvatarSize;
  /** Kształt. Domyślnie "circle". */
  shape?: AvatarShape;
  /** Kolor tła pod inicjałami. Domyślnie "neutral". */
  variant?: AvatarVariant;
  /** Kropka statusu w prawym dolnym rogu. */
  status?: AvatarStatus;
  /** Dostępna nazwa statusu dla czytników ekranu. Bez niej kropka jest dekoracyjna. */
  statusLabel?: string;
}

/** Inicjały z nazwy: pierwsza litera pierwszego i ostatniego słowa ("Ava Stone" → "AS"). */
export const getInitials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  // Array.from zamiast slice — bezpieczne dla liter spoza BMP (emoji, ligatury).
  const first = Array.from(words[0])[0] ?? '';
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] ?? '' : '';
  return (first + last).toUpperCase();
};

/**
 * Avatar — obrazek, inicjały z nazwy lub ikona jako kolejne fallbacki.
 * Dostępna nazwa: `alt`, potem `name`; bez obu avatar jest dekoracyjny (aria-hidden).
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  {
    src,
    alt,
    name,
    icon,
    size = 'md',
    shape = 'circle',
    variant = 'neutral',
    status,
    statusLabel,
    className,
    ...rest
  },
  ref,
) {
  // Stan zapamiętany razem z adresem: zmiana src sama wraca do stanu ładowania,
  // bez efektu, który musiałby resetować stan.
  const [settledFor, setSettledFor] = useState<{ src: string; state: 'loaded' | 'error' } | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const settled = settledFor != null && settledFor.src === src ? settledFor.state : null;
  const failed = settled === 'error';
  const loaded = settled === 'loaded';
  const showImage = src != null && !failed;

  // Obrazek z cache bywa gotowy, zanim React zdąży podpiąć onLoad — sprawdzamy complete.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !src || !showImage || !img.complete) return;
    setSettledFor({ src, state: img.naturalWidth > 0 ? 'loaded' : 'error' });
  }, [src, showImage]);

  // Etykieta: alt (także pusty = dekoracyjny), potem nazwa; same białe znaki nie liczą się.
  const label =
    alt !== undefined
      ? alt.trim() || undefined
      : name?.trim()
        ? name
        : undefined;
  const initials = name ? getInitials(name) : '';
  const glyph = initials ? initials : icon ?? <IconUser />;

  const classes = [
    'creu-avatar',
    `creu-avatar--${size}`,
    `creu-avatar--${shape}`,
    `creu-avatar--${variant}`,
  ];
  if (status) classes.push('creu-avatar--has-status');
  if (className) classes.push(className);

  return (
    <span
      ref={ref}
      className={classes.join(' ')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      <span className="creu-avatar__media">
        {showImage ? (
          <img
            ref={imgRef}
            src={src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="creu-avatar__img"
            data-loaded={loaded || undefined}
            onLoad={() => setSettledFor({ src: src as string, state: 'loaded' })}
            onError={() => setSettledFor({ src: src as string, state: 'error' })}
          />
        ) : null}
        {/* Zawsze pod spodem: widać je w trakcie ładowania i po błędzie obrazka. */}
        <span className="creu-avatar__glyph" aria-hidden="true">{glyph}</span>
      </span>
      {status ? (
        <span
          className={`creu-avatar__status creu-avatar__status--${status}`}
          role={statusLabel ? 'img' : undefined}
          aria-label={statusLabel}
          aria-hidden={statusLabel ? undefined : true}
        />
      ) : null}
    </span>
  );
});

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Liczba widocznych avatarów (bez "+N"). Domyślnie 5. */
  max?: number;
  /** Całkowita liczba avatarów; bez niej liczba dzieci. Nadwyżka pokazuje się jako "+N". */
  total?: number;
  /** Rozmiar kafelka "+N" — zwykle ten sam, co avatarów w grupie. Domyślnie "md". */
  size?: AvatarSize;
  /** Etykieta grupy dla czytników ekranu. */
  label?: string;
  /** Avatary — zwykle Avatar. */
  children: ReactNode;
}

/** Avatar Group — nakładające się avatary z kafelkiem "+N" na nadwyżkę. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { max = 5, total, size = 'md', label, className, children, ...rest },
  ref,
) {
  const items = Children.toArray(children);
  const count = total ?? items.length;
  const shown = items.slice(0, Math.max(0, max));
  const overflow = Math.max(0, count - shown.length);

  const classes = ['creu-avatar-group', `creu-avatar-group--${size}`];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      role={label ? 'group' : undefined}
      aria-label={label}
      {...rest}
    >
      {shown.map((child, index) => (
        <span key={index} className="creu-avatar-group__item">{child}</span>
      ))}
      {overflow > 0 ? (
        <span className="creu-avatar-group__item">
          <span
            className={`creu-avatar creu-avatar--${size} creu-avatar--circle creu-avatar--more`}
            role="img"
            aria-label={`${overflow} more`}
          >
            <span className="creu-avatar__media" aria-hidden="true">+{overflow}</span>
          </span>
        </span>
      ) : null}
    </div>
  );
});
