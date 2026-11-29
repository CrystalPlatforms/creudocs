import {
  IconFilePlus,
  IconFolderOpen,
  IconDeviceFloppy,
  IconArrowBackUp,
  IconArrowForward,
  IconCopy,
  IconScissors,
  IconZoomIn,
  IconZoomOut,
} from '@tabler/icons-react';
import { Menubar } from '../creu';
import type { MenubarMenu } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const menus: MenubarMenu[] = [
  {
    label: 'File',
    options: [
      { value: 'new', label: 'New document', icon: <IconFilePlus {...iconProps} />, shortcut: '⌘N' },
      { value: 'open', label: 'Open…', icon: <IconFolderOpen {...iconProps} />, shortcut: '⌘O' },
      { value: 'save', label: 'Save', icon: <IconDeviceFloppy {...iconProps} />, shortcut: '⌘S' },
    ],
  },
  {
    label: 'Edit',
    options: [
      { value: 'undo', label: 'Undo', icon: <IconArrowBackUp {...iconProps} />, shortcut: '⌘Z' },
      { value: 'redo', label: 'Redo', icon: <IconArrowForward {...iconProps} />, shortcut: '⇧⌘Z' },
      { value: 'sep', label: '', divider: true, icon: undefined },
      { value: 'cut', label: 'Cut', icon: <IconScissors {...iconProps} />, shortcut: '⌘X' },
      { value: 'copy', label: 'Copy', icon: <IconCopy {...iconProps} />, shortcut: '⌘C' },
    ],
  },
  {
    label: 'View',
    options: [
      { value: 'zoom-in', label: 'Zoom in', icon: <IconZoomIn {...iconProps} />, shortcut: '⌘+' },
      { value: 'zoom-out', label: 'Zoom out', icon: <IconZoomOut {...iconProps} />, shortcut: '⌘-' },
    ],
  },
  {
    label: 'Help',
    disabled: true,
    options: [],
  },
];

const pick = (option: { value: string }) => console.log('picked:', option.value);

const menubarCode = `import { Menubar } from '@crystalplatforms/creu';

<Menubar
  onSelect={(option) => console.log(option.value)}
  aria-label="Application"
  menus={[
    {
      label: 'File',
      options: [
        { value: 'new', label: 'New document', shortcut: '⌘N' },
        { value: 'open', label: 'Open…', shortcut: '⌘O' },
        { value: 'save', label: 'Save', shortcut: '⌘S' },
      ],
    },
    {
      label: 'Format',
      options: [
        { value: 'bold', label: 'Bold', shortcut: '⌘B' },
        { value: 'italic', label: 'Italic', shortcut: '⌘I' },
      ],
    },
  ]}
/>`;

export default function MenubarPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Menubar</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Menubar menus={menus} onSelect={pick} aria-label="Application" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Text only</h2>
        <div className="docs-canvas">
          <Menubar
            menus={[
              {
                label: 'Data',
                options: [
                  { value: 'refresh', label: 'Refresh', shortcut: 'F5' },
                  { value: 'export', label: 'Export as CSV' },
                  { value: 'import', label: 'Import…' },
                ],
              },
              {
                label: 'Format',
                options: [
                  { value: 'bold', label: 'Bold', shortcut: '⌘B' },
                  { value: 'italic', label: 'Italic', shortcut: '⌘I' },
                ],
              },
            ]}
            onSelect={pick}
            aria-label="Text application"
          />
        </div>
      </section>
      <DocsCodeBlock code={menubarCode} />
    </article>
  );
}
