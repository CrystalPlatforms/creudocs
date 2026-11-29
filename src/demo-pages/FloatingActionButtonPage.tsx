import { IconPencil, IconPlus, IconTrash } from '@tabler/icons-react';
import { FloatingActionButton } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { size: 20, stroke: 1.75, 'aria-hidden': true } as const;

const fabCode = `import { IconPlus } from '@tabler/icons-react';
import { FloatingActionButton } from '@crystalplatforms/creu';

<FloatingActionButton label="New document">
  <IconPlus size={20} stroke={1.75} />
</FloatingActionButton>`;

export default function FloatingActionButtonPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Floating Action Button</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <FloatingActionButton label="New document">
            <IconPlus {...iconProps} />
          </FloatingActionButton>
          <FloatingActionButton label="New document" variant="bordered">
            <IconPlus {...iconProps} />
          </FloatingActionButton>
          <FloatingActionButton label="New document" variant="plain">
            <IconPlus {...iconProps} />
          </FloatingActionButton>
          <FloatingActionButton label="Delete documents" variant="destructive">
            <IconTrash {...iconProps} />
          </FloatingActionButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <FloatingActionButton label="New document" size="sm">
            <IconPlus {...iconProps} size={18} />
          </FloatingActionButton>
          <FloatingActionButton label="New document" size="md">
            <IconPlus {...iconProps} />
          </FloatingActionButton>
          <FloatingActionButton label="New document" size="lg">
            <IconPlus {...iconProps} size={24} />
          </FloatingActionButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <FloatingActionButton label="New document" disabled>
            <IconPlus {...iconProps} />
          </FloatingActionButton>
          <FloatingActionButton label="New document" variant="bordered" disabled>
            <IconPlus {...iconProps} />
          </FloatingActionButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>Fixed</h2>
        <div className="docs-canvas">
          <FloatingActionButton label="New document" fixed>
            <IconPencil {...iconProps} />
          </FloatingActionButton>
        </div>
        <p className="docs-note">
          Scroll the page — the button stays pinned to the bottom-right corner.
        </p>
      </section>
      <DocsCodeBlock code={fabCode} />
    </article>
  );
}
