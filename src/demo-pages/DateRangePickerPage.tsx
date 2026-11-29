import { useState } from 'react';
import { DateRangePicker, Pill, formatDate } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const dateRangePickerCode = `import { DateRangePicker } from '@crystalplatforms/creu';

<DateRangePicker
  defaultValue={[new Date(2026, 5, 8), new Date(2026, 5, 15)]}
  clearable
  aria-label="Stay dates"
/>`;

export default function DateRangePickerPage() {
  const [range, setRange] = useState<[Date | null, Date | null]>([null, null]);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Date Range Picker</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <div className="docs-field docs-field--wide">
            <DateRangePicker aria-label="Date range" />
          </div>
          <div className="docs-field docs-field--wide">
            <DateRangePicker defaultValue={[new Date(2026, 5, 8), new Date(2026, 5, 15)]} clearable aria-label="Filled date range" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <DateRangePicker value={range} onValueChange={setRange} aria-label="Controlled date range" />
          </div>
          <Pill variant="accent">
            {range[0] && range[1] ? `${formatDate(range[0])} – ${formatDate(range[1])}` : 'Pick both days'}
          </Pill>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <DateRangePicker disabled aria-label="Disabled date range" />
          </div>
          <div className="docs-field docs-field--wide">
            <DateRangePicker disabled defaultValue={[new Date(2026, 5, 1), new Date(2026, 5, 7)]} aria-label="Disabled filled date range" />
          </div>
        </div>
      </section>
      <DocsCodeBlock code={dateRangePickerCode} />
    </article>
  );
}
