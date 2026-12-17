import { lazy, Suspense, useEffect, useState } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';
import { IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand } from '@tabler/icons-react';
import BranchedMenu from './components/BranchedMenu';
import DocsSearch from './components/DocsSearch';
import { MoonIcon, SunIcon } from './components/ThemeIcons';

import { componentPages } from './data/catalog';
import { docsNavItems, resolveRouteValue, routeValueByPath } from './data/docsNav';
import { IconButton, useCreuTheme } from './creu';
import ChangelogPage from './docs-pages/ChangelogPage';
import IntroductionPage from './docs-pages/IntroductionPage';
import LicensePage from './docs-pages/LicensePage';
import ThemingPage from './docs-pages/ThemingPage';
import LandingPage from './landing/LandingPage';

type Route = { view: 'docs' | 'landing'; value: string };

// Bookmarks from the hash-routing era: #/docs, #/introduction, #/components/x
// and the bare #/ home link. Converted to real paths before the first route
// read, so the SPA itself never has to look at the hash again.
const LEGACY_HASH = /^#\/(docs|introduction|components\/.+)$/;

const legacyHashTarget = (hash: string): string | null => {
  const match = hash.match(LEGACY_HASH);
  if (!match) return null;
  return match[1] === 'introduction' || match[1] === 'docs' ? '/docs' : `/${match[1]}`;
};

if (typeof window !== 'undefined') {
  const bootPath = legacyHashTarget(window.location.hash);
  if (bootPath) {
    window.history.replaceState({}, '', bootPath);
  } else if (window.location.hash === '#' || window.location.hash === '#/') {
    window.history.replaceState({}, '', '/');
  }
}

// Routing: landing owns "/" and every unknown path, the docs shell covers the
// guide pages (/docs, /theming, /changelog, /license) and one component per
// /components/<slug>.
const readRoute = (): Route => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const guideValue = routeValueByPath[path];
  if (guideValue) {
    return { view: 'docs', value: guideValue };
  }
  const componentRoute = path.match(/^\/components\/(.+)$/);
  if (componentRoute && componentPages[componentRoute[1]]) {
    return { view: 'docs', value: componentRoute[1] };
  }
  return { view: 'landing', value: '' };
};

