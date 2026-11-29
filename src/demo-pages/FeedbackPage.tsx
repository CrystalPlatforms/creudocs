import { useState } from 'react';
import { Feedback } from '../creu';
import type { FeedbackPayload } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const feedbackCode = `import { Feedback } from '@crystalplatforms/creu';

<Feedback
  title="How was your first week?"
  submitLabel="Send"
  onSubmit={(payload) => console.log(payload.rating, payload.comment)}
/>`;

export default function FeedbackPage() {
  const [payload, setPayload] = useState<FeedbackPayload | null>(null);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Feedback</h1>
      </header>

      <section className="docs-section">
        <h2>Basic</h2>
        <div className="docs-canvas">
          <Feedback
            onSubmit={(value) => setPayload(value)}
          />
        </div>
        <p className="docs-hint">
          {payload
            ? `Sent: rating ${payload.rating}/5, comment "${payload.comment || '—'}"`
            : 'Last submission: nothing yet'}
        </p>
      </section>

      <section className="docs-section">
        <h2>Custom copy</h2>
        <div className="docs-canvas">
          <Feedback
            title="How was your first week?"
            submitLabel="Send"
            sentMessage="Got it — see you next Monday."
          >
            Your answers stay between you and your team lead.
          </Feedback>
        </div>
      </section>
      <DocsCodeBlock code={feedbackCode} />
    </article>
  );
}
