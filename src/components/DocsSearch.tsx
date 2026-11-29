import { useEffect, useState } from 'react';
import {
  IconArrowLeft,
  IconBook,
  IconHistory,
  IconLicense,
  IconPalette,
  IconSearch,
} from '@tabler/icons-react';
import { CommandMenu, IconButton } from '../creu';
import type { CommandItem } from '../creu';
import { componentPages } from '../data/catalog';
import { guidePages } from '../data/docsNav';

interface DocsSearchProps {
  /** The pushState path navigator shared with the sidebar (App's navigateToPath). */
  onNavigate: (path: string) => void;
}

const iconProps = { size: 16, stroke: 1.6, 'aria-hidden': true } as const;

const GUIDE_ICONS: Record<string, CommandItem['icon']> = {
  '/docs': <IconBook {...iconProps} />,
  '/theming': <IconPalette {...iconProps} />,
  '/changelog': <IconHistory {...iconProps} />,
  '/license': <IconLicense {...iconProps} />,
};

const GUIDE_KEYWORDS: Record<string, string> = {
  '/docs': 'getting started overview docs guide',
  '/theming': 'tokens css variables colors dark light docs guide',
  '/changelog': 'releases versions docs guide',
  '/license': 'gpl mit licensing attribution docs guide',
};

// Guide pages first (they are few and top-level), then all 126 catalog
// components in sidebar order. The group label rides along as keywords, so
// "forms" or "layout" narrow the list the way the sidebar groups it.
const guideCommands: CommandItem[] = guidePages.map(({ path, label }) => ({
  value: path,
  label,
  icon: GUIDE_ICONS[path],
  keywords: GUIDE_KEYWORDS[path],
}));

const componentCommands: CommandItem[] = Object.entries(componentPages).map(([slug, entry]) => ({
  value: `/components/${slug}`,
  label: entry.label,
  keywords: entry.group,
}));

const searchCommands: CommandItem[] = [...guideCommands, ...componentCommands];

/**
 * Docs-shell search: the magnifier next to the theme toggle plus the library's
 * CommandMenu. ⌘K / Ctrl+K toggles it from anywhere; when the palette is open,
 * the chord closes it again even though focus sits in its input. While typing
 * in a page field the chord stays untouched.
 */
export default function DocsSearch({ onNavigate }: DocsSearchProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      const target = event.target instanceof Element ? event.target : null;
      const inField = Boolean(
        target?.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'),
      );
      if (!open && inField) return;
      event.preventDefault();
      setOpen((current) => !current);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <IconButton
        label="Back to the landing page"
        title="Back to the landing page"
        onClick={() => onNavigate('/')}
      >
        <IconArrowLeft {...iconProps} />
      </IconButton>
      <IconButton
        className="docs-search-trigger"
        label="Search components"
        title="Search components (⌘K)"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <IconSearch {...iconProps} />
      </IconButton>
      <CommandMenu
        open={open}
        onClose={() => setOpen(false)}
        commands={searchCommands}
        onSelect={(command) => onNavigate(command.value)}
        placeholder="Search components…"
        aria-label="Search components"
      />
    </>
  );
}
