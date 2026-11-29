import { useState } from 'react';
import {
  IconHome,
  IconSearch,
  IconPlus,
  IconHeart,
  IconUser,
} from '@tabler/icons-react';
import { BottomNavigation } from '../creu';
import type { BottomNavItem } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { size: 20, stroke: 1.75, 'aria-hidden': true } as const;

const items: BottomNavItem[] = [
  { value: 'home', label: 'Home', icon: <IconHome {...iconProps} /> },
  { value: 'discover', label: 'Discover', icon: <IconSearch {...iconProps} /> },
  { value: 'create', label: 'Create', icon: <IconPlus {...iconProps} /> },
  { value: 'saved', label: 'Saved', icon: <IconHeart {...iconProps} />, badge: 3 },
  { value: 'profile', label: 'Profile', icon: <IconUser {...iconProps} /> },
];

const disabledItems: BottomNavItem[] = [
  { value: 'home', label: 'Home', icon: <IconHome {...iconProps} /> },
  { value: 'discover', label: 'Discover', icon: <IconSearch {...iconProps} />, disabled: true },
  { value: 'profile', label: 'Profile', icon: <IconUser {...iconProps} /> },
];

const bottomNavigationCode = `import { IconHome, IconSearch, IconPlus, IconHeart, IconUser } from '@tabler/icons-react';
import { BottomNavigation } from '@crystalplatforms/creu';

<BottomNavigation
  defaultValue="home"
  onChange={(value) => console.log(value)}
  aria-label="App"
  items={[
    { value: 'home', label: 'Home', icon: <IconHome size={20} stroke={1.75} /> },
    { value: 'discover', label: 'Discover', icon: <IconSearch size={20} stroke={1.75} /> },
    { value: 'create', label: 'Create', icon: <IconPlus size={20} stroke={1.75} /> },
    { value: 'saved', label: 'Saved', icon: <IconHeart size={20} stroke={1.75} />, badge: 3 },
    { value: 'profile', label: 'Profile', icon: <IconUser size={20} stroke={1.75} /> },
  ]}
/>`;

export default function BottomNavigationPage() {
  const [value, setValue] = useState('home');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Bottom Navigation</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <BottomNavigation items={items} value={value} onChange={setValue} aria-label="App" />
        </div>
      </section>

      <section className="docs-section">
        <h2>In a phone frame</h2>
        <div className="docs-canvas">
          <div style={{ width: 280, border: '1px solid var(--creu-border)', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--creu-fg-muted)', fontSize: 13 }}>
              Content area
            </div>
            <BottomNavigation items={items} defaultValue="create" aria-label="Phone app" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled item</h2>
        <div className="docs-canvas">
          <BottomNavigation items={disabledItems} defaultValue="home" aria-label="App disabled" />
        </div>
      </section>
      <DocsCodeBlock code={bottomNavigationCode} />
    </article>
  );
}
