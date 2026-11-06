import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import './CollapsibleSection.css';

interface CollapsibleSectionProps {
  /** Duży nagłówek części. */
  title: string;
  /** Treść zwijana pod nagłówkiem. */
  children: ReactNode;
  /** Stan początkowy. Domyślnie rozwinięta. */
  defaultOpen?: boolean;
}

/** Duży, zwijany nagłówek części strony dokumentacji. */
export default function CollapsibleSection({ title, children, defaultOpen = true }: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();

  return (
    <section className="docs-collapse">
      <button
        type="button"
        className="docs-collapse__toggle"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((current) => !current)}
      >
        <IconChevronDown size={22} stroke={2} aria-hidden="true" />
        <h2 className="docs-collapse__title">{title}</h2>
      </button>
      {open ? (
        <div id={bodyId} className="docs-collapse__body">
          {children}
        </div>
      ) : null}
    </section>
  );
}
