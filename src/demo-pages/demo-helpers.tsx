import type { ReactNode } from 'react';

/** Standard Tabler icon sizing shared by the docs demos. */
export const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

/** Flex column whose children stretch to full width (demo control stacks). */
export const column = { flexDirection: 'column', alignItems: 'stretch' } as const;

/** Flex column aligned to the text start (typography and text demos). */
export const stack = { flexDirection: 'column', alignItems: 'flex-start' } as const;

/** Label above a demo element, as used across the layout demos. */
export function Labelled({ label, children, width }: { label: string; children: ReactNode; width?: number }) {
  return (
    <div style={{ width: width ?? '100%', maxWidth: '100%' }}>
      <p className="docs-hint" style={{ marginTop: 0, marginBottom: 8 }}>
        {label}
      </p>
      {children}
    </div>
  );
}
