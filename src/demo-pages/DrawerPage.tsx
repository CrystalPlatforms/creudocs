import { useState } from 'react';
import { Drawer, Button } from '../creu';
import {
  IconBell,
  IconHome,
  IconFileText,
  IconSettings,
} from '@tabler/icons-react';

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

const rowStyle = { justifyContent: 'flex-start', width: '100%' } as const;

export default function DrawerPage() {
  const [side, setSide] = useState<'left' | 'right' | 'top' | 'bottom'>('right');
  const [open, setOpen] = useState(false);
  const [withFooter, setWithFooter] = useState(false);

  // Strona zostaje zapamiętana na czas animacji zamykania — panel wraca tam, skąd wyszedł.
  const openSide = (next: 'left' | 'right' | 'top' | 'bottom') => () => {
    setSide(next);
    setOpen(true);
  };

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Drawer</h1>
      </header>

      <section className="docs-section">
        <h2>Sides</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={openSide('left')}>
            Left
          </Button>
          <Button variant="bordered" onClick={openSide('right')}>
            Right
          </Button>
          <Button variant="bordered" onClick={openSide('top')}>
            Top
          </Button>
          <Button variant="bordered" onClick={openSide('bottom')}>
            Bottom
          </Button>
        </div>
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          side={side}
          title="Navigation"
        >
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Button variant="plain" style={rowStyle}>
              <IconHome {...iconProps} /> Home
            </Button>
            <Button variant="plain" style={rowStyle}>
              <IconFileText {...iconProps} /> Documents
            </Button>
            <Button variant="plain" style={rowStyle}>
              <IconSettings {...iconProps} /> Settings
            </Button>
          </nav>
        </Drawer>
      </section>

      <section className="docs-section">
        <h2>With footer</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setWithFooter(true)}>
            Notification settings
          </Button>
        </div>
        <Drawer
          open={withFooter}
          onClose={() => setWithFooter(false)}
          side="right"
          title="Notification settings"
          footer={
            <>
              <Button variant="bordered" size="sm" onClick={() => setWithFooter(false)}>
                Cancel
              </Button>
              <Button variant="accent" size="sm" onClick={() => setWithFooter(false)}>
                Save
              </Button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Button variant="plain" style={rowStyle}>
              <IconBell {...iconProps} /> Mentions and replies
            </Button>
            <Button variant="plain" style={rowStyle}>
              <IconFileText {...iconProps} /> Daily digest
            </Button>
          </div>
        </Drawer>
      </section>
    </article>
  );
}
