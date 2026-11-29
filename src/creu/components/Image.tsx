// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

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
  /** Image URL. */
  src: string;
  /** Alternative text; an empty string marks a decorative image. */
  alt: string;
  /** Frame width — a px number or a CSS unit. Defaults to "100%". */
  width?: number | string;
  /** Frame height. Without it, the ratio comes from aspectRatio or from width and height. */
  height?: number | string;
  /** Frame aspect ratio when height is absent — reserves space before the image loads. */
  aspectRatio?: number | string;
  /** How the image fits its frame. Defaults to "cover". */
  fit?: ImageFit;
  /** Frame corner radius. Defaults to "md". */
  radius?: ImageRadius;
  /** Content shown on load error. Defaults to a photo icon. */
  fallback?: ReactNode;
  /** Loading — defaults to "lazy" (images below the viewport are not fetched right away). */
  loading?: 'lazy' | 'eager';
  /** Decoding — defaults to "async" (does not block the main thread). */
  decoding?: 'async' | 'sync' | 'auto';
  /** After the image loads. */
  onLoad?: () => void;
  /** On load error. */
  onError?: () => void;
  /** Class of the frame (span). */
  className?: string;
  /** Styles of the frame (span). */
  style?: CSSProperties;
}

const radiusClass: Record<ImageRadius, string> = {
  none: 'creu-image--radius-none',
  sm: 'creu-image--radius-sm',
  md: 'creu-image--radius-md',
  lg: 'creu-image--radius-lg',
  pill: 'creu-image--radius-pill',
};

/** Ratio as a number: 1.5, "1.5", or "16 / 9". Unparseable input yields undefined. */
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
 * Image — an image with a reserved frame (no layout shift), a loading state
 * (shimmer like Skeleton), a fallback on error, and lazy / async defaults.
 * `className` and `style` go to the frame; the remaining attributes (srcSet, sizes, title…)
 * go to the <img>.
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
  // State stored together with the URL — a src change goes back to loading on its own.
  const [settledFor, setSettledFor] = useState<{ src: string; state: 'loaded' | 'error' } | null>(null);
  const settled = settledFor != null && settledFor.src === src ? settledFor.state : null;
  const state = settled ?? 'loading';

  // A cached image can be ready before React attaches onLoad — we check complete.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;
    setSettledFor({ src, state: img.naturalWidth > 0 ? 'loaded' : 'error' });
  }, [src]);

  // Ratio from numeric width and height (like the HTML attributes) — when no explicit aspectRatio is given.
  const ratio =
    aspectRatio ?? (typeof width === 'number' && typeof height === 'number' ? width / height : undefined);
  const ratioNumber = toRatioNumber(ratio);
  // The frame reserves space when a height or a ratio was provided.
  const reserved = height != null || ratio != null;

  // width / height attributes for <img>: dimensions from props, the missing one derived from the ratio.
  // The browser gets intrinsic dimensions for lazy loading too (no shifts).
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
