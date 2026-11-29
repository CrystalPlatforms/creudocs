import { useState } from 'react';
import { Switch, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const switchCode = `import { Switch } from '@crystalplatforms/creu';

<Switch defaultChecked>Weekly digest</Switch>
<Switch onCheckedChange={(checked) => console.log(checked)}>Auto-save</Switch>`;

export default function SwitchPage() {
  const [autoSave, setAutoSave] = useState(true);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Switch</h1>
      </header>

        <section className="docs-section">
          <h2>States</h2>
          <div className="docs-canvas">
            <Switch>Email notifications</Switch>
            <Switch defaultChecked>Email notifications</Switch>
            <Switch defaultChecked>Without label</Switch>
            <Switch>Without label</Switch>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <Switch size="sm" defaultChecked>Small</Switch>
            <Switch size="md" defaultChecked>Medium</Switch>
            <Switch size="sm">Small</Switch>
            <Switch size="md">Medium</Switch>
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <Switch checked={autoSave} onCheckedChange={setAutoSave}>
              Auto-save
            </Switch>
            <Pill variant="accent">{autoSave ? 'Auto-save is on' : 'Auto-save is off'}</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <Switch disabled>Disabled off</Switch>
            <Switch disabled defaultChecked>Disabled on</Switch>
          </div>
        </section>
      <DocsCodeBlock code={switchCode} />
    </article>
  );
}
