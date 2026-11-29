// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { HitArea } from './hitarea';
import { IconCheck, IconDownload, IconExternalLink, IconFile, IconX } from './icons';
import './Material.css';

export type MaterialOrientation = 'horizontal' | 'vertical';

export interface MaterialProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** File or document name. */
  name: string;
  /** Meta below the name, e.g. type, size, and date. */
  meta?: ReactNode;
  /** Type icon — a document by default. */
  icon?: ReactNode;
  /** Short type label next to the meta, e.g. "PDF". */
  typeLabel?: string;
  /** Layout: row or tile. Defaults to "horizontal". */
  orientation?: MaterialOrientation;
  /** Opens — shows a button and calls it on click. */
  onOpen?: () => void;
  /** Downloads — shows a button and calls it on click. */
  onDownload?: () => void;
  /** Removes — shows an X and calls it on click. */
  onRemove?: () => void;
  /** Open button label. Defaults to "Open". */
  openLabel?: string;
  /** Download button label. Defaults to "Download". */
  downloadLabel?: string;
  /** X button label. Defaults to "Remove". */
  removeLabel?: string;
  /** Custom actions instead of open / download / remove. */
  actions?: ReactNode;
  /** Selected state — controlled mode (clicking the card toggles it). */
  selected?: boolean;
  /** Initial state — uncontrolled mode. */
  defaultSelected?: boolean;
  /** Called after the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
  /** Accessible name for the clickable hit area. Defaults to "Select {name}". */
  selectLabel?: string;
  /** Disables the card. */
  disabled?: boolean;
}

/**
 * Material — file or document card: a tile with the type icon, the name, meta,
 * and open / download / remove actions. Selectable: clicking the card toggles
 * the state (aria-pressed), and a check mark appears in the corner.
 */
export const Material = forwardRef<HTMLDivElement, MaterialProps>(function Material(
  {
    name,
    meta,
    icon,
    typeLabel,
    orientation = 'horizontal',
    onOpen,
    onDownload,
    onRemove,
    openLabel = 'Open',
    downloadLabel = 'Download',
    removeLabel = 'Remove',
    actions,
    selected,
    defaultSelected,
    onSelectedChange,
    selectLabel,
    disabled = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const [internalSelected, setInternalSelected] = useState(defaultSelected ?? false);
  const selectable = selected !== undefined || onSelectedChange !== undefined || defaultSelected !== undefined;
  const isSelected = selected ?? internalSelected;

  const toggle = () => {
    if (!selectable || disabled) return;
    const next = !isSelected;
    setInternalSelected(next);
    onSelectedChange?.(next);
  };

  const defaultActions =
    onOpen == null && onDownload == null && onRemove == null ? null : (
      <>
        {onOpen ? (
          <IconButton size="sm" label={openLabel} onClick={onOpen} disabled={disabled}>
            <IconExternalLink size={16} />
          </IconButton>
        ) : null}
        {onDownload ? (
          <IconButton size="sm" label={downloadLabel} onClick={onDownload} disabled={disabled}>
            <IconDownload size={16} />
          </IconButton>
        ) : null}
        {onRemove ? (
          <IconButton size="sm" label={removeLabel} onClick={onRemove} disabled={disabled}>
            <IconX size={16} />
          </IconButton>
        ) : null}
      </>
    );

  const classes = ['creu-material', `creu-material--${orientation}`];
  if (isSelected) classes.push('creu-material--selected');
  if (selectable) classes.push('creu-material--selectable');
  if (selectable && disabled) classes.push('creu-material--disabled');
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-selected={isSelected || undefined} {...rest}>
      {selectable ? (
        <HitArea
          onClick={toggle}
          pressed={isSelected}
          disabled={disabled}
          label={selectLabel ?? `Select ${name}`}
        />
      ) : null}
      <span className="creu-material__tile" aria-hidden="true">
        {icon ?? <IconFile />}
      </span>
      <span className="creu-material__text">
        <span className="creu-material__name" title={name}>
          {name}
        </span>
        {meta != null || typeLabel != null ? (
          <span className="creu-material__meta">
            {typeLabel != null ? <span className="creu-material__type">{typeLabel}</span> : null}
            {meta}
          </span>
        ) : null}
        {children}
      </span>
      {actions != null ? (
        <span className="creu-material__actions">{actions}</span>
      ) : defaultActions != null ? (
        <span className="creu-material__actions">{defaultActions}</span>
      ) : null}
      {selectable ? (
        <span className="creu-material__check" aria-hidden="true">
          <IconCheck size={10} />
        </span>
      ) : null}
    </div>
  );
});
