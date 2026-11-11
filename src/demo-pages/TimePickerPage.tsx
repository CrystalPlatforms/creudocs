import { TimePicker } from '../creu';

export default function TimePickerPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Time Picker</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <TimePicker aria-label="Time" />
          </div>
          <div className="docs-field">
            <TimePicker defaultValue="09:30" aria-label="Filled time" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <TimePicker size="sm" aria-label="Small time picker" />
          </div>
          <div className="docs-field">
            <TimePicker size="md" aria-label="Medium time picker" />
          </div>
          <div className="docs-field">
            <TimePicker size="lg" aria-label="Large time picker" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Clearable</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <TimePicker defaultValue="17:45" clearable aria-label="Clearable time picker" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <div className="docs-field">
            <TimePicker disabled aria-label="Disabled time picker" />
          </div>
          <div className="docs-field">
            <TimePicker disabled defaultValue="12:00" aria-label="Disabled filled time picker" />
          </div>
        </div>
      </section>
    </article>
  );
}
