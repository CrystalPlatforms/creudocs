import { IconAlignCenter, IconAlignLeft, IconAlignRight } from '@tabler/icons-react';
import { Button, ButtonGroup } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { size: 16, stroke: 1.75 } as const;

const buttonGroupCode = `import { Button, ButtonGroup } from '@crystalplatforms/creu';

<ButtonGroup>
  <Button variant="accent">Save</Button>
  <Button>Save as copy</Button>
  <Button variant="destructive">Delete</Button>
</ButtonGroup>`;

export default function ButtonGroupPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Button Group</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <ButtonGroup>
            <Button>Day</Button>
            <Button>Week</Button>
            <Button>Month</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="accent">Save</Button>
            <Button>Save as copy</Button>
            <Button variant="destructive">Delete</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="plain">Left</Button>
            <Button variant="plain">Center</Button>
            <Button variant="plain">Right</Button>
          </ButtonGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <ButtonGroup size="sm">
            <Button>Small</Button>
            <Button>Group</Button>
          </ButtonGroup>
          <ButtonGroup size="md">
            <Button>Medium</Button>
            <Button>Group</Button>
          </ButtonGroup>
          <ButtonGroup size="lg">
            <Button>Large</Button>
            <Button>Group</Button>
          </ButtonGroup>
        </div>
        <p className="docs-note">
          Buttons inherit size from the group; an explicit size on a Button
          still wins.
        </p>
      </section>

      <section className="docs-section">
        <h2>With icons</h2>
        <div className="docs-canvas">
          <ButtonGroup>
            <Button leading={<IconAlignLeft {...iconProps} />}>Left</Button>
            <Button leading={<IconAlignCenter {...iconProps} />}>Center</Button>
            <Button leading={<IconAlignRight {...iconProps} />}>Right</Button>
          </ButtonGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Icons</h2>
        <div className="docs-canvas">
          <ButtonGroup>
            <Button aria-label="Align left" leading={<IconAlignLeft {...iconProps} />} />
            <Button aria-label="Align center" leading={<IconAlignCenter {...iconProps} />} />
            <Button aria-label="Align right" leading={<IconAlignRight {...iconProps} />} />
          </ButtonGroup>
        </div>
      </section>
      <DocsCodeBlock code={buttonGroupCode} />
    </article>
  );
}
