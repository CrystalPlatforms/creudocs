import { Trace } from '../creu';
import type { TraceStep } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const inProgress: TraceStep[] = [
  { id: 'think', label: 'Thinking about how to approach the task…', status: 'ok', duration: '1.2 s' },
  { id: 'search', label: 'Searching files', detail: 'grep "parseRequest" — 3 matches', status: 'ok', duration: '0.4 s' },
  { id: 'read', label: 'Reading src/api/parse.ts', detail: 'lines 40–72', status: 'ok', duration: '0.2 s' },
  { id: 'test', label: 'Running tests', detail: 'npm test — 2 failing', status: 'error', duration: '3.1 s' },
  { id: 'fix', label: 'Fixing parseRequest error handling', status: 'running' },
  { id: 'review', label: 'Reviewing the diff', status: 'pending' },
];

const done: TraceStep[] = [
  { id: 'think', label: 'Planning the migration', status: 'ok', duration: '0.8 s' },
  { id: 'edit', label: 'Updating tokens.css', status: 'ok', duration: '0.3 s' },
  { id: 'verify', label: 'Verifying build', detail: 'vite build — ok', status: 'ok', duration: '4.2 s' },
];

const traceCode = `import { Trace } from '@crystalplatforms/creu';

<Trace
  aria-label="Deployment trace"
  steps={[
    { id: 'build', label: 'Building the app', detail: 'vite build', status: 'ok', duration: '4.2 s' },
    { id: 'test', label: 'Running tests', detail: '86 passed', status: 'ok', duration: '12.4 s' },
    { id: 'deploy', label: 'Deploying to production', status: 'running' },
  ]}
/>`;

export default function TracePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Trace</h1>
      </header>

      <section className="docs-section">
        <h2>Run in progress</h2>
        <div className="docs-canvas">
          <Trace steps={inProgress} />
        </div>
      </section>

      <section className="docs-section">
        <h2>Completed run</h2>
        <div className="docs-canvas">
          <Trace steps={done} />
        </div>
      </section>
      <DocsCodeBlock code={traceCode} />
    </article>
  );
}
