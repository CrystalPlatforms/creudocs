import {
  IconSettings,
  IconUser,
  IconEdit,
  IconCopy,
  IconDownload,
  IconLogout,
  IconTrash,
} from '@tabler/icons-react';
import { DropdownMenu } from '../creu';
import type { DropdownMenuOption } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const docOptions: DropdownMenuOption[] = [
  { value: 'rename', label: 'Rename', icon: <IconEdit {...iconProps} /> },
  { value: 'duplicate', label: 'Duplicate', icon: <IconCopy {...iconProps} /> },
  { value: 'export', label: 'Export as PDF', icon: <IconDownload {...iconProps} /> },
  { value: 'delete', label: 'Delete document', icon: <IconTrash {...iconProps} />, divider: true, destructive: true },
];

const accountOptions: DropdownMenuOption[] = [
  { value: 'profile', label: 'Profile', icon: <IconUser {...iconProps} /> },
  { value: 'settings', label: 'Settings', icon: <IconSettings {...iconProps} /> },
  { value: 'sign-out', label: 'Sign out', icon: <IconLogout {...iconProps} />, destructive: true },
];

const pick = (option: DropdownMenuOption) => console.log('picked:', option.value);

const dropdownMenuCode = `import { IconEdit, IconCopy, IconTrash } from '@tabler/icons-react';
import { DropdownMenu } from '@crystalplatforms/creu';

<DropdownMenu
  onSelect={(option) => console.log(option.value)}
  options={[
    { value: 'rename', label: 'Rename', icon: <IconEdit size={16} stroke={1.75} /> },
    { value: 'duplicate', label: 'Duplicate', icon: <IconCopy size={16} stroke={1.75} /> },
    { value: 'delete', label: 'Delete document', icon: <IconTrash size={16} stroke={1.75} />, divider: true, destructive: true },
  ]}
>
  Options
</DropdownMenu>`;

export default function DropdownMenuPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Dropdown Menu</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <DropdownMenu options={docOptions} onSelect={pick}>
            Options
          </DropdownMenu>
          <DropdownMenu variant="accent" options={docOptions} onSelect={pick}>
            Options
          </DropdownMenu>
          <DropdownMenu variant="plain" options={docOptions} onSelect={pick}>
            Options
          </DropdownMenu>
          <DropdownMenu variant="destructive" options={docOptions} onSelect={pick}>
            Delete
          </DropdownMenu>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <DropdownMenu size="sm" options={docOptions} onSelect={pick}>
            Small
          </DropdownMenu>
          <DropdownMenu size="md" options={docOptions} onSelect={pick}>
            Medium
          </DropdownMenu>
          <DropdownMenu size="lg" options={docOptions} onSelect={pick}>
            Large
          </DropdownMenu>
        </div>
      </section>

      <section className="docs-section">
        <h2>Menu alignment</h2>
        <div className="docs-canvas">
          <DropdownMenu menuAlign="end" options={accountOptions} onSelect={pick}>
            Account
          </DropdownMenu>
        </div>
      </section>

      <section className="docs-section">
        <h2>With leading icon</h2>
        <div className="docs-canvas">
          <DropdownMenu options={docOptions} onSelect={pick}>
            <><IconSettings {...iconProps} /> Options</>
          </DropdownMenu>
          <DropdownMenu variant="accent" options={docOptions} onSelect={pick}>
            <><IconSettings {...iconProps} /> Options</>
          </DropdownMenu>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <DropdownMenu disabled options={docOptions} onSelect={pick}>
            Options
          </DropdownMenu>
          <DropdownMenu variant="accent" disabled options={docOptions} onSelect={pick}>
            Options
          </DropdownMenu>
        </div>
      </section>
      <DocsCodeBlock code={dropdownMenuCode} />
    </article>
  );
}
