import { useState } from 'react';
import { SearchField, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const searchFieldCode = `import { SearchField } from '@crystalplatforms/creu';

<SearchField
  placeholder="Search components"
  onValueChange={(value) => console.log(value)}
/>`;

export default function SearchFieldPage() {
  const [query, setQuery] = useState('components');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Search Field</h1>
      </header>

        <section className="docs-section">
          <h2>Variants</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <SearchField placeholder="Search components" />
            </div>
            <div className="docs-field">
              <SearchField defaultValue="Hello world" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <SearchField size="sm" placeholder="Small" />
            </div>
            <div className="docs-field">
              <SearchField size="md" placeholder="Medium" />
            </div>
            <div className="docs-field">
              <SearchField size="lg" placeholder="Large" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <SearchField value={query} onValueChange={setQuery} />
            </div>
            <Pill variant="accent">{query ? `Looking for: ${query}` : 'Empty query'}</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <SearchField invalid defaultValue="???" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <SearchField disabled placeholder="Search is unavailable" />
            </div>
            <div className="docs-field">
              <SearchField disabled defaultValue="Locked query" />
            </div>
          </div>
        </section>
      <DocsCodeBlock code={searchFieldCode} />
    </article>
  );
}
