import { useState } from 'react';
import {
  IconLayoutDashboard,
  IconFileText,
  IconFolder,
  IconUsers,
  IconSettings,
  IconHelpCircle,
} from '@tabler/icons-react';
import { Sidebar } from '../creu';
import type { SidebarSection } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const sections: SidebarSection[] = [
  {
    label: 'Platform',
    items: [
      { value: 'dashboard', label: 'Dashboard', icon: <IconLayoutDashboard {...iconProps} /> },
      { value: 'documents', label: 'Documents', icon: <IconFileText {...iconProps} />, badge: 12 },
      { value: 'projects', label: 'Projects', icon: <IconFolder {...iconProps} /> },
      { value: 'team', label: 'Team', icon: <IconUsers {...iconProps} />, disabled: true },
    ],
  },
  {
    label: 'Support',
    items: [
      { value: 'help', label: 'Help center', icon: <IconHelpCircle {...iconProps} /> },
      { value: 'settings', label: 'Settings', icon: <IconSettings {...iconProps} /> },
    ],
  },
];

const sidebarCode = `import { IconLayoutDashboard, IconFileText, IconUsers, IconHelpCircle } from '@tabler/icons-react';
import { Sidebar } from '@crystalplatforms/creu';

<Sidebar
  header="CreuDocs"
  defaultActiveValue="dashboard"
  onSelect={(item) => console.log(item.value)}
  aria-label="App sidebar"
  sections={[
    {
      label: 'Platform',
      items: [
        { value: 'dashboard', label: 'Dashboard', icon: <IconLayoutDashboard size={16} stroke={1.75} /> },
        { value: 'documents', label: 'Documents', icon: <IconFileText size={16} stroke={1.75} />, badge: 12 },
        { value: 'team', label: 'Team', icon: <IconUsers size={16} stroke={1.75} /> },
      ],
    },
    {
      label: 'Support',
      items: [
        { value: 'help', label: 'Help center', icon: <IconHelpCircle size={16} stroke={1.75} /> },
      ],
    },
  ]}
/>`;

export default function SidebarPage() {
  const [active, setActive] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Sidebar</h1>
      </header>

      <section className="docs-section">
        <h2>Sections with header & footer</h2>
        <div className="docs-canvas">
          <div style={{ height: 360 }}>
            <Sidebar
              sections={sections}
              header="CreuDocs"
              footer="v1.0.0"
              activeValue={active}
              onSelect={(item) => setActive(item.value)}
              aria-label="App sidebar"
            />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Collapsible</h2>
        <div className="docs-canvas">
          <div style={{ height: 360 }}>
            <Sidebar
              sections={sections}
              header="CreuDocs"
              activeValue={active}
              onSelect={(item) => setActive(item.value)}
              collapsible
              collapsed={collapsed}
              onCollapsedChange={setCollapsed}
              aria-label="Collapsible sidebar"
            />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Flat items</h2>
        <div className="docs-canvas">
          <div style={{ height: 260 }}>
            <Sidebar
              items={sections[0].items}
              defaultActiveValue="projects"
              aria-label="Flat sidebar"
            />
          </div>
        </div>
      </section>
      <DocsCodeBlock code={sidebarCode} />
    </article>
  );
}
