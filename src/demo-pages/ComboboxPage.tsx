import { useState } from 'react';
import { Combobox, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const countries = [
  'Poland', 'Germany', 'France', 'Spain', 'Italy', 'Portugal',
  'Netherlands', 'Belgium', 'Austria', 'Czechia', 'Slovakia', 'Sweden',
];

const countryOptions = countries.map((name) => ({ value: name, label: name }));

const comboboxCode = `import { Combobox } from '@crystalplatforms/creu';

<Combobox
  options={[
    { value: 'france', label: 'France' },
    { value: 'spain', label: 'Spain' },
  ]}
  placeholder="Type a country…"
  aria-label="Country"
/>`;

export default function ComboboxPage() {
  const [country, setCountry] = useState<string | null>('Poland');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Combobox</h1>
      </header>

        <section className="docs-section">
          <h2>States</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Combobox options={countryOptions} placeholder="Type a country…" aria-label="Country" />
            </div>
            <div className="docs-field">
              <Combobox options={countryOptions} defaultValue="France" aria-label="Filled country" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Combobox size="sm" options={countryOptions} aria-label="Small combobox" />
            </div>
            <div className="docs-field">
              <Combobox size="md" options={countryOptions} aria-label="Medium combobox" />
            </div>
            <div className="docs-field">
              <Combobox size="lg" options={countryOptions} aria-label="Large combobox" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>No matches</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Combobox options={[{ value: 'react', label: 'React' }]} placeholder="Try typing 'vue'…" emptyMessage="Nothing found" aria-label="Combobox with empty message" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Combobox options={countryOptions} value={country} onValueChange={setCountry} placeholder="Type a country…" aria-label="Controlled country" />
            </div>
            <Pill variant="accent">{country ?? 'Nothing selected'}</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Combobox options={countryOptions} invalid placeholder="Required field" aria-label="Invalid combobox" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Combobox options={countryOptions} disabled placeholder="Disabled" aria-label="Disabled combobox" />
            </div>
            <div className="docs-field">
              <Combobox options={countryOptions} disabled defaultValue="Spain" aria-label="Disabled filled combobox" />
            </div>
          </div>
        </section>
      <DocsCodeBlock code={comboboxCode} />
    </article>
  );
}
