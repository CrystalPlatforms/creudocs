import { useState } from 'react';
import { MultiSelect, Pill, type MultiSelectOption } from '../creu';

const tools: MultiSelectOption[] = [
  { value: 'figma', label: 'Figma' },
  { value: 'blender', label: 'Blender' },
  { value: 'notion', label: 'Notion' },
  { value: 'linear', label: 'Linear' },
  { value: 'slack', label: 'Slack' },
  { value: 'obsidian', label: 'Obsidian' },
];

export default function MultiSelectPage() {
  const [toolsSelected, setToolsSelected] = useState<string[]>(['figma', 'linear']);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Multi Select</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <MultiSelect options={tools} defaultValue={['figma', 'blender', 'notion', 'linear', 'slack']} maxVisibleChips={2} aria-label="Tools" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Clearable</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <MultiSelect options={tools} defaultValue={['notion', 'slack']} clearable aria-label="Clearable tools" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <MultiSelect options={tools} value={toolsSelected} onValueChange={setToolsSelected} aria-label="Controlled tools" />
          </div>
          <Pill variant="accent">{toolsSelected.length > 0 ? toolsSelected.join(', ') : 'Nothing selected'}</Pill>
        </div>
      </section>

      <section className="docs-section">
        <h2>Invalid</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <MultiSelect options={tools} invalid placeholder="Pick at least one" aria-label="Invalid multi select" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <MultiSelect options={tools} disabled placeholder="Disabled" aria-label="Disabled multi select" />
          </div>
          <div className="docs-field">
            <MultiSelect options={tools} disabled defaultValue={['figma', 'obsidian']} aria-label="Disabled filled multi select" />
          </div>
        </div>
      </section>
    </article>
  );
}
