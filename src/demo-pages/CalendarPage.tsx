import { useState } from 'react';
import { Calendar, Pill, formatDate } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const calendarCode = `import { Calendar } from '@crystalplatforms/creu';

<Calendar
  defaultValue={new Date()}
  onValueChange={(date) => console.log(date)}
  aria-label="Calendar"
/>`;

export default function CalendarPage() {
  const [selected, setSelected] = useState<Date | null>(new Date());

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Calendar</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <Calendar aria-label="Calendar" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas">
          <Calendar value={selected} onValueChange={setSelected} aria-label="Controlled calendar" />
          <Pill variant="accent">{selected ? formatDate(selected) : 'No date'}</Pill>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <Calendar disabled aria-label="Disabled calendar" />
        </div>
      </section>
      <DocsCodeBlock code={calendarCode} />
    </article>
  );
}
