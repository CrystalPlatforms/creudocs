import { Link } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const row = { display: 'inline-flex', alignItems: 'center', gap: '14px' } as const;

const iconsCode = `import { IconChevronDown, IconPlus } from '@tabler/icons-react';
import { Button } from '@crystalplatforms/creu';

<Button leading={<IconPlus size={16} stroke={1.75} />}>Add</Button>
<Button trailing={<IconChevronDown size={16} stroke={1.75} />}>Expand</Button>`;

export default function IconsPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Icons</h1>
      </header>

      <section className="docs-section">
        <h2>Tabler Icons</h2>
        <div className="docs-canvas">
          <span>Creu uses the Tabler Icons library.</span>
          <span style={row}>
            <Link href="https://tabler.io/icons" external>Landing page</Link>
            <Link href="https://github.com/tabler/tabler-icons" external>GitHub</Link>
          </span>
        </div>
      </section>
      <DocsCodeBlock code={iconsCode} />
    </article>
  );
}
