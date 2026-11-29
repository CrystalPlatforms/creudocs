import { IconAlignLeft, IconAlignCenter } from '@tabler/icons-react';
import { Toggle } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const toggleCode = `import { Toggle } from '@crystalplatforms/creu';

<Toggle defaultPressed>Bold</Toggle>
<Toggle onPressedChange={(pressed) => console.log(pressed)}>Italic</Toggle>`;

export default function TogglePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Toggle</h1>
      </header>

      <section className="docs-section">
        <h2>Variant 1</h2>
        <h3>Variants</h3>
        <div className="docs-canvas">
          <Toggle tone="neutral" defaultPressed>Variant 1</Toggle>
          <Toggle tone="neutral">Variant 1</Toggle>
        </div>
        <h3>Sizes</h3>
        <div className="docs-canvas">
          <Toggle tone="neutral" size="sm">Small</Toggle>
          <Toggle tone="neutral" size="md">Medium</Toggle>
          <Toggle tone="neutral" size="lg">Large</Toggle>
        </div>
        <h3>With leading icon</h3>
        <div className="docs-canvas">
          <Toggle tone="neutral" leading={<IconAlignLeft {...iconProps} />} defaultPressed>
            Left
          </Toggle>
          <Toggle tone="neutral" leading={<IconAlignCenter {...iconProps} />}>
            Center
          </Toggle>
        </div>
        <h3>Disabled</h3>
        <div className="docs-canvas">
          <Toggle tone="neutral" disabled>
            Disabled
          </Toggle>
          <Toggle tone="neutral" disabled defaultPressed>
            Disabled pressed
          </Toggle>
        </div>
      </section>

      <section className="docs-section">
        <h2>Variant 2</h2>
        <h3>Variants</h3>
        <div className="docs-canvas">
          <Toggle defaultPressed>Variant 2</Toggle>
          <Toggle>Variant 2</Toggle>
          <Toggle variant="destructive" defaultPressed>Destructive</Toggle>
          <Toggle variant="destructive">Destructive</Toggle>
        </div>
        <h3>Sizes</h3>
        <div className="docs-canvas">
          <Toggle size="sm">Small variant 2</Toggle>
          <Toggle size="md">Medium variant 2</Toggle>
          <Toggle size="lg">Large 2</Toggle>
        </div>
        <h3>With leading icon</h3>
        <div className="docs-canvas">
          <Toggle leading={<IconAlignLeft {...iconProps} />} defaultPressed>
            Left variant 2
          </Toggle>
          <Toggle leading={<IconAlignCenter {...iconProps} />}>
            Center variant 2
          </Toggle>
        </div>
        <h3>Disabled</h3>
        <div className="docs-canvas">
          <Toggle disabled>Variant 2 disabled</Toggle>
          <Toggle disabled defaultPressed>
            Variant 2 disabled pressed
          </Toggle>
        </div>
      </section>
      <DocsCodeBlock code={toggleCode} />
    </article>
  );
}
