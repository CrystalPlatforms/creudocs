import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { formatFileSize } from './FileUpload';
import { IconFile, IconX } from './icons';
import './Attachment.css';

export interface AttachmentProps extends HTMLAttributes<HTMLDivElement> {
  /** Nazwa pliku. */
  name: string;
  /** Rozmiar w bajtach — pokaże się sformatowany (np. "1.2 MB"). */
  size?: number;
  /** Pokazuje krzyżyk usuwania i wywołuje go po kliknięciu. */
  onRemove?: () => void;
  /** Etykieta krzyżyka. Domyślnie "Remove". */
  removeLabel?: string;
  /** Wyłącza usuwanie. */
  disabled?: boolean;
}

const crossIcon = <IconX size={12} />;

/** Attachment — pojedynczy załącznik: dokument z zagiętym rogiem, nazwa,
 *  rozmiar i opcjonalny krzyżyk usuwania (z neumorficznym kliknięciem). */
export const Attachment = forwardRef<HTMLDivElement, AttachmentProps>(function Attachment(
  { name, size, onRemove, removeLabel = 'Remove', disabled, className, ...rest },
  ref,
) {
  const classes = ['creu-attachment'];
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-disabled={disabled || undefined} {...rest}>
      <span className="creu-attachment__doc" aria-hidden="true"><IconFile size={16} /></span>
      <span className="creu-attachment__name" title={name}>{name}</span>
      {size != null ? <span className="creu-attachment__size">{formatFileSize(size)}</span> : null}
      {onRemove ? (
        <button
          type="button"
          className="creu-attachment__remove"
          aria-label={removeLabel}
          disabled={disabled}
          onClick={onRemove}
        >
          {crossIcon}
        </button>
      ) : null}
    </div>
  );
});
