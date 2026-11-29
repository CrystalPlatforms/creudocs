import { useState } from 'react';
import {
  Button,
  Item,
  List,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '../creu';
import type { ResizableLayout } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconFileText, IconFolder, IconInbox, IconSettings } from '@tabler/icons-react';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;

const frame = {
  border: '1px solid var(--creu-border)',
  borderRadius: 'var(--creu-radius-lg)',
  background: 'var(--creu-surface)',
  overflow: 'hidden',
} as const;

const tree: { icon: typeof IconInbox; title: string }[] = [
  { icon: IconInbox, title: 'Inbox' },
  { icon: IconFileText, title: 'Drafts' },
  { icon: IconFolder, title: 'Archive' },
  { icon: IconSettings, title: 'Settings' },
];

const fill = { height: '100%', boxSizing: 'border-box', padding: 12 } as const;

const resizablePanelsCode = `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@crystalplatforms/creu';

<ResizablePanelGroup direction="vertical" defaultLayout={[60, 40]} aria-label="Editor layout">
  <ResizablePanel minSize={25}>Editor pane</ResizablePanel>
  <ResizableHandle label="Resize editor" />
  <ResizablePanel minSize={20}>Output pane</ResizablePanel>
</ResizablePanelGroup>`;

export default function ResizablePanelsPage() {
  const [lastSizes, setLastSizes] = useState<ResizableLayout>([30, 70]);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Resizable Panels</h1>
      </header>

      <section className="docs-section">
        <h2>Horizontal</h2>
        <div className="docs-canvas" style={column}>
          <ResizablePanelGroup style={{ ...frame, height: 260 }} defaultLayout={[30, 70]} aria-label="Mail layout">
            <ResizablePanel minSize={20} style={{ ...fill, borderRight: '1px solid var(--creu-border)' }}>
              <List variant="plain" size="sm">
                {tree.map((entry) => (
                  <Item key={entry.title} leading={<entry.icon {...iconProps} />} title={entry.title} onClick={() => {}} />
                ))}
              </List>
            </ResizablePanel>
            <ResizableHandle label="Resize navigation" />
            <ResizablePanel minSize={30} style={fill}>
              <strong style={{ fontSize: 'var(--creu-text-lg)' }}>Inbox</strong>
              <p style={{ margin: '6px 0 0', color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)', lineHeight: 1.55 }}>
                Drag the divider, or focus it and use the arrow keys. Shift raises the step to 25 percent; Home and End jump to
                the limits; a double-click resets the layout.
              </p>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Vertical</h2>
        <div className="docs-canvas" style={column}>
          <ResizablePanelGroup direction="vertical" style={{ ...frame, height: 260 }} defaultLayout={[60, 40]} aria-label="Editor layout">
            <ResizablePanel minSize={25} style={{ ...fill, borderBottom: '1px solid var(--creu-border)' }}>
              Editor pane — the first panel starts at 60 percent.
            </ResizablePanel>
            <ResizableHandle label="Resize editor" step={10} />
            <ResizablePanel minSize={20} style={fill}>
              Output pane
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Three panels and min sizes</h2>
        <div className="docs-canvas" style={column}>
          <ResizablePanelGroup
            style={{ ...frame, height: 200 }}
            defaultLayout={[20, 50, 30]}
            onResize={setLastSizes}
            aria-label="Three column layout"
          >
            <ResizablePanel minSize={15} style={fill}>
              <strong>Left</strong>
              <br />
              min 15%
            </ResizablePanel>
            <ResizableHandle label="Resize left panel" />
            <ResizablePanel minSize={30} maxSize={60} style={{ ...fill, borderLeft: '1px solid var(--creu-border)', borderRight: '1px solid var(--creu-border)' }}>
              <strong>Center</strong>
              <br />
              30–60%
            </ResizablePanel>
            <ResizableHandle label="Resize center panel" />
            <ResizablePanel minSize={15} style={fill}>
              <strong>Right</strong>
              <br />
              min 15%
            </ResizablePanel>
          </ResizablePanelGroup>
          <p className="docs-note" style={{ marginTop: 0 }} aria-live="polite">
            onResize sizes: [{lastSizes.map((size) => size.toFixed(1)).join(', ')}]
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Persisted layout</h2>
        <div className="docs-canvas" style={column}>
          <ResizablePanelGroup storageKey="creudocs-demo-resizable" style={{ ...frame, height: 200 }} aria-label="Remembered layout">
            <ResizablePanel style={{ ...fill, borderRight: '1px solid var(--creu-border)' }}>Stored under a key</ResizablePanel>
            <ResizableHandle label="Resize stored layout" />
            <ResizablePanel style={fill}>Reload the page — the split stays where it was.</ResizablePanel>
          </ResizablePanelGroup>
          <div>
            <Button
              size="sm"
              onClick={() => {
                window.localStorage.removeItem('creudocs-demo-resizable');
              }}
            >
              Forget stored layout
            </Button>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Nested groups</h2>
        <div className="docs-canvas" style={column}>
          <ResizablePanelGroup style={{ ...frame, height: 300 }} defaultLayout={[65, 35]} aria-label="Workspace layout">
            <ResizablePanel minSize={30}>
              <ResizablePanelGroup direction="vertical" style={{ height: '100%' }} defaultLayout={[50, 50]} aria-label="Stacked panes">
                <ResizablePanel style={{ ...fill, borderBottom: '1px solid var(--creu-border)' }}>Top pane</ResizablePanel>
                <ResizableHandle label="Resize top pane" />
                <ResizablePanel style={fill}>Bottom pane</ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>
            <ResizableHandle label="Resize sidebar" />
            <ResizablePanel minSize={20} style={{ ...fill, borderLeft: '1px solid var(--creu-border)' }}>
              Sidebar
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </section>
      <DocsCodeBlock code={resizablePanelsCode} />
    </article>
  );
}
