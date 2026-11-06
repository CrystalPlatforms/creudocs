import { IconAlignLeft, IconAlignCenter } from '@tabler/icons-react';
import { Toggle } from '../creu';
import CollapsibleSection from '../components/CollapsibleSection';

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

export default function TogglePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Toggle</h1>
      </header>

      <CollapsibleSection title="Variant 1">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <Toggle tone="neutral" defaultPressed>Variant 1</Toggle>
            <Toggle tone="neutral">Variant 1</Toggle>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <Toggle tone="neutral" size="sm">Small</Toggle>
            <Toggle tone="neutral" size="md">Medium</Toggle>
            <Toggle tone="neutral" size="lg">Large</Toggle>
          </div>
        </section>

        <section className="docs-section">
          <h2>With leading icon</h2>
          <div className="docs-canvas">
            <Toggle tone="neutral" leading={<IconAlignLeft {...iconProps} />} defaultPressed>
              Left
            </Toggle>
            <Toggle tone="neutral" leading={<IconAlignCenter {...iconProps} />}>
              Center
            </Toggle>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <Toggle tone="neutral" disabled>
              Disabled
            </Toggle>
            <Toggle tone="neutral" disabled defaultPressed>
              Disabled pressed
            </Toggle>
          </div>
        </section>
      </CollapsibleSection>

      <CollapsibleSection title="Variant 2">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <Toggle defaultPressed>Variant 2</Toggle>
            <Toggle>Variant 2</Toggle>
            <Toggle variant="destructive" defaultPressed>Destructive</Toggle>
            <Toggle variant="destructive">Destructive</Toggle>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <Toggle size="sm">Small variant 2</Toggle>
            <Toggle size="md">Medium variant 2</Toggle>
            <Toggle size="lg">Large 2</Toggle>
          </div>
        </section>

        <section className="docs-section">
          <h2>With leading icon</h2>
          <div className="docs-canvas">
            <Toggle leading={<IconAlignLeft {...iconProps} />} defaultPressed>
              Left variant 2
            </Toggle>
            <Toggle leading={<IconAlignCenter {...iconProps} />}>
              Center variant 2
            </Toggle>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <Toggle disabled>Variant 2 disabled</Toggle>
            <Toggle disabled defaultPressed>
              Variant 2 disabled pressed
            </Toggle>
          </div>
        </section>
      </CollapsibleSection>
    </article>
  );
}
