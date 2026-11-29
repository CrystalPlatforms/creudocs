import { useState } from 'react';
import { RadioGroup, Radio, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const radioGroupCode = `import { Radio, RadioGroup } from '@crystalplatforms/creu';

<RadioGroup defaultValue="dark" aria-label="Theme">
  <Radio value="light">Light</Radio>
  <Radio value="dark">Dark</Radio>
  <Radio value="system">System</Radio>
</RadioGroup>`;

export default function RadioGroupPage() {
  const [plan, setPlan] = useState('pro');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Radio Group</h1>
      </header>

        <section className="docs-section">
          <h2>Orientation</h2>
          <div className="docs-canvas">
            <RadioGroup defaultValue="light" aria-label="Theme">
              <Radio value="light">Light</Radio>
              <Radio value="dark">Dark</Radio>
              <Radio value="system">System</Radio>
            </RadioGroup>
            <RadioGroup orientation="horizontal" defaultValue="daily" aria-label="Digest frequency">
              <Radio value="daily">Daily</Radio>
              <Radio value="weekly">Weekly</Radio>
              <Radio value="monthly">Monthly</Radio>
            </RadioGroup>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <RadioGroup size="sm" defaultValue="a" aria-label="Small group">
              <Radio value="a">Small</Radio>
              <Radio value="b">Group</Radio>
            </RadioGroup>
            <RadioGroup size="md" defaultValue="a" aria-label="Medium group">
              <Radio value="a">Medium</Radio>
              <Radio value="b">Group</Radio>
            </RadioGroup>
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan">
              <Radio value="free">Free</Radio>
              <Radio value="pro">Pro</Radio>
              <Radio value="team">Team</Radio>
            </RadioGroup>
            <Pill variant="accent">{plan} plan</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <RadioGroup defaultValue="kept" aria-label="Disabled group">
              <Radio value="kept">Selected and disabled</Radio>
              <Radio value="other" disabled>Disabled option</Radio>
              <Radio value="normal">Normal option</Radio>
            </RadioGroup>
          </div>
        </section>
      <DocsCodeBlock code={radioGroupCode} />
    </article>
  );
}
