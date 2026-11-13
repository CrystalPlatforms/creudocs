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

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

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
    </article>
  );
}
