import { useState } from 'react';
import { Popover } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconSettings } from '@tabler/icons-react';

const popoverCode = `import { Popover } from '@crystalplatforms/creu';

<Popover
  placement="bottom-start"
  onOpenChange={(open) => console.log(open)}
  content={
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <strong>Workspace filters</strong>
      <span>Only show documents shared with your team.</span>
    </div>
  }
>
  Filters
</Popover>`;

export default function PopoverPage() {
  const [logged, setLogged] = useState('closed');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Popover</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Popover
            variant="bordered"
            content={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <strong>Workspace filters</strong>
                <span>Only show documents shared with your team.</span>
              </div>
            }
            onOpenChange={(open) => setLogged(open ? 'open' : 'closed')}
          >
            Filters
          </Popover>
          <Popover
            variant="accent"
            content={<span>Accent triggers open the same panel.</span>}
          >
            Accent
          </Popover>
          <Popover
            variant="plain"
            content={<span>Plain triggers stay quiet until hovered.</span>}
          >
            Plain
          </Popover>
          <Popover
            variant="destructive"
            content={<span>Destructive styling for risky actions.</span>}
          >
            Delete
          </Popover>
        </div>
        <p className="docs-hint">State: {logged}</p>
      </section>

      <section className="docs-section">
        <h2>Placements</h2>
        <div className="docs-canvas">
          <Popover variant="bordered" placement="top-start" content={<span>Top start.</span>}>
            Top
          </Popover>
          <Popover variant="bordered" placement="bottom-end" content={<span>Bottom end — hugs the right edge.</span>}>
            Bottom end
          </Popover>
        </div>
      </section>

      <section className="docs-section">
        <h2>Fixed width</h2>
        <div className="docs-canvas">
          <Popover variant="bordered" width={280} content={<span>This popover keeps a fixed 280px width no matter how short the text is.</span>}>
            Fixed width
          </Popover>
        </div>
      </section>

      <section className="docs-section">
        <h2>Icon trigger</h2>
        <div className="docs-canvas">
          <Popover
            variant="bordered"
            size="sm"
            aria-label="Appearance settings"
            content={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <strong>Appearance</strong>
                <span>Accent, radius and density live here in later releases.</span>
              </div>
            }
          >
            <IconSettings size={16} stroke={1.75} aria-hidden />
          </Popover>
          <Popover variant="plain" disabled content={<span>Never shown.</span>}>
            Disabled
          </Popover>
        </div>
      </section>
      <DocsCodeBlock code={popoverCode} />
    </article>
  );
}
