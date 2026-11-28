import { forwardRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { HitArea } from './hitarea';
import { IconCheck, IconDownload, IconExternalLink, IconFile, IconX } from './icons';
import './Material.css';

export type MaterialOrientation = 'horizontal' | 'vertical';

export interface MaterialProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Nazwa pliku lub dokumentu. */
  name: string;
  /** Meta pod nazwą, np. typ, rozmiar i data. */
  meta?: ReactNode;
  /** Ikona typu — domyślnie dokument. */
  icon?: ReactNode;
  /** Krótka etykieta typu przy meta, np. "PDF". */
  typeLabel?: string;
  /** Układ: wiersz albo kafelek. Domyślnie "horizontal". */
  orientation?: MaterialOrientation;
  /** Otwiera — pokazuje przycisk i wywołuje go po kliknięciu. */
  onOpen?: () => void;
  /** Pobiera — pokazuje przycisk i wywołuje go po kliknięciu. */
  onDownload?: () => void;
  /** Usuwa — pokazuje krzyżyk i wywołuje go po kliknięciu. */
  onRemove?: () => void;
  /** Etykieta przycisku otwarcia. Domyślnie "Open". */
  openLabel?: string;
  /** Etykieta przycisku pobrania. Domyślnie "Download". */
  downloadLabel?: string;
  /** Etykieta krzyżyka. Domyślnie "Remove". */
  removeLabel?: string;
  /** Własne akcje zamiast open / download / remove. */
  actions?: ReactNode;
  /** Stan zaznaczenia — tryb kontrolowany (klik w kartę przełącza). */
  selected?: boolean;
  /** Stan początkowy — tryb niekontrolowany. */
  defaultSelected?: boolean;
  /** Wywoływane po zmianie zaznaczenia. */
  onSelectedChange?: (selected: boolean) => void;
  /** Dostępna nazwa klikalnego obszaru. Domyślnie "Select {name}". */
  selectLabel?: string;
  /** Wyłącza kartę. */
  disabled?: boolean;
}

/**
 * Material — karta pliku lub dokumentu: kaflik z ikoną typu, nazwa, meta
 * i akcje open / download / remove. Selekcjonowalna: klik w kartę przełącza
 * stan (aria-pressed), a w rogu pojawia się znacznik wyboru.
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
