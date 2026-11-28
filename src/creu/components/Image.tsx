import { forwardRef, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ImgHTMLAttributes, ReactNode } from 'react';
import { IconPhoto } from './icons';
import './Image.css';

export type ImageFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
export type ImageRadius = 'none' | 'sm' | 'md' | 'lg' | 'pill';

export interface ImageProps
  extends Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    'src' | 'alt' | 'width' | 'height' | 'loading' | 'decoding' | 'onLoad' | 'onError' | 'className' | 'style'
  > {
  /** Adres obrazka. */
  src: string;
  /** Tekst alternatywny; pusty string oznacza obrazek dekoracyjny. */
  alt: string;
  /** Szerokość klatki — liczba px lub jednostka CSS. Domyślnie "100%". */
  width?: number | string;
  /** Wysokość klatki. Bez niej proporcje pochodzą z aspectRatio albo z width i height. */
  height?: number | string;
  /** Proporcje klatki, gdy brak height — rezerwuje miejsce, zanim obrazek się załaduje. */
  aspectRatio?: number | string;
  /** Dopasowanie obrazka do klatki. Domyślnie "cover". */
  fit?: ImageFit;
  /** Zaokrąglenie klatki. Domyślnie "md". */
  radius?: ImageRadius;
  /** Treść po błędzie ładowania. Domyślnie ikona obrazka. */
  fallback?: ReactNode;
  /** Ładowanie — domyślnie "lazy" (obrazki poniżej widoku nie ściągają się od razu). */
  loading?: 'lazy' | 'eager';
  /** Dekodowanie — domyślnie "async" (nie blokuje głównego wątku). */
  decoding?: 'async' | 'sync' | 'auto';
  /** Po załadowaniu. */
  onLoad?: () => void;
  /** Po błędzie ładowania. */
  onError?: () => void;
  /** Klasa klatki (span). */
  className?: string;
  /** Style klatki (span). */
  style?: CSSProperties;
}

const radiusClass: Record<ImageRadius, string> = {
  none: 'creu-image--radius-none',
  sm: 'creu-image--radius-sm',
  md: 'creu-image--radius-md',
  lg: 'creu-image--radius-lg',
  pill: 'creu-image--radius-pill',
};

/** Proporcje jako liczba: 1.5, "1.5" albo "16 / 9". Nieczytelne zapisy dają undefined. */
const toRatioNumber = (ratio: number | string | undefined): number | undefined => {
  if (ratio == null) return undefined;
  if (typeof ratio === 'number') return Number.isFinite(ratio) && ratio > 0 ? ratio : undefined;
  const parts = ratio.split('/').map((part) => parseFloat(part));
  if (parts.length === 2 && parts.every((part) => Number.isFinite(part) && part > 0)) {
    return parts[0] / parts[1];
  }
  const value = parseFloat(ratio);
  return Number.isFinite(value) && value > 0 ? value : undefined;
};

/**
 * Image — obrazek z rezerwowaną klatką (bez przesunięcia układu), stanem ładowania
 * (shimmer jak w Skeleton), fallbackiem po błędzie i domyślnym lazy / async.
 * `className` i `style` trafiają do klatki, pozostałe atrybuty (srcSet, sizes, title…)
 * do <img>.
 */
export const Image = forwardRef<HTMLSpanElement, ImageProps>(function Image(
  {
    src,
    alt,
    width,
    height,
    aspectRatio,
    fit = 'cover',
    radius = 'md',
    fallback,
    loading = 'lazy',
    decoding = 'async',
    onLoad,
    onError,
    className,
    style,
    ...rest
  },
  ref,
) {
  const imgRef = useRef<HTMLImageElement>(null);
  // Stan zapamiętany razem z adresem — zmiana src sama wraca do ładowania.
  const [settledFor, setSettledFor] = useState<{ src: string; state: 'loaded' | 'error' } | null>(null);
  const settled = settledFor != null && settledFor.src === src ? settledFor.state : null;
  const state = settled ?? 'loading';

  // Obrazek z cache bywa gotowy, zanim React zdąży podpiąć onLoad — sprawdzamy complete.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;
    setSettledFor({ src, state: img.naturalWidth > 0 ? 'loaded' : 'error' });
  }, [src]);

  // Proporcje z liczbowych width i height (jak atrybuty HTML) — gdy brak jawnego aspectRatio.
  const ratio =
    aspectRatio ?? (typeof width === 'number' && typeof height === 'number' ? width / height : undefined);
  const ratioNumber = toRatioNumber(ratio);
  // Klatka ma zarezerwowane miejsce, gdy ktoś podał height albo proporcje.
  const reserved = height != null || ratio != null;

  // Atrybuty width / height dla <img>: wymiary z propsów, brakujący wymiar z proporcji.
  // Przeglądarka dostaje wewnętrzne proporcje także dla lazy-loadingu (bez przesunięć).
  const attrWidth = typeof width === 'number' ? width : undefined;
  const attrHeight = typeof height === 'number' ? height : undefined;
  const imgWidth =
    attrWidth ??
    (attrHeight != null && ratioNumber ? Math.round(attrHeight * ratioNumber) : ratioNumber ? Math.round(ratioNumber * 100) : undefined);
  const imgHeight =
    attrHeight ??
    (attrWidth != null && ratioNumber ? Math.round(attrWidth / ratioNumber) : ratioNumber ? 100 : undefined);

  const classes = ['creu-image', radiusClass[radius]];
  if (className) classes.push(className);

  const frameStyle: CSSProperties = {
    width: width ?? '100%',
    height,
    aspectRatio: ratio,
    ...style,
  };

  const handleLoad = () => {
    setSettledFor({ src, state: 'loaded' });
    onLoad?.();
  };

  const handleError = () => {
    setSettledFor({ src, state: 'error' });
    onError?.();
  };

  return (
    <span
      ref={ref}
      className={classes.join(' ')}
      data-state={state}
      data-reserved={reserved || undefined}
      aria-busy={state === 'loading' || undefined}
      style={frameStyle}
    >
      {state === 'error' ? (
        <span
          className="creu-image__fallback"
          role={alt ? 'img' : undefined}
          aria-label={alt || undefined}
          aria-hidden={alt ? undefined : true}
        >
          {fallback ?? <IconPhoto size={20} />}
        </span>
      ) : (
        <>
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            width={imgWidth}
            height={imgHeight}
            loading={loading}
            decoding={decoding}
            className="creu-image__img"
            style={{ objectFit: fit }}
            onLoad={handleLoad}
            onError={handleError}
            {...rest}
          />
          <span className="creu-image__placeholder" aria-hidden="true" />
        </>
      )}
    </span>
  );
});
