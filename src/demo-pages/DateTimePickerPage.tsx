import { useState } from 'react';
import { DateTimePicker, Pill, formatDate } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const dateTimePickerCode = `import { DateTimePicker } from '@crystalplatforms/creu';

<DateTimePicker
  defaultValue={new Date(2026, 5, 12, 14, 30)}
  clearable
  aria-label="Deadline"
/>`;

export default function DateTimePickerPage() {
  const [dateTime, setDateTime] = useState<Date | null>(null);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Date Time Picker</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <DateTimePicker aria-label="Date and time" />
          </div>
          <div className="docs-field docs-field--wide">
            <DateTimePicker defaultValue={new Date(2026, 5, 12, 14, 30)} clearable aria-label="Filled date and time" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <DateTimePicker value={dateTime} onValueChange={setDateTime} clearable aria-label="Controlled date and time" />
          </div>
          <Pill variant="accent">
            {dateTime ? `${formatDate(dateTime)}, ${dateTime.getHours()}:${String(dateTime.getMinutes()).padStart(2, '0')}` : 'Nothing picked'}
          </Pill>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <DateTimePicker disabled aria-label="Disabled date and time" />
          </div>
        </div>
      </section>
      <DocsCodeBlock code={dateTimePickerCode} />
    </article>
  );
}
