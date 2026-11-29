import { cloneElement, forwardRef, isValidElement } from 'react';
import type { AriaAttributes, CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { toLength } from './space';
import './AppShell.css';

export type AppShellSidebarSide = 'left' | 'right';

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** Pasek górny — zwykle AppBar (jego <header> to landmark banner) albo własny <header>. */
  header?: ReactNode;
  /** Kolumna boczna — zwykle Sidebar (własny <aside> i <nav>) albo własny <nav> / <aside>. */
  sidebar?: ReactNode;
  /** Strona kolumny bocznej. Domyślnie "left". */
  sidebarSide?: AppShellSidebarSide;
  /** Szerokość kolumny bocznej w px; nie węższa niż szerokość samego Sidebara. Domyślnie 240. */
  sidebarWidth?: number | string;
  /** Nazwa paska górnego (aria-label) — dokładana do elementu slotu. */
  headerLabel?: string;
  /** Nazwa nawigacji bocznej (aria-label) — dokładana do elementu slotu. */
  sidebarLabel?: string;
  /** Nazwa obszaru treści (aria-label). */
  mainLabel?: string;
  /** Element obszaru treści. Domyślnie "main"; użyj "div", gdy powłoka jest osadzona w cudzym <main>. */
  mainAs?: ElementType;
  /** Treść strony. */
  children?: ReactNode;
}

/** Dokłada aria-label do elementu slotu, jeśli jest elementem React (AppBar i Sidebar przyjmują go w rest). */
const withLabel = (node: ReactNode, label?: string): ReactNode =>
  label && isValidElement<AriaAttributes>(node) ? cloneElement(node, { 'aria-label': label }) : node;

/**
 * App Shell — szkielet strony: pasek górny, kolumna boczna i przewijany obszar treści.
 * Układ prowadzi CSS grid, więc sloty są opcjonalne i każda kombinacja ma sens.
 * Poniżej 680 px szerokości powłoki kolumna boczna przechodzi nad treść jako poziomy
 * pas (Sidebar) albo zwykły blok — bez nakładki i bez JS, więc nic nie wychodzi w poziomie.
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
  // Unia tagów nie typuje się prosto z jednym refem — rzutowanie jak w Item i Typography.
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
      {/* Siatka siedzi we własnym elemencie: zapytanie kontenerowe sprawdza kontener-rodzica
          (ten div), a element nie może pytać o własną szerokość. */}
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
