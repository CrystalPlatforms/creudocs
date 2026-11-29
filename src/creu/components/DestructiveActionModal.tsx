import { cloneElement, useEffect, useId, useRef, useState } from 'react';
import type { AriaAttributes, HTMLAttributes, MouseEventHandler, ReactElement, ReactNode } from 'react';
import { AlertDialog } from './AlertDialog';
import type { DialogSize } from './Dialog';
import { Input } from './Input';
import { useDelayedUnmount } from './overlay';
import './DestructiveActionModal.css';

/** Wyzwalacz: dowolny element klikalny (przycisk albo link) przyjmujący atrybuty ARIA. */
export type DestructiveActionTrigger = ReactElement<{
  onClick?: MouseEventHandler<HTMLElement>;
  'aria-haspopup'?: AriaAttributes['aria-haspopup'];
  'aria-expanded'?: AriaAttributes['aria-expanded'];
}>;

export interface DestructiveActionModalProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'open'> {
  /** Element, który otwiera okno po kliknięciu, np. <Button variant="destructive" />. */
  trigger?: DestructiveActionTrigger;
  /** Czy okno jest otwarte — tryb w pełni kontrolowany. Bez tego stan prowadzi komponent. */
  open?: boolean;
  /** Wywoływane po żądaniu zmiany stanu otwarcia (klik w wyzwalacz, Escape, Anuluj, potwierdzenie). */
  onOpenChange?: (open: boolean) => void;
  /** Tytuł okna. */
  title: ReactNode;
  /** Opis konsekwencji akcji. */
  body?: ReactNode;
  /** Etykieta przycisku potwierdzenia. Domyślnie "Delete". */
  confirmLabel?: string;
  /** Etykieta przycisku anulowania. Domyślnie "Cancel". */
  cancelLabel?: string;
  /** Wywoływane po potwierdzeniu; potem okno się zamyka. */
  onConfirm?: () => void;
  /** Tryb „wpisz, aby potwierdzić": potwierdzenie odblokowuje się po wpisaniu tej frazy
   *  (bez względu na wielkość liter i spacje na brzegach). */
  confirmPhrase?: string;
  /** Rozmiar okna. Domyślnie "sm". */
  size?: DialogSize;
}

const matchesPhrase = (typed: string, phrase: string): boolean =>
  typed.trim().toLowerCase() === phrase.trim().toLowerCase();

/**
 * Destructive Action Modal — okno potwierdzenia akcji krytycznej na bazie AlertDialog.
 * Bezpieczna akcja (Anuluj) dostaje fokus, Escape i Anuluj zamykają bez skutku, fokus wraca
 * na wyzwalacz. W trybie wpisania pole tekstowe prowadzi fokus, a potwierdzenie jest zablokowane,
 * dopóki wpisany tekst nie zgadza się z frazą.
 */
export function DestructiveActionModal({
  trigger,
  open,
  onOpenChange,
  title,
  body,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  confirmPhrase,
  size = 'sm',
  className,
  ...rest
}: DestructiveActionModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;
  const [typed, setTyped] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const requestOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  // Zmiana frazy albo zamknięcie okna czyści wpisany tekst.
  useEffect(() => {
    if (!isOpen) setTyped('');
  }, [isOpen, confirmPhrase]);

  // W trybie wpisania fokus idzie do pola — po AlertDialogzie, które stawia go na Anuluj
  // (efekty dzieci idą przed rodzicem), i dopiero, gdy panel jest w DOM.
  // Potwierdzenie jest wtedy zablokowane, więc to bezpieczny punkt startu.
  const mounted = useDelayedUnmount(isOpen);
  useEffect(() => {
    if (!isOpen || !mounted || confirmPhrase == null) return;
    inputRef.current?.focus();
  }, [isOpen, mounted, confirmPhrase]);

  const triggerNode = trigger
    ? cloneElement(trigger, {
        'aria-haspopup': 'dialog',
        'aria-expanded': isOpen,
        onClick: (event) => {
          trigger.props.onClick?.(event);
          if (!event.defaultPrevented) requestOpen(true);
        },
      })
    : null;

  return (
    <>
      {triggerNode}
      <AlertDialog
        open={isOpen}
        onClose={() => requestOpen(false)}
        onConfirm={onConfirm}
        title={title}
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        destructive
        confirmDisabled={confirmPhrase != null && !matchesPhrase(typed, confirmPhrase)}
        size={size}
        className={className}
        {...rest}
      >
        {body}
        {confirmPhrase != null ? (
          <span className="creu-destructive-action__confirm">
            <label className="creu-destructive-action__label" htmlFor={inputId}>
              Type <strong>{confirmPhrase}</strong> to confirm
            </label>
            <Input
              ref={inputRef}
              id={inputId}
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
          </span>
        ) : null}
      </AlertDialog>
    </>
  );
}
