import { useState } from 'react';
import { Dialog, Button, DropdownMenu, FormField, Input, Select, Stack } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const dialogCode = `import { Button, Dialog } from '@crystalplatforms/creu';

<Dialog
  open
  onClose={() => {}}
  title="Share document"
  description="Choose who can access this document."
  footer={
    <>
      <Button variant="bordered" size="sm" onClick={() => {}}>Cancel</Button>
      <Button variant="accent" size="sm" onClick={() => {}}>Share</Button>
    </>
  }
>
  Anyone with the link can view and comment.
</Dialog>`;

export default function DialogPage() {
  const [basic, setBasic] = useState(false);
  const [small, setSmall] = useState(false);
  const [large, setLarge] = useState(false);
  const [form, setForm] = useState(false);
  const [menus, setMenus] = useState(false);
  const [forced, setForced] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Dialog</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setBasic(true)}>
            Open dialog
          </Button>
        </div>
        <Dialog
          open={basic}
          onClose={() => setBasic(false)}
          title="Share document"
          description="Choose who can access this document."
          footer={
            <>
              <Button variant="bordered" size="sm" onClick={() => setBasic(false)}>
                Cancel
              </Button>
              <Button variant="accent" size="sm" onClick={() => setBasic(false)}>
                Share
              </Button>
            </>
          }
        >
          Anyone with the link can view and comment.
        </Dialog>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Button variant="bordered" size="sm" onClick={() => setSmall(true)}>
            Small
          </Button>
          <Button variant="bordered" onClick={() => setBasic(true)}>
            Medium
          </Button>
          <Button variant="bordered" size="lg" onClick={() => setLarge(true)}>
            Large
          </Button>
        </div>
        <Dialog open={small} onClose={() => setSmall(false)} title="Small dialog">
          This dialog stays compact for simple confirmations.
        </Dialog>
        <Dialog open={large} onClose={() => setLarge(false)} title="Large dialog">
          This dialog leaves room for tables, settings and long lists.
        </Dialog>
      </section>

      <section className="docs-section">
        <h2>With form</h2>
        <div className="docs-canvas">
          <Button variant="accent" onClick={() => setForm(true)}>
            Invite member
          </Button>
        </div>
        <Dialog
          open={form}
          onClose={() => setForm(false)}
          title="Invite member"
          description="They will receive an email invitation."
          footer={
            <>
              <Button variant="bordered" size="sm" onClick={() => setForm(false)}>
                Cancel
              </Button>
              <Button variant="accent" size="sm" onClick={() => setForm(false)}>
                Send invite
              </Button>
            </>
          }
        >
          <FormField label="Email" required>
            <Input type="email" placeholder="teammate@company.com" />
          </FormField>
        </Dialog>
      </section>

      <section className="docs-section">
        <h2>With dropdowns</h2>
        <div className="docs-canvas">
          <Button variant="accent" onClick={() => setMenus(true)}>
            Assign member
          </Button>
        </div>
        <Dialog
          open={menus}
          onClose={() => setMenus(false)}
          title="Assign task"
          description="Menus open above the dialog."
          footer={
            <>
              <Button variant="bordered" size="sm" onClick={() => setMenus(false)}>
                Cancel
              </Button>
              <Button variant="accent" size="sm" onClick={() => setMenus(false)}>
                Assign
              </Button>
            </>
          }
        >
          <Stack gap="md">
            <FormField label="Role">
              <Select
                aria-label="Role"
                placeholder="Select a role…"
                options={[
                  { value: 'member', label: 'Member' },
                  { value: 'editor', label: 'Editor' },
                  { value: 'admin', label: 'Admin' },
                  { value: 'viewer', label: 'Viewer' },
                ]}
              />
            </FormField>
            <FormField label="More actions">
              <DropdownMenu
                menuLabel="Task actions"
                options={[
                  { value: 'duplicate', label: 'Duplicate task' },
                  { value: 'archive', label: 'Move to archive' },
                  { value: 'delete', label: 'Delete', destructive: true },
                ]}
              >
                Actions
              </DropdownMenu>
            </FormField>
          </Stack>
        </Dialog>
      </section>

      <section className="docs-section">
        <h2>Non-dismissible</h2>
        <div className="docs-canvas">
          <Button variant="bordered" onClick={() => setForced(true)}>
            Require choice
          </Button>
        </div>
        <p className="docs-hint">Escape and backdrop clicks do nothing — pick a button.</p>
        <Dialog
          open={forced}
          onClose={() => setForced(false)}
          title="Save before leaving?"
          dismissible={false}
          showClose={false}
          footer={
            <>
              <Button variant="plain" size="sm" onClick={() => setForced(false)}>
                Discard
              </Button>
              <Button variant="accent" size="sm" onClick={() => setForced(false)}>
                Save changes
              </Button>
            </>
          }
        />
      </section>
      <DocsCodeBlock code={dialogCode} />
    </article>
  );
}
