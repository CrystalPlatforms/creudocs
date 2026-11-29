import { useState } from 'react';
import {
  IconHome,
  IconSettings,
  IconBell,
} from '@tabler/icons-react';
import { Tabs, TabsContent } from '../creu';
import type { TabItem } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const items: TabItem[] = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'settings', label: 'Settings', disabled: true },
];

const iconItems: TabItem[] = [
  { value: 'home', label: 'Home', icon: <IconHome {...iconProps} /> },
  { value: 'notifications', label: 'Notifications', icon: <IconBell {...iconProps} /> },
  { value: 'preferences', label: 'Preferences', icon: <IconSettings {...iconProps} /> },
];

const tabsCode = `import { Tabs, TabsContent } from '@crystalplatforms/creu';

<Tabs
  defaultValue="overview"
  aria-label="Project"
  items={[
    { value: 'overview', label: 'Overview' },
    { value: 'activity', label: 'Activity' },
    { value: 'settings', label: 'Settings', disabled: true },
  ]}
>
  <TabsContent value="overview">Overview content.</TabsContent>
  <TabsContent value="activity">Activity content.</TabsContent>
  <TabsContent value="settings">Settings content.</TabsContent>
</Tabs>`;

export default function TabsPage() {
  const [value, setValue] = useState('overview');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Tabs</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Tabs items={items} value={value} onValueChange={setValue} aria-label="Project">
            <TabsContent value="overview">
              Overview content — commits, branches and pull requests in one place.
            </TabsContent>
            <TabsContent value="activity">
              Activity content — recent events across the repository.
            </TabsContent>
            <TabsContent value="settings">Settings content.</TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="docs-section">
        <h2>With icons</h2>
        <div className="docs-canvas">
          <Tabs items={iconItems} defaultValue="home" aria-label="App sections" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Small</h2>
        <div className="docs-canvas">
          <Tabs size="sm" items={items} defaultValue="overview" aria-label="Small" />
          <Tabs size="sm" items={iconItems} defaultValue="home" aria-label="Small with icons" />
        </div>
      </section>
      <DocsCodeBlock code={tabsCode} />
    </article>
  );
}
