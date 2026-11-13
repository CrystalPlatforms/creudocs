import {
  IconMenu2,
  IconSearch,
  IconBell,
  IconArrowLeft,
  IconDotsVertical,
} from '@tabler/icons-react';
import { AppBar, IconButton } from '../creu';

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

export default function AppBarPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>App Bar</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <AppBar
            leading={<IconButton size="sm" label="Open menu"><IconMenu2 {...iconProps} /></IconButton>}
            title="CreuDocs"
            actions={
              <>
                <IconButton size="sm" label="Search"><IconSearch {...iconProps} /></IconButton>
                <IconButton size="sm" label="Notifications"><IconBell {...iconProps} /></IconButton>
              </>
            }
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>With back navigation</h2>
        <div className="docs-canvas">
          <AppBar
            leading={<IconButton size="sm" label="Go back"><IconArrowLeft {...iconProps} /></IconButton>}
            title="PRD — CreuDocs"
            actions={<IconButton size="sm" label="More options"><IconDotsVertical {...iconProps} /></IconButton>}
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Title only</h2>
        <div className="docs-canvas">
          <AppBar title="Documents" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Sticky in a scrollable area</h2>
        <div className="docs-canvas">
          <div style={{ maxHeight: 180, overflowY: 'auto', border: '1px solid var(--creu-border)', borderRadius: 12, position: 'relative' }}>
            <AppBar sticky title="Scroll me" actions={<IconButton size="sm" label="Search"><IconSearch {...iconProps} /></IconButton>} />
            <div style={{ padding: 16, color: 'var(--creu-fg-muted)', fontSize: 14, lineHeight: 1.8 }}>
              The app bar stays pinned at the top while this content scrolls underneath it.
              Sticky positioning keeps the title and actions reachable at any scroll depth.
              The bar sticks to the top edge of its nearest scrollable ancestor.
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
