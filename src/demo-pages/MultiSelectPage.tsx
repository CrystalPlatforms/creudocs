import { useState } from 'react';
import { MultiSelect, Pill, type MultiSelectOption } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const tools: MultiSelectOption[] = [
  { value: 'figma', label: 'Figma' },
  { value: 'blender', label: 'Blender' },
  { value: 'notion', label: 'Notion' },
  { value: 'linear', label: 'Linear' },
  { value: 'slack', label: 'Slack' },
  { value: 'obsidian', label: 'Obsidian' },
];

const projects: MultiSelectOption[] = [
  { value: 'design-system', label: 'Design System Migration' },
  { value: 'mobile', label: 'Mobile App Rewrite' },
  { value: 'docs', label: 'Documentation Portal' },
  { value: 'infra', label: 'Infrastructure Upgrade' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'i18n', label: 'Internationalisation' },
];

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;

const fourProjects = ['design-system', 'mobile', 'docs', 'infra'];

const multiSelectCode = `import { MultiSelect } from '@crystalplatforms/creu';

<MultiSelect
  options={[
    { value: 'figma', label: 'Figma' },
    { value: 'notion', label: 'Notion' },
  ]}
  defaultValue={['figma']}
  maxVisibleChips={2}
  aria-label="Tools"
/>`;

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
        <h2>Sizes</h2>
        <div className="docs-canvas" style={column}>
          <div className="docs-field docs-field--wide">
            <MultiSelect options={projects} defaultValue={fourProjects} size="sm" aria-label="Small multi select" />
          </div>
          <div className="docs-field docs-field--wide">
            <MultiSelect options={projects} defaultValue={fourProjects} size="md" aria-label="Medium multi select" />
          </div>
          <div className="docs-field docs-field--wide">
            <MultiSelect options={projects} defaultValue={fourProjects} size="lg" aria-label="Large multi select" />
          </div>
        </div>
        <p className="docs-note">As many chips are shown as fit the field; the rest collapse into a +N badge that names the hidden items on hover. The count follows the field width, so long names collapse sooner.</p>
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
      <DocsCodeBlock code={multiSelectCode} />
    </article>
  );
}
