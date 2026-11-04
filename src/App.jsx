import { useEffect, useState } from 'react';
import { IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand } from '@tabler/icons-react';
import BranchedMenu from './components/BranchedMenu.jsx';
import BlurLens from './components/BlurLens.jsx';
import { componentPages, getGroupIndex, menuItems } from './data/catalog.js';
import ButtonPage from './demo-pages/ButtonPage';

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
          <button
            className="sidebar-toggle"
            type="button"
            aria-expanded={!sidebarCollapsed}
            aria-controls="sidebar-navigation"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setSidebarCollapsed((current) => !current)}
          >
            {sidebarCollapsed ? (
              <IconLayoutSidebarLeftExpand size={18} stroke={1.6} />
            ) : (
              <IconLayoutSidebarLeftCollapse size={18} stroke={1.6} />
            )}
          </button>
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
        <button
          className="theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="3.5" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" />
            </svg>
          )}
        </button>
        {activeValue === 'introduction' ? (
          <div className="introduction-logo">
            <BlurLens src={logoSrc} alt="Creu" blur={50} lensSize={0.3} />
          </div>
        ) : activeValue === 'button' ? (
          <ButtonPage />
        ) : (
          <p className="not-built">Not built yet.</p>
        )}
      </main>
    </div>
  );
}
