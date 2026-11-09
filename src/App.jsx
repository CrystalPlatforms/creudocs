import { useEffect, useState } from 'react';
import { IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand } from '@tabler/icons-react';
import BranchedMenu from './components/BranchedMenu.jsx';
import BlurLens from './components/BlurLens.jsx';
import { MoonIcon, SunIcon } from './components/ThemeIcons';
import { componentPages, getGroupIndex, menuItems } from './data/catalog.js';
import { IconButton } from './creu';
import ButtonPage from './demo-pages/ButtonPage';
import IconButtonPage from './demo-pages/IconButtonPage';
import LinkPage from './demo-pages/LinkPage';
import ButtonGroupPage from './demo-pages/ButtonGroupPage';
import SplitButtonPage from './demo-pages/SplitButtonPage';
import DropdownMenuPage from './demo-pages/DropdownMenuPage';
import FloatingActionButtonPage from './demo-pages/FloatingActionButtonPage';
import TogglePage from './demo-pages/TogglePage';
import ToggleGroupPage from './demo-pages/ToggleGroupPage';
import BadgePage from './demo-pages/BadgePage';
import ChipPage from './demo-pages/ChipPage';
import PillPage from './demo-pages/PillPage';
import StatusDotPage from './demo-pages/StatusDotPage';
import MarkerPage from './demo-pages/MarkerPage';
import IconsPage from './demo-pages/IconsPage';
import TypographyPage from './demo-pages/TypographyPage';
import HeadingPage from './demo-pages/HeadingPage';
import TextPage from './demo-pages/TextPage';
import LabelPage from './demo-pages/LabelPage';
import DescriptionPage from './demo-pages/DescriptionPage';
import SeparatorPage from './demo-pages/SeparatorPage';
import KbdPage from './demo-pages/KbdPage';
import CodeBlockPage from './demo-pages/CodeBlockPage';
import SnippetPage from './demo-pages/SnippetPage';
import CopyButtonPage from './demo-pages/CopyButtonPage';
import BookPage from './demo-pages/BookPage';
import NotePage from './demo-pages/NotePage';
import ShowMorePage from './demo-pages/ShowMorePage';
import MiddleTruncatePage from './demo-pages/MiddleTruncatePage';
import RelativeTimePage from './demo-pages/RelativeTimePage';

const readTheme = () => {
  try {
    return localStorage.getItem('creudocs-theme') || 'dark';
  } catch {
    return 'dark';
  }
};

const readRoute = () => {
  const route = window.location.hash.replace(/^#\/?/, '');
  const componentRoute = route.startsWith('components/') ? route.slice('components/'.length) : '';
  return componentPages[componentRoute] ? componentRoute : 'introduction';
};

export default function App() {
  const [activeValue, setActiveValue] = useState(readRoute);
  const [theme, setTheme] = useState(readTheme);
  const logoSrc = theme === 'dark' ? '/logo-trans.png' : '/logo-light-trans.png';
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const syncRoute = () => setActiveValue(readRoute());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#121212' : '#ffffff',
    );
    try {
      localStorage.setItem('creudocs-theme', theme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  }, [theme]);

  const navigate = (value) => {
    window.location.hash = value === 'introduction' ? '/' : `/components/${value}`;
  };

  const activeGroup = getGroupIndex(activeValue);
  const defaultOpen = activeGroup >= 0 ? activeGroup : 1;
  const menuColors = theme === 'dark'
    ? { color: '#f5f5f5', accentColor: '#f5f5f5', lineColor: '#3f3f46' }
    : { color: '#27272a', accentColor: '#4f5fbf', lineColor: '#d4d4d8' };

  return (
    <div className={sidebarCollapsed ? 'app-shell app-shell--collapsed' : 'app-shell'}>
      <aside className={sidebarCollapsed ? 'sidebar sidebar--collapsed' : 'sidebar'}>
        <div className="sidebar__header">
          <a className="sidebar__brand" href="#/" aria-label="CreuDocs">
            <img src={logoSrc} alt="Creu" />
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
            items={menuItems}
            activeValue={activeValue}
            defaultOpen={defaultOpen}
            onSelect={navigate}
            {...menuColors}
          />
        </div>
      </aside>

      <main className={activeValue === 'introduction' ? 'main-content' : 'main-content main-content--docs'}>
        <IconButton
          className="theme-toggle"
          label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? <SunIcon key="sun" /> : <MoonIcon key="moon" />}
        </IconButton>
        {activeValue === 'introduction' ? (
          <div className="introduction-logo">
            <BlurLens src={logoSrc} alt="Creu" blur={50} lensSize={0.3} />
          </div>
        ) : activeValue === 'button' ? (
          <ButtonPage />
        ) : activeValue === 'icon-button' ? (
          <IconButtonPage />
        ) : activeValue === 'link' ? (
          <LinkPage />
        ) : activeValue === 'button-group' ? (
          <ButtonGroupPage />
        ) : activeValue === 'split-button' ? (
          <SplitButtonPage />
        ) : activeValue === 'dropdown-menu' ? (
          <DropdownMenuPage />
        ) : activeValue === 'floating-action-button' ? (
          <FloatingActionButtonPage />
        ) : activeValue === 'toggle' ? (
          <TogglePage />
        ) : activeValue === 'toggle-group' ? (
          <ToggleGroupPage />
        ) : activeValue === 'badge' ? (
          <BadgePage />
        ) : activeValue === 'chip' ? (
          <ChipPage />
        ) : activeValue === 'pill' ? (
          <PillPage />
        ) : activeValue === 'status-dot' ? (
          <StatusDotPage />
        ) : activeValue === 'marker' ? (
          <MarkerPage />
        ) : activeValue === 'icons' ? (
          <IconsPage />
        ) : activeValue === 'typography' ? (
          <TypographyPage />
        ) : activeValue === 'heading' ? (
          <HeadingPage />
        ) : activeValue === 'text' ? (
          <TextPage />
        ) : activeValue === 'label' ? (
          <LabelPage />
        ) : activeValue === 'description' ? (
          <DescriptionPage />
        ) : activeValue === 'separator-divider' ? (
          <SeparatorPage />
        ) : activeValue === 'kbd-keyboard-input' ? (
          <KbdPage />
        ) : activeValue === 'code-block' ? (
          <CodeBlockPage />
        ) : activeValue === 'snippet' ? (
          <SnippetPage />
        ) : activeValue === 'copy-button' ? (
          <CopyButtonPage />
        ) : activeValue === 'book' ? (
          <BookPage />
        ) : activeValue === 'note' ? (
          <NotePage />
        ) : activeValue === 'show-more' ? (
          <ShowMorePage />
        ) : activeValue === 'middle-truncate' ? (
          <MiddleTruncatePage />
        ) : activeValue === 'relative-time' ? (
          <RelativeTimePage />
        ) : (
          <p className="not-built">Not built yet.</p>
        )}
      </main>
    </div>
  );
}