// Slug -> demo page, the rendering side of data/catalog.ts. Each entry lazy-loads,
// so the docs shell doesn't ship all 126 pages up front (each becomes its own chunk).
const demoPages: Record<string, LazyExoticComponent<ComponentType>> = {
  'button': lazy(() => import('./demo-pages/ButtonPage')),
  'icon-button': lazy(() => import('./demo-pages/IconButtonPage')),
  'link': lazy(() => import('./demo-pages/LinkPage')),
  'button-group': lazy(() => import('./demo-pages/ButtonGroupPage')),
  'split-button': lazy(() => import('./demo-pages/SplitButtonPage')),
  'dropdown-menu': lazy(() => import('./demo-pages/DropdownMenuPage')),
  'floating-action-button': lazy(() => import('./demo-pages/FloatingActionButtonPage')),
  'toggle': lazy(() => import('./demo-pages/TogglePage')),
  'toggle-group': lazy(() => import('./demo-pages/ToggleGroupPage')),
  'badge': lazy(() => import('./demo-pages/BadgePage')),
  'chip': lazy(() => import('./demo-pages/ChipPage')),
  'pill': lazy(() => import('./demo-pages/PillPage')),
  'status-dot': lazy(() => import('./demo-pages/StatusDotPage')),
  'marker': lazy(() => import('./demo-pages/MarkerPage')),
  'icons': lazy(() => import('./demo-pages/IconsPage')),
  'typography': lazy(() => import('./demo-pages/TypographyPage')),
  'heading': lazy(() => import('./demo-pages/HeadingPage')),
  'text': lazy(() => import('./demo-pages/TextPage')),
  'label': lazy(() => import('./demo-pages/LabelPage')),
  'description': lazy(() => import('./demo-pages/DescriptionPage')),
  'separator-divider': lazy(() => import('./demo-pages/SeparatorPage')),
  'kbd-keyboard-input': lazy(() => import('./demo-pages/KbdPage')),
  'code-block': lazy(() => import('./demo-pages/CodeBlockPage')),
  'snippet': lazy(() => import('./demo-pages/SnippetPage')),
  'copy-button': lazy(() => import('./demo-pages/CopyButtonPage')),
  'book': lazy(() => import('./demo-pages/BookPage')),
  'note': lazy(() => import('./demo-pages/NotePage')),
  'show-more': lazy(() => import('./demo-pages/ShowMorePage')),
  'middle-truncate': lazy(() => import('./demo-pages/MiddleTruncatePage')),
  'relative-time': lazy(() => import('./demo-pages/RelativeTimePage')),
  'form': lazy(() => import('./demo-pages/FormPage')),
  'form-field': lazy(() => import('./demo-pages/FormFieldPage')),
  'input-text-field': lazy(() => import('./demo-pages/InputPage')),
  'input-group': lazy(() => import('./demo-pages/InputGroupPage')),
  'textarea': lazy(() => import('./demo-pages/TextareaPage')),
  'number-field': lazy(() => import('./demo-pages/NumberFieldPage')),
  'search-field': lazy(() => import('./demo-pages/SearchFieldPage')),
  'checkbox': lazy(() => import('./demo-pages/CheckboxPage')),
  'radio-group': lazy(() => import('./demo-pages/RadioGroupPage')),
  'switch': lazy(() => import('./demo-pages/SwitchPage')),
  'select': lazy(() => import('./demo-pages/SelectPage')),
  'native-select': lazy(() => import('./demo-pages/NativeSelectPage')),
  'combobox': lazy(() => import('./demo-pages/ComboboxPage')),
  'autocomplete': lazy(() => import('./demo-pages/AutocompletePage')),
  'multi-select': lazy(() => import('./demo-pages/MultiSelectPage')),
  'slider': lazy(() => import('./demo-pages/SliderPage')),
  'rating': lazy(() => import('./demo-pages/RatingPage')),
  'choicebox': lazy(() => import('./demo-pages/ChoiceboxPage')),
  'input-otp': lazy(() => import('./demo-pages/InputOTPPage')),
  'calendar': lazy(() => import('./demo-pages/CalendarPage')),
  'date-picker': lazy(() => import('./demo-pages/DatePickerPage')),
  'date-range-picker': lazy(() => import('./demo-pages/DateRangePickerPage')),
  'time-picker': lazy(() => import('./demo-pages/TimePickerPage')),
  'date-time-picker': lazy(() => import('./demo-pages/DateTimePickerPage')),
  'file-upload': lazy(() => import('./demo-pages/FileUploadPage')),
  'attachment': lazy(() => import('./demo-pages/AttachmentPage')),
  'sidebar': lazy(() => import('./demo-pages/SidebarPage')),
  'app-bar-header': lazy(() => import('./demo-pages/AppBarPage')),
  'navigation-menu': lazy(() => import('./demo-pages/NavigationMenuPage')),
  'breadcrumbs': lazy(() => import('./demo-pages/BreadcrumbsPage')),
  'tabs': lazy(() => import('./demo-pages/TabsPage')),
  'pagination': lazy(() => import('./demo-pages/PaginationPage')),
  'stepper': lazy(() => import('./demo-pages/StepperPage')),
  'bottom-navigation': lazy(() => import('./demo-pages/BottomNavigationPage')),
  'menu': lazy(() => import('./demo-pages/MenuPage')),
  'menubar': lazy(() => import('./demo-pages/MenubarPage')),
  'context-menu': lazy(() => import('./demo-pages/ContextMenuPage')),
  'command-menu-palette': lazy(() => import('./demo-pages/CommandMenuPage')),
  'tree-view': lazy(() => import('./demo-pages/TreeViewPage')),
  'speed-dial': lazy(() => import('./demo-pages/SpeedDialPage')),
  'dialog-modal': lazy(() => import('./demo-pages/DialogPage')),
  'alert-dialog': lazy(() => import('./demo-pages/AlertDialogPage')),
  'drawer': lazy(() => import('./demo-pages/DrawerPage')),
  'sheet': lazy(() => import('./demo-pages/SheetPage')),
  'popover': lazy(() => import('./demo-pages/PopoverPage')),
  'tooltip': lazy(() => import('./demo-pages/TooltipPage')),
  'hover-card': lazy(() => import('./demo-pages/HoverCardPage')),
  'context-card': lazy(() => import('./demo-pages/ContextCardPage')),
  'backdrop': lazy(() => import('./demo-pages/BackdropPage')),
  'alert': lazy(() => import('./demo-pages/AlertPage')),
  'banner': lazy(() => import('./demo-pages/BannerPage')),
  'toast-snackbar': lazy(() => import('./demo-pages/ToastPage')),
  'progress': lazy(() => import('./demo-pages/ProgressPage')),
  'circular-progress': lazy(() => import('./demo-pages/CircularProgressPage')),
  'gauge-meter': lazy(() => import('./demo-pages/GaugeMeterPage')),
  'loader': lazy(() => import('./demo-pages/LoaderPage')),
  'loading-dots': lazy(() => import('./demo-pages/LoadingDotsPage')),
  'skeleton': lazy(() => import('./demo-pages/SkeletonPage')),
  'empty-state': lazy(() => import('./demo-pages/EmptyStatePage')),
  'empty-field': lazy(() => import('./demo-pages/EmptyFieldPage')),
  'error-state': lazy(() => import('./demo-pages/ErrorStatePage')),
  'feedback': lazy(() => import('./demo-pages/FeedbackPage')),
  'message': lazy(() => import('./demo-pages/MessagePage')),
  'bubble': lazy(() => import('./demo-pages/BubblePage')),
  'trace': lazy(() => import('./demo-pages/TracePage')),
  'questionnaire': lazy(() => import('./demo-pages/QuestionnairePage')),
  'avatar': lazy(() => import('./demo-pages/AvatarPage')),
  'card': lazy(() => import('./demo-pages/CardPage')),
  'item': lazy(() => import('./demo-pages/ItemPage')),
  'list': lazy(() => import('./demo-pages/ListPage')),
  'table-data-table': lazy(() => import('./demo-pages/TablePage')),
  'data-grid': lazy(() => import('./demo-pages/DataGridPage')),
  'chart': lazy(() => import('./demo-pages/ChartPage')),
  'timeline': lazy(() => import('./demo-pages/TimelinePage')),
  'accordion': lazy(() => import('./demo-pages/AccordionPage')),
  'collapsible': lazy(() => import('./demo-pages/CollapsiblePage')),
  'carousel': lazy(() => import('./demo-pages/CarouselPage')),
  'scroller-scroll-area': lazy(() => import('./demo-pages/ScrollerPage')),
  'resizable-panels': lazy(() => import('./demo-pages/ResizablePanelsPage')),
  'aspect-ratio': lazy(() => import('./demo-pages/AspectRatioPage')),
  'image-list': lazy(() => import('./demo-pages/ImageListPage')),
  'image': lazy(() => import('./demo-pages/ImagePage')),
  'browser-preview': lazy(() => import('./demo-pages/BrowserPreviewPage')),
  'phone-preview': lazy(() => import('./demo-pages/PhonePreviewPage')),
  'project-banner': lazy(() => import('./demo-pages/ProjectBannerPage')),
  'entity': lazy(() => import('./demo-pages/EntityPage')),
  'material': lazy(() => import('./demo-pages/MaterialPage')),
  'box': lazy(() => import('./demo-pages/BoxPage')),
  'container': lazy(() => import('./demo-pages/ContainerPage')),
  'grid': lazy(() => import('./demo-pages/GridPage')),
  'stack': lazy(() => import('./demo-pages/StackPage')),
  'masonry': lazy(() => import('./demo-pages/MasonryPage')),
  'stat-card': lazy(() => import('./demo-pages/StatCardPage')),
  'app-shell': lazy(() => import('./demo-pages/AppShellPage')),
  'destructive-action-modal': lazy(() => import('./demo-pages/DestructiveActionModalPage')),
};

