import {
  IconHome,
  IconFolder,
  IconFileText,
} from '@tabler/icons-react';
import { Breadcrumbs } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { size: 14, stroke: 1.75, 'aria-hidden': true } as const;

const projectItems = [
  { label: 'Home', href: '/', icon: <IconHome {...iconProps} /> },
  { label: 'Projects', href: '/components/breadcrumbs', icon: <IconFolder {...iconProps} /> },
  { label: 'CreuDocs', href: '/components/breadcrumbs', icon: <IconFolder {...iconProps} /> },
  { label: 'PRD', href: '/components/breadcrumbs', icon: <IconFileText {...iconProps} /> },
];

const breadcrumbsCode = `import { Breadcrumbs } from '@crystalplatforms/creu';

<Breadcrumbs
  items={[
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'CreuDocs', href: '/projects/creudocs' },
    { label: 'PRD' },
  ]}
/>`;

export default function BreadcrumbsPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Breadcrumbs</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Breadcrumbs items={projectItems} />
        </div>
      </section>

      <section className="docs-section">
        <h2>Custom separator</h2>
        <div className="docs-canvas">
          <Breadcrumbs items={projectItems} separator="/" />
          <Breadcrumbs items={projectItems} separator="•" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Collapse under maxItems</h2>
        <div className="docs-canvas">
          <Breadcrumbs maxItems={3} items={projectItems} />
        </div>
      </section>

      <section className="docs-section">
        <h2>Without icons</h2>
        <div className="docs-canvas">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Library', href: '/components/breadcrumbs' },
            { label: 'Navigation', href: '/components/breadcrumbs' },
            { label: 'Breadcrumbs' },
          ]} />
        </div>
      </section>
      <DocsCodeBlock code={breadcrumbsCode} />
    </article>
  );
}
