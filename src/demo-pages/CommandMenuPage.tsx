import { useEffect, useState } from 'react';
import {
  IconHome,
  IconFileText,
  IconUser,
  IconSettings,
  IconLogout,
  IconTrash,
  IconCopy,
} from '@tabler/icons-react';
import { CommandMenu } from '../creu';
import type { CommandItem } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const commands: CommandItem[] = [
  { value: 'home', label: 'Go to home', icon: <IconHome {...iconProps} />, shortcut: '⌘1', keywords: 'dashboard start' },
  { value: 'documents', label: 'Open documents', icon: <IconFileText {...iconProps} />, shortcut: '⌘2', keywords: 'files docs' },
  { value: 'profile', label: 'View profile', icon: <IconUser {...iconProps} />, keywords: 'account me' },
  { value: 'settings', label: 'Open settings', icon: <IconSettings {...iconProps} />, shortcut: '⌘,', keywords: 'preferences options' },
  { value: 'duplicate', label: 'Duplicate current file', icon: <IconCopy {...iconProps} />, keywords: 'copy clone' },
  { value: 'sign-out', label: 'Sign out', icon: <IconLogout {...iconProps} />, destructive: true, keywords: 'logout exit' },
  { value: 'delete-project', label: 'Delete project', icon: <IconTrash {...iconProps} />, destructive: true, keywords: 'remove' },
];

const commandMenuCode = `import { IconHome, IconSettings, IconLogout } from '@tabler/icons-react';
import { CommandMenu } from '@crystalplatforms/creu';

<CommandMenu
  open
  onClose={() => {}}
  onSelect={(command) => console.log(command.value)}
  commands={[
    { value: 'home', label: 'Go to home', icon: <IconHome size={16} stroke={1.75} />, shortcut: '⌘1', keywords: 'dashboard start' },
    { value: 'settings', label: 'Open settings', icon: <IconSettings size={16} stroke={1.75} />, shortcut: '⌘,', keywords: 'preferences' },
    { value: 'sign-out', label: 'Sign out', icon: <IconLogout size={16} stroke={1.75} />, destructive: true },
  ]}
/>`;

export default function CommandMenuPage() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('nothing yet');

  // Cmd+K / Ctrl+K toggles the palette from anywhere on the demo page.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Command Menu</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <button type="button" className="command-demo-open" onClick={() => setOpen(true)}>
            Open command menu <span className="command-demo-kbd">⌘K</span>
          </button>
        </div>
        <p className="docs-hint">Last picked: {picked}</p>
      </section>

      <CommandMenu
        open={open}
        onClose={() => setOpen(false)}
        commands={commands}
        onSelect={(command) => setPicked(command.value)}
      />
      <DocsCodeBlock code={commandMenuCode} />
    </article>
  );
}