// Theme Switcher's demo needs the docs shell's live theme state, so it sits
// outside the slug map but is lazy like the rest.
const ThemeSwitcherPage = lazy(() => import('./demo-pages/ThemeSwitcherPage'));

export default function App() {
  const [route, setRoute] = useState(readRoute);
  // useCreuTheme owns the mode (persisted in localStorage under creudocs-theme);
  // the corner toggle and the Theme Switcher demo both read the same truth.
  const { mode: themeMode, resolvedTheme: theme, setMode: setThemeMode } = useCreuTheme({
    storageKey: 'creudocs-theme',
    defaultValue: 'dark',
  });
  const logoSrc = theme === 'dark' ? '/logo-trans.png' : '/logo-light-trans.png';
  // The sidebar brand shows the square mark only — the stacked wordmark logo
  // cannot survive a 160x64 box without an ugly crop.
  const iconSrc = theme === 'dark' ? '/icon-trans.png' : '/icon-light-trans.png';
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute());
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#121212' : '#ffffff',
    );
  }, [theme]);

  // One pushState path for everything: the sidebar callback and the link
  // interceptor below. Back/forward arrives as popstate and just re-reads the URL.
  const navigateToPath = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      window.scrollTo(0, 0);
    }
    setRoute(readRoute());
  };

  const navigate = (value: string) => {
    navigateToPath(resolveRouteValue(value));
  };

  useEffect(() => {
    // Same-origin links ("/...") navigate client-side: capture phase, one
    // document-level listener. Modified clicks, other targets and downloads
    // keep the browser default, so new tabs and middle-click stay real.
    const intercept = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor || event.defaultPrevented) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || anchor.hasAttribute('download')) return;
      if (anchor.target && anchor.target !== '_self') return;
      event.preventDefault();
      navigateToPath(href);
    };
    document.addEventListener('click', intercept, true);
    return () => document.removeEventListener('click', intercept, true);
  }, []);

  // Landing renders without the docs shell (its own full-width layout); the
  // theme is shared, because useCreuTheme lives here in App.
  if (route.view === 'landing') {
    return <LandingPage theme={theme} logoSrc={logoSrc} onToggleTheme={() => setThemeMode(theme === 'dark' ? 'light' : 'dark')} />;
  }

  const activeValue = route.value;
  // Section index inside docsNavItems: Introduction is a leaf on top (it lights
  // up as the active page), Resources holds the other guide pages, the catalog
  // groups follow; when nothing matches, Basics is the section to open.
  const activeGroup = docsNavItems.findIndex((item) =>
    item.children?.some((child) => child.value === activeValue),
  );
  const basicsGroup = docsNavItems.findIndex((item) => item.label === 'Basics');
  const defaultOpen = activeGroup >= 0 ? activeGroup : basicsGroup;
  const menuColors = theme === 'dark'
    ? { color: '#f5f5f5', accentColor: '#f5f5f5', lineColor: '#3f3f46' }
    : { color: '#27272a', accentColor: '#4f5fbf', lineColor: '#d4d4d8' };
  const Page = demoPages[activeValue];

  return (
    <div className={sidebarCollapsed ? 'app-shell app-shell--collapsed' : 'app-shell'}>
      <aside className={sidebarCollapsed ? 'sidebar sidebar--collapsed' : 'sidebar'}>
        <div className="sidebar__header">
          <a className="sidebar__brand" href="/docs" aria-label="CreuDocs documentation">
            <img src={iconSrc} alt="Creu" />
          </a>
          <IconButton
            size="sm"
            label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!sidebarCollapsed}
            aria-controls="sidebar-navigation"
            onClick={() => setSidebarCollapsed((current) => !current)}
          >
            {sidebarCollapsed ? (
              <IconLayoutSidebarLeftExpand key="expand" size={16} stroke={1.6} />
            ) : (
              <IconLayoutSidebarLeftCollapse key="collapse" size={16} stroke={1.6} />
            )}
          </IconButton>
        </div>
        <div className="sidebar__navigation" id="sidebar-navigation">
          <BranchedMenu
            items={docsNavItems}
            activeValue={activeValue}
            defaultOpen={defaultOpen}
            onSelect={navigate}
            {...menuColors}
          />
        </div>
      </aside>

      <main className="main-content main-content--docs">
        <div className="docs-actions">
          <DocsSearch onNavigate={navigateToPath} />
          <IconButton
            className="theme-toggle"
            label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={() => setThemeMode(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <SunIcon key="sun" /> : <MoonIcon key="moon" />}
          </IconButton>
        </div>
        {/* Demo pages lazy-load per slug; the shell stays mounted, so the empty
            fallback causes no layout shift while a chunk streams in. */}
        <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
          {activeValue === 'introduction' ? (
            <IntroductionPage logoSrc={logoSrc} />
          ) : activeValue === 'theming' ? (
            <ThemingPage mode={themeMode} resolvedTheme={theme} onModeChange={setThemeMode} />
          ) : activeValue === 'changelog' ? (
            <ChangelogPage />
          ) : activeValue === 'license' ? (
            <LicensePage />
          ) : activeValue === 'theme-switcher' ? (
            <ThemeSwitcherPage mode={themeMode} resolvedTheme={theme} onModeChange={setThemeMode} />
          ) : Page ? (
            <Page />
          ) : (
            <p className="not-built">Not built yet.</p>
          )}
        </Suspense>
      </main>
    </div>
  );
}
