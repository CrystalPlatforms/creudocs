import { useState } from 'react';
import {
  IconEdit,
  IconCopy,
  IconDownload,
  IconTrash,
  IconFileText,
} from '@tabler/icons-react';
import { ContextMenu } from '../creu';
import type { MenuOption } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const options: MenuOption[] = [
  { value: 'open', label: 'Open', icon: <IconFileText {...iconProps} /> },
  { value: 'rename', label: 'Rename', icon: <IconEdit {...iconProps} />, shortcut: 'F2' },
  { value: 'duplicate', label: 'Duplicate', icon: <IconCopy {...iconProps} />, shortcut: '⌘D' },
  { value: 'export', label: 'Export as PDF', icon: <IconDownload {...iconProps} /> },
  { value: 'delete', label: 'Delete', icon: <IconTrash {...iconProps} />, divider: true, destructive: true },
];

const disabledOptions: MenuOption[] = [
  { value: 'copy', label: 'Copy path', disabled: true },
  { value: 'download', label: 'Download' },
];

const contextMenuCode = `import { IconEdit, IconCopy, IconTrash } from '@tabler/icons-react';
import { ContextMenu } from '@crystalplatforms/creu';

<ContextMenu
  onSelect={(option) => console.log(option.value)}
  options={[
    { value: 'rename', label: 'Rename', icon: <IconEdit size={16} stroke={1.75} />, shortcut: 'F2' },
    { value: 'duplicate', label: 'Duplicate', icon: <IconCopy size={16} stroke={1.75} />, shortcut: '⌘D' },
    { value: 'delete', label: 'Delete', icon: <IconTrash size={16} stroke={1.75} />, divider: true, destructive: true },
  ]}
>
  <div>Right-click this area</div>
</ContextMenu>`;

export default function ContextMenuPage() {
  const [picked, setPicked] = useState('nothing yet');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Context Menu</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <ContextMenu options={options} onSelect={(option) => setPicked(option.value)}>
            <div className="context-demo-area">
              <IconFileText {...iconProps} />
              Right-click this area
            </div>
          </ContextMenu>
        </div>
        <p className="docs-hint">Last picked: {picked}</p>
      </section>

      <section className="docs-section">
        <h2>Disabled item</h2>
        <div className="docs-canvas">
          <ContextMenu options={disabledOptions}>
            <div className="context-demo-area">
              Right-click here too
            </div>
          </ContextMenu>
        </div>
      </section>
      <DocsCodeBlock code={contextMenuCode} />
    </article>
  );
}
