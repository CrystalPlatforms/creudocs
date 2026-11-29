import { useState } from 'react';
import { Select, Pill, type SelectOption } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const frameworks: SelectOption[] = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid', disabled: true },
  { value: 'angular', label: 'Angular' },
  { value: 'preact', label: 'Preact' },
];

const selectCode = `import { Select } from '@crystalplatforms/creu';

<Select
  options={[
    { value: 'react', label: 'React' },
    { value: 'svelte', label: 'Svelte' },
  ]}
  defaultValue="react"
  clearable
  aria-label="Framework"
/>`;

export default function SelectPage() {
  const [framework, setFramework] = useState<string | null>('react');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Select</h1>
      </header>

        <section className="docs-section">
          <h2>States</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Select options={frameworks} placeholder="Pick a framework" aria-label="Framework" />
            </div>
            <div className="docs-field">
              <Select options={frameworks} defaultValue="svelte" aria-label="Framework filled" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Select size="sm" options={frameworks} aria-label="Small select" />
            </div>
            <div className="docs-field">
              <Select size="md" options={frameworks} aria-label="Medium select" />
            </div>
            <div className="docs-field">
              <Select size="lg" options={frameworks} aria-label="Large select" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Clearable</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Select options={frameworks} defaultValue="vue" clearable aria-label="Clearable framework" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Select options={frameworks} value={framework} onValueChange={setFramework} clearable aria-label="Controlled framework" />
            </div>
            <Pill variant="accent">{framework ?? 'Nothing selected'}</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Select options={frameworks} invalid placeholder="Required field" aria-label="Invalid select" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Select options={frameworks} disabled placeholder="Disabled" aria-label="Disabled select" />
            </div>
            <div className="docs-field">
              <Select options={frameworks} disabled defaultValue="react" aria-label="Disabled filled select" />
            </div>
          </div>
        </section>
      <DocsCodeBlock code={selectCode} />
    </article>
  );
}
