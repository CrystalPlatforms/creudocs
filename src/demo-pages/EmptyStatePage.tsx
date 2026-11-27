import { EmptyState, Button } from '../creu';
import { IconFolderOpen } from '@tabler/icons-react';

export default function EmptyStatePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Empty State</h1>
      </header>

      <section className="docs-section">
        <h2>With action</h2>
        <div className="docs-canvas">
          <EmptyState
            icon={<IconFolderOpen size={20} stroke={1.75} aria-hidden />}
            title="No documents yet"
            action={
              <Button variant="accent" size="sm">
                New document
              </Button>
            }
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Title only</h2>
        <div className="docs-canvas">
          <EmptyState
            icon={<IconFolderOpen size={20} stroke={1.75} aria-hidden />}
            title="Search returned nothing"
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Compact</h2>
        <div className="docs-canvas">
          <EmptyState
            size="sm"
            icon={<IconFolderOpen size={16} stroke={1.75} aria-hidden />}
            title="Empty folder"
            action={
              <Button variant="bordered" size="sm">
                Upload files
              </Button>
            }
          />
        </div>
      </section>
    </article>
  );
}
