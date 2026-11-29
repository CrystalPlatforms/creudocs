// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { cloneElement, forwardRef, isValidElement } from 'react';
import type { AriaAttributes, CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { toLength } from './space';
import './AppShell.css';

export type AppShellSidebarSide = 'left' | 'right';

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** Top bar — usually AppBar (its <header> is the banner landmark) or a custom <header>. */
  header?: ReactNode;
  /** Side column — usually Sidebar (own <aside> and <nav>) or a custom <nav> / <aside>. */
  sidebar?: ReactNode;
  /** Side of the side column. Defaults to "left". */
  sidebarSide?: AppShellSidebarSide;
  /** Side column width in px; never narrower than the Sidebar itself. Defaults to 240. */
  sidebarWidth?: number | string;
  /** Top bar name (aria-label) — applied to the slot element. */
  headerLabel?: string;
  /** Side navigation name (aria-label) — applied to the slot element. */
  sidebarLabel?: string;
  /** Content area name (aria-label). */
  mainLabel?: string;
  /** Content area element. Defaults to "main"; use "div" when the shell is nested inside another <main>. */
  mainAs?: ElementType;
  /** Page content. */
  children?: ReactNode;
}

/** Adds an aria-label to the slot element if it is a React element (AppBar and Sidebar accept it via rest). */
const withLabel = (node: ReactNode, label?: string): ReactNode =>
  label && isValidElement<AriaAttributes>(node) ? cloneElement(node, { 'aria-label': label }) : node;

/**
 * App Shell — page skeleton: top bar, side column, and a scrollable content area.
 * The layout is driven by CSS grid, so the slots are optional and every combination makes sense.
 * Below 680 px of shell width, the side column moves above the content as a horizontal
 * band (Sidebar) or a plain block — no overlay and no JS, so nothing overflows horizontally.
 */
export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(function AppShell(
  {
    header,
    sidebar,
    sidebarSide = 'left',
    sidebarWidth = 240,
    headerLabel,
    sidebarLabel,
    mainLabel,
    mainAs,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  // Tag unions don't type cleanly with a single ref — cast, as in Item and Typography.
  const Main = (mainAs ?? 'main') as ElementType;

  const classes = ['creu-app-shell', `creu-app-shell--side-${sidebarSide}`];
  if (header == null) classes.push('creu-app-shell--no-header');
  if (sidebar == null) classes.push('creu-app-shell--no-sidebar');
  if (className) classes.push(className);

  const shellStyle = {
    '--creu-app-shell__sidebar-width': toLength(sidebarWidth),
    ...style,
  } as CSSProperties;

  return (
    <div ref={ref} className={classes.join(' ')} style={shellStyle} {...rest}>
      {/* The grid lives in its own element: the container query checks the parent container
          (this div), and an element cannot query its own width. */}
      <div className="creu-app-shell__frame">
        {header != null ? <div className="creu-app-shell__header">{withLabel(header, headerLabel)}</div> : null}
        {sidebar != null ? <div className="creu-app-shell__sidebar">{withLabel(sidebar, sidebarLabel)}</div> : null}
        <Main className="creu-app-shell__main" aria-label={mainLabel} tabIndex={-1}>
          {children}
        </Main>
      </div>
    </div>
  );
});
