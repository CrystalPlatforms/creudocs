import { useState } from 'react';
import { DatePicker, Pill, formatDate } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const datePickerCode = `import { DatePicker } from '@crystalplatforms/creu';

<DatePicker
  clearable
  onValueChange={(date) => console.log(date)}
  aria-label="Date"
/>`;

export default function DatePickerPage() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Date Picker</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <DatePicker aria-label="Date" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <DatePicker size="sm" aria-label="Small date picker" />
          </div>
          <div className="docs-field">
            <DatePicker size="md" aria-label="Medium date picker" />
          </div>
          <div className="docs-field">
            <DatePicker size="lg" aria-label="Large date picker" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Clearable</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <DatePicker defaultValue={new Date(2026, 11, 31)} clearable aria-label="Clearable date picker" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <DatePicker value={date} onValueChange={setDate} clearable aria-label="Controlled date picker" />
          </div>
          <Pill variant="accent">{date ? formatDate(date) : 'No date'}</Pill>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <DatePicker disabled aria-label="Disabled date picker" />
          </div>
          <div className="docs-field">
            <DatePicker disabled defaultValue={new Date(2026, 0, 1)} aria-label="Disabled filled date picker" />
          </div>
        </div>
      </section>
      <DocsCodeBlock code={datePickerCode} />
    </article>
  );
}
