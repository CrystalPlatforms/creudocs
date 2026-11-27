import { useState } from 'react';
import { Questionnaire } from '../creu';
import type { QuestionnaireItem } from '../creu';

const items: QuestionnaireItem[] = [
  {
    id: 'role',
    question: 'How do you use CreuDocs?',
    type: 'single',
    options: ['Design system work', 'App development', 'Evaluating', 'Other'],
    required: true,
  },
  {
    id: 'score',
    question: 'How likely are you to recommend Creu?',
    type: 'scale',
    description: '1 — not likely, 5 — very likely',
  },
  {
    id: 'wish',
    question: 'Which component should we build next?',
    type: 'text',
    placeholder: 'Chart',
  },
];

export default function QuestionnairePage() {
  const [values, setValues] = useState<Record<string, string> | null>(null);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Questionnaire</h1>
      </header>

      <section className="docs-section">
        <h2>Survey</h2>
        <div className="docs-canvas">
          <Questionnaire
            title="Tell us about your setup"
            items={items}
            submitLabel="Send answers"
            onSubmit={(result) => setValues(result)}
          />
        </div>
        <p className="docs-hint">
          {values
            ? `Received: ${Object.keys(values).length} answers`
            : 'Last submission: nothing yet'}
        </p>
      </section>
    </article>
  );
}
