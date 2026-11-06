import { IconAlignLeft, IconAlignCenter, IconAlignRight } from '@tabler/icons-react';
import { Toggle, ToggleGroup } from '../creu';
import CollapsibleSection from '../components/CollapsibleSection';

const iconProps = { size: 16, stroke: 1.75, 'aria-hidden': true } as const;

export default function ToggleGroupPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Toggle Group</h1>
      </header>

      <CollapsibleSection title="Variant 1">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <ToggleGroup tone="neutral" defaultValue="week">
              <Toggle value="day">Day</Toggle>
              <Toggle value="week">Week</Toggle>
              <Toggle value="month">Month</Toggle>
            </ToggleGroup>
            <ToggleGroup tone="neutral">
              <Toggle value="day">Day</Toggle>
              <Toggle value="week">Week</Toggle>
              <Toggle value="month">Month</Toggle>
            </ToggleGroup>
          </div>
          <p className="docs-note">Clicking the pressed item releases it.</p>
        </section>

        <section className="docs-section">
          <h2>Multiple</h2>
          <div className="docs-canvas">
            <ToggleGroup type="multiple" tone="neutral" defaultValue={['left']}>
              <Toggle value="left" aria-label="Align left" leading={<IconAlignLeft {...iconProps} />} />
              <Toggle value="center" aria-label="Align center" leading={<IconAlignCenter {...iconProps} />} />
              <Toggle value="right" aria-label="Align right" leading={<IconAlignRight {...iconProps} />} />
            </ToggleGroup>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <ToggleGroup tone="neutral" size="sm">
              <Toggle value="sm-a">Small</Toggle>
              <Toggle value="sm-b">Group</Toggle>
            </ToggleGroup>
            <ToggleGroup tone="neutral" size="md">
              <Toggle value="md-a">Medium</Toggle>
              <Toggle value="md-b">Group</Toggle>
            </ToggleGroup>
            <ToggleGroup tone="neutral" size="lg">
              <Toggle value="lg-a">Large</Toggle>
              <Toggle value="lg-b">Group</Toggle>
            </ToggleGroup>
          </div>
        </section>
      </CollapsibleSection>

      <CollapsibleSection title="Variant 2">
        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <ToggleGroup defaultValue="week">
              <Toggle value="day">Day</Toggle>
              <Toggle value="week">Week</Toggle>
              <Toggle value="month">Month</Toggle>
            </ToggleGroup>
            <ToggleGroup>
              <Toggle value="day">Day</Toggle>
              <Toggle value="week">Week</Toggle>
              <Toggle value="month">Month</Toggle>
            </ToggleGroup>
          </div>
        </section>

        <section className="docs-section">
          <h2>Multiple</h2>
          <div className="docs-canvas">
            <ToggleGroup type="multiple" defaultValue={['bold']}>
              <Toggle value="bold">Bold</Toggle>
              <Toggle value="italic">Italic</Toggle>
              <Toggle value="underline">Underline</Toggle>
            </ToggleGroup>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <ToggleGroup size="sm">
              <Toggle value="sm2-a">Small variant 2</Toggle>
              <Toggle value="sm2-b">Group</Toggle>
            </ToggleGroup>
            <ToggleGroup size="md">
              <Toggle value="md2-a">Medium variant 2</Toggle>
              <Toggle value="md2-b">Group</Toggle>
            </ToggleGroup>
            <ToggleGroup size="lg">
              <Toggle value="lg2-a">Large variant 2</Toggle>
              <Toggle value="lg2-b">Group</Toggle>
            </ToggleGroup>
          </div>
          <p className="docs-note">Toggles inherit size and tone from the group.</p>
        </section>
      </CollapsibleSection>
    </article>
  );
}
