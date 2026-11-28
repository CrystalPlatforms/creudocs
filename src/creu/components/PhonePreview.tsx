import { forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import './PhonePreview.css';

export interface PhonePreviewProps extends HTMLAttributes<HTMLDivElement> {
  /** Szerokość ekranu — liczba px lub jednostka CSS. Domyślnie 320. */
  width?: number | string;
  /** Wysokość ekranu — liczba px lub jednostka CSS. Domyślnie 640. */
  height?: number | string;
  /** Pasek statusu u góry ekranu, np. godzina i ikony. */
  statusBar?: ReactNode;
  /** Nazwa regionu przewijanego dla czytników ekranu. */
  label?: string;
  /** Treść na ekranie. Wyższa niż ekran przewija się w środku. */
  children?: ReactNode;
  /** Pasek na dole ekranu poza obszarem przewijanym — np. główna akcja. Zawsze widoczny nad wskaźnikiem home. */
  footer?: ReactNode;
}

/**
 * Phone Preview — rama telefonu (notch, pasek statusu, wskaźnik home) wokół dowolnej
 * treści. Ekran ma stałą szerokość; treść przewija się w środku. Obszar treści jest
 * fokusowalny, żeby dało się go przewijać z klawiatury.
 */
export const PhonePreview = forwardRef<HTMLDivElement, PhonePreviewProps>(function PhonePreview(
  { width = 320, height = 640, statusBar, label, footer, className, children, ...rest },
  ref,
) {
  const classes = ['creu-phone-preview'];
  if (className) classes.push(className);

  // Zmienne CSS nie dostają jednostek od Reacta — liczby muszą dostać px jawnie.
  const toCss = (value: number | string) => (typeof value === 'number' ? `${value}px` : value);
  const style = {
    '--creu-phone-width': toCss(width),
    '--creu-phone-height': toCss(height),
  } as CSSProperties;

  return (
    <div ref={ref} className={classes.join(' ')} style={style} {...rest}>
      <div className="creu-phone-preview__screen">
        <span className="creu-phone-preview__notch" aria-hidden="true" />
        {statusBar != null ? <div className="creu-phone-preview__status">{statusBar}</div> : null}
        <div
          className="creu-phone-preview__viewport"
          role={label ? 'region' : undefined}
          aria-label={label}
          tabIndex={0}
        >
          {children}
        </div>
        {footer != null ? <div className="creu-phone-preview__footer">{footer}</div> : null}
        <span className="creu-phone-preview__home" aria-hidden="true" />
      </div>
    </div>
  );
});
