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

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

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
    </article>
  );
}
