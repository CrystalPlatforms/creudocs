import { EmptyField } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconCalendarOff } from '@tabler/icons-react';

const emptyFieldCode = `import { IconCalendarOff } from '@tabler/icons-react';
import { EmptyField } from '@crystalplatforms/creu';

<EmptyField>Not set</EmptyField>
<EmptyField icon={<IconCalendarOff size={14} stroke={1.75} aria-hidden />}>No due date</EmptyField>`;

export default function EmptyFieldPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Empty Field</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <EmptyField />
          <EmptyField>Not set</EmptyField>
          <EmptyField>No collaborators</EmptyField>
        </div>
      </section>

      <section className="docs-section">
        <h2>With icon</h2>
        <div className="docs-canvas">
          <EmptyField icon={<IconCalendarOff size={14} stroke={1.75} aria-hidden />}>
            No due date
          </EmptyField>
        </div>
      </section>

      <section className="docs-section">
        <h2>In a table</h2>
        <div className="docs-canvas" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div
            role="table"
            aria-label="Documents"
            style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 'var(--creu-text-md)' }}
          >
            <div role="row" style={{ display: 'flex', gap: 24 }}>
              <span role="cell" style={{ minWidth: 140 }}>Annual report</span>
              <span role="cell">Edited 2 h ago</span>
            </div>
            <div role="row" style={{ display: 'flex', gap: 24 }}>
              <span role="cell" style={{ minWidth: 140 }}>Meeting notes</span>
              <span role="cell"><EmptyField size="sm" /></span>
            </div>
          </div>
        </div>
      </section>
      <DocsCodeBlock code={emptyFieldCode} />
    </article>
  );
}
