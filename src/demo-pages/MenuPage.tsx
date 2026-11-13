import {
  IconEdit,
  IconCopy,
  IconDownload,
  IconTrash,
  IconSettings,
} from '@tabler/icons-react';
import { Menu } from '../creu';
import type { MenuOption } from '../creu';

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

const docOptions: MenuOption[] = [
  { value: 'rename', label: 'Rename', icon: <IconEdit {...iconProps} />, shortcut: '⌘R' },
  { value: 'duplicate', label: 'Duplicate', icon: <IconCopy {...iconProps} />, shortcut: '⌘D' },
  { value: 'export', label: 'Export as PDF', icon: <IconDownload {...iconProps} />, disabled: true },
  { value: 'delete', label: 'Delete document', icon: <IconTrash {...iconProps} />, divider: true, destructive: true },
];

const plainOptions: MenuOption[] = [
  { value: 'profile', label: 'Profile' },
  { value: 'preferences', label: 'Preferences', shortcut: '⌘,' },
  { value: 'sign-out', label: 'Sign out', destructive: true },
];

const pick = (option: MenuOption) => console.log('picked:', option.value);

export default function MenuPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Menu</h1>
      </header>

      <section className="docs-section">
        <h2>With icons & shortcuts</h2>
        <div className="docs-canvas">
          <Menu options={docOptions} onSelect={pick} aria-label="Document actions" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Plain text</h2>
        <div className="docs-canvas">
          <Menu options={plainOptions} onSelect={pick} aria-label="Account actions" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled items</h2>
        <div className="docs-canvas">
          <Menu
            options={[
              { value: 'share', label: 'Share' },
              { value: 'archive', label: 'Archive', disabled: true },
              { value: 'settings', label: 'Settings', icon: <IconSettings {...iconProps} /> },
            ]}
            onSelect={pick}
            aria-label="Mixed availability"
          />
        </div>
      </section>
    </article>
  );
}
