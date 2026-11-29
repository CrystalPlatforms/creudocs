import { useState } from 'react';
import {
  IconLayoutDashboard,
  IconFileText,
  IconFolder,
  IconUsers,
  IconSettings,
} from '@tabler/icons-react';
import { NavigationMenu } from '../creu';
import type { NavMenuSection } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const sections: NavMenuSection[] = [
  {
    label: 'Workspace',
    items: [
      { value: 'dashboard', label: 'Dashboard', icon: <IconLayoutDashboard {...iconProps} /> },
      { value: 'documents', label: 'Documents', icon: <IconFileText {...iconProps} />, badge: 12 },
      { value: 'projects', label: 'Projects', icon: <IconFolder {...iconProps} /> },
      { value: 'team', label: 'Team', icon: <IconUsers {...iconProps} />, disabled: true },
    ],
  },
  {
    label: 'System',
    items: [
      { value: 'settings', label: 'Settings', icon: <IconSettings {...iconProps} /> },
    ],
  },
];

const navigationMenuCode = `import { IconLayoutDashboard, IconFileText } from '@tabler/icons-react';
import { NavigationMenu } from '@crystalplatforms/creu';

<NavigationMenu
  defaultActiveValue="dashboard"
  onSelect={(item) => console.log(item.value)}
  aria-label="Workspace"
  items={[
    { value: 'dashboard', label: 'Dashboard', icon: <IconLayoutDashboard size={16} stroke={1.75} /> },
    { value: 'documents', label: 'Documents', icon: <IconFileText size={16} stroke={1.75} />, badge: 12 },
    { value: 'projects', label: 'Projects' },
  ]}
/>`;

export default function NavigationMenuPage() {
  const [active, setActive] = useState('dashboard');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Navigation Menu</h1>
      </header>

      <section className="docs-section">
        <h2>Sections</h2>
        <div className="docs-canvas">
          <NavigationMenu
            sections={sections}
            activeValue={active}
            onSelect={(item) => setActive(item.value)}
            aria-label="Workspace"
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Flat items</h2>
        <div className="docs-canvas">
          <NavigationMenu
            items={sections[0].items}
            defaultActiveValue="documents"
            aria-label="Flat"
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Without icons</h2>
        <div className="docs-canvas">
          <NavigationMenu
            items={[
              { value: 'overview', label: 'Overview' },
              { value: 'components', label: 'Components', badge: 87 },
              { value: 'tokens', label: 'Tokens' },
              { value: 'changelog', label: 'Changelog' },
            ]}
            defaultActiveValue="components"
            aria-label="Docs"
          />
        </div>
      </section>
      <DocsCodeBlock code={navigationMenuCode} />
    </article>
  );
}
