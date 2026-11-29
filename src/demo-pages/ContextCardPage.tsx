import { ContextCard, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import {
  IconFolder,
  IconExternalLink,
  IconSettings,
} from '@tabler/icons-react';
import { iconProps } from './demo-helpers';

const contextCardCode = `import { IconFolder, IconExternalLink } from '@tabler/icons-react';
import { Button, ContextCard } from '@crystalplatforms/creu';

<ContextCard
  icon={<IconFolder size={20} stroke={1.75} aria-hidden />}
  title="Creu Design System"
  description="Shared library powering all Creu products."
  meta="Updated weekly"
  footer={
    <>
      <Button variant="bordered" size="sm">Manage</Button>
      <Button variant="accent" size="sm">
        <IconExternalLink size={16} stroke={1.75} aria-hidden /> Open
      </Button>
    </>
  }
>
  Creu Design System
</ContextCard>`;

export default function ContextCardPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Context Card</h1>
      </header>

      <section className="docs-section">
        <h2>Project</h2>
        <div className="docs-canvas">
          <ContextCard
            icon={<IconFolder size={20} stroke={1.75} aria-hidden />}
            title="Creu Design System"
            description="Shared library powering all Creu products."
            footer={
              <>
                <Button variant="bordered" size="sm">
                  <IconSettings {...iconProps} /> Manage
                </Button>
                <Button variant="accent" size="sm">
                  <IconExternalLink {...iconProps} /> Open
                </Button>
              </>
            }
          >
            Creu Design System
          </ContextCard>
        </div>
      </section>

      <section className="docs-section">
        <h2>Placements</h2>
        <div className="docs-canvas">
          <ContextCard
            variant="plain"
            placement="top-start"
            icon={<IconFolder size={20} stroke={1.75} aria-hidden />}
            title="Archive"
            description="Read-only snapshots from 2025."
            meta="Updated weekly"
          >
            Archive
          </ContextCard>
          <ContextCard
            variant="plain"
            placement="bottom-end"
            icon={<IconFolder size={20} stroke={1.75} aria-hidden />}
            title="Team space"
            description="Documents shared with your whole team."
            meta="12 members"
          >
            Team space
          </ContextCard>
        </div>
      </section>

      <section className="docs-section">
        <h2>With footer only</h2>
        <div className="docs-canvas">
          <ContextCard
            variant="bordered"
            width={280}
            icon={<IconFolder size={20} stroke={1.75} aria-hidden />}
            title="Scratchpad"
            footer={
              <Button variant="plain" size="sm">
                Clear notes
              </Button>
            }
          >
            Scratchpad
          </ContextCard>
          <ContextCard variant="bordered" disabled icon={<IconFolder size={20} stroke={1.75} aria-hidden />} title="Locked">
            Locked
          </ContextCard>
        </div>
      </section>
      <DocsCodeBlock code={contextCardCode} />
    </article>
  );
}
