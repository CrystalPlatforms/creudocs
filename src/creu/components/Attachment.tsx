// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { formatFileSize } from './FileUpload';
import { IconFile, IconX } from './icons';
import './Attachment.css';

export interface AttachmentProps extends HTMLAttributes<HTMLDivElement> {
  /** File name. */
  name: string;
  /** Size in bytes — rendered formatted (e.g. "1.2 MB"). */
  size?: number;
  /** Shows the remove cross and calls this on click. */
  onRemove?: () => void;
  /** Cross label. Defaults to "Remove". */
  removeLabel?: string;
  /** Disables removal. */
  disabled?: boolean;
}

const crossIcon = <IconX size={12} />;

/** Attachment — a single attachment: folded-corner document, name,
 *  size, and an optional remove cross (with a neumorphic press). */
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
