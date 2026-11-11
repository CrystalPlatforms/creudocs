import { Textarea } from '../creu';

export default function TextareaPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Textarea</h1>
      </header>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Textarea size="sm" placeholder="Small" />
            </div>
            <div className="docs-field">
              <Textarea size="md" placeholder="Medium" />
            </div>
            <div className="docs-field">
              <Textarea size="lg" placeholder="Large" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Rows</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Textarea rows={2} defaultValue="Two rows." />
            </div>
            <div className="docs-field">
              <Textarea rows={6} defaultValue={'Six rows.\nResize me — vertical only.'} />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Textarea invalid placeholder="This field has an error" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <Textarea disabled defaultValue="Disabled textarea with content." />
            </div>
          </div>
        </section>
    </article>
  );
}
