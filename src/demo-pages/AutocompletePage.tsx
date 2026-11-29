import { useState } from 'react';
import { Autocomplete, Pill } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const commands = [
  'npm install', 'npm run dev', 'npm run build', 'npm run typecheck',
  'git status', 'git commit', 'git push', 'git pull',
  'npx create-vite', 'node --version',
];

const autocompleteCode = `import { Autocomplete } from '@crystalplatforms/creu';

<Autocomplete
  options={['git commit', 'git push', 'git rebase']}
  placeholder="Type a command…"
  aria-label="Command"
/>`;

export default function AutocompletePage() {
  const [command, setCommand] = useState('npm run dev');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Autocomplete</h1>
      </header>

        <section className="docs-section">
          <h2>States</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Autocomplete options={commands} placeholder="Type a command…" aria-label="Command" />
            </div>
            <div className="docs-field">
              <Autocomplete options={commands} defaultValue="git" aria-label="Filled command" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Autocomplete size="sm" options={commands} aria-label="Small autocomplete" />
            </div>
            <div className="docs-field">
              <Autocomplete size="md" options={commands} aria-label="Medium autocomplete" />
            </div>
            <div className="docs-field">
              <Autocomplete size="lg" options={commands} aria-label="Large autocomplete" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Free text</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Autocomplete options={commands} placeholder="Suggestions are optional — type anything" aria-label="Free text command" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Controlled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Autocomplete options={commands} value={command} onValueChange={setCommand} aria-label="Controlled command" />
            </div>
            <Pill variant="accent">{command || 'Empty'}</Pill>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Autocomplete options={commands} invalid placeholder="Required field" aria-label="Invalid autocomplete" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Autocomplete options={commands} disabled placeholder="Disabled" aria-label="Disabled autocomplete" />
            </div>
            <div className="docs-field">
              <Autocomplete options={commands} disabled defaultValue="npm install" aria-label="Disabled filled autocomplete" />
            </div>
          </div>
        </section>
      <DocsCodeBlock code={autocompleteCode} />
    </article>
  );
}
