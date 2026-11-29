import { useState } from 'react';
import { Sheet, Button, FormField, Input } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import {
  IconPencil,
  IconCopy,
  IconTrash,
} from '@tabler/icons-react';
import { iconProps } from './demo-helpers';

const sheetCode = `import { Button, FormField, Input, Sheet } from '@crystalplatforms/creu';

<Sheet
  open
  onClose={() => {}}
  title="New document"
  footer={
    <>
      <Button variant="bordered" size="sm" onClick={() => {}}>Cancel</Button>
      <Button variant="accent" size="sm" onClick={() => {}}>Create</Button>
    </>
  }
>
  <FormField label="Title" required>
    <Input placeholder="Untitled document" />
  </FormField>
</Sheet>`;

export default function SheetPage() {
  const [actions, setActions] = useState(false);
  const [large, setLarge] = useState(false);
  const [form, setForm] = useState(false);
  const [plain, setPlain] = useState(false);
  const [noHandle, setNoHandle] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Sheet</h1>
      </header>

      <section className="docs-section">
        <h2>With actions</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setActions(true)}>
            Open sheet
          </Button>
        </div>
        <Sheet
          open={actions}
          onClose={() => setActions(false)}
          title="Annual report.docx"
          description="Last edited 2 hours ago"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Button variant="plain" style={{ justifyContent: 'flex-start', width: '100%' }}>
              <IconPencil {...iconProps} /> Rename
            </Button>
            <Button variant="plain" style={{ justifyContent: 'flex-start', width: '100%' }}>
              <IconCopy {...iconProps} /> Duplicate
            </Button>
            <Button variant="plain" style={{ justifyContent: 'flex-start', width: '100%', color: 'var(--creu-destructive)' }}>
              <IconTrash {...iconProps} /> Delete
            </Button>
          </div>
        </Sheet>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Button variant="bordered" size="sm" onClick={() => setPlain(true)}>
            Small
          </Button>
          <Button variant="bordered" size="lg" onClick={() => setLarge(true)}>
            Large
          </Button>
        </div>
        <Sheet open={plain} onClose={() => setPlain(false)} size="sm" title="Small sheet">
          Compact height for quick picks.
        </Sheet>
        <Sheet open={large} onClose={() => setLarge(false)} size="lg" title="Large sheet">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p>Roomy sheet with its own scrolling body — handy for lists.</p>
            <p>Item one</p>
            <p>Item two</p>
            <p>Item three</p>
            <p>Item four</p>
            <p>Item five</p>
            <p>Item six</p>
          </div>
        </Sheet>
      </section>

      <section className="docs-section">
        <h2>With form and footer</h2>
        <div className="docs-canvas">
          <Button variant="accent" onClick={() => setForm(true)}>
            New document
          </Button>
        </div>
        <Sheet
          open={form}
          onClose={() => setForm(false)}
          title="New document"
          footer={
            <>
              <Button variant="bordered" size="sm" onClick={() => setForm(false)}>
                Cancel
              </Button>
              <Button variant="accent" size="sm" onClick={() => setForm(false)}>
                Create
              </Button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FormField label="Title" required>
              <Input placeholder="Untitled document" />
            </FormField>
            <FormField label="Folder">
              <Input placeholder="Personal" />
            </FormField>
          </div>
        </Sheet>
      </section>

      <section className="docs-section">
        <h2>Without handle</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setNoHandle(true)}>
            Hide handle variant
          </Button>
        </div>
        <Sheet
          open={noHandle}
          onClose={() => setNoHandle(false)}
          showHandle={false}
          title="Clean top edge"
        >
          The handle is optional — turn it off for full-bleed headers.
        </Sheet>
      </section>
      <DocsCodeBlock code={sheetCode} />
    </article>
  );
}
