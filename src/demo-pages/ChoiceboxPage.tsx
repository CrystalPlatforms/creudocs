import { ChoiceboxGroup, Choicebox } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const choiceboxCode = `import { Choicebox, ChoiceboxGroup } from '@crystalplatforms/creu';

<ChoiceboxGroup type="multiple" aria-label="Extras">
  <Choicebox value="gift" title="Add gift wrap" />
  <Choicebox value="receipt" title="Paper receipt" />
</ChoiceboxGroup>`;

export default function ChoiceboxPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Choicebox</h1>
      </header>

      <section className="docs-section">
        <h2>Single</h2>
        <div className="docs-canvas">
          <ChoiceboxGroup defaultValue="free" className="docs-field" aria-label="Plan">
            <Choicebox value="free" title="Free" description="For hobby projects and trying things out." />
            <Choicebox value="pro" title="Pro" description="Unlimited projects, priority support." />
          </ChoiceboxGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Multiple</h2>
        <div className="docs-canvas">
          <ChoiceboxGroup type="multiple" defaultValue={['docs']} className="docs-field" aria-label="Included modules">
            <Choicebox value="docs" title="Documentation site" description="Guides and component demos." />
            <Choicebox value="library" title="Component library" description="The creu package itself." />
            <Choicebox value="tokens" title="Design tokens" description="Colors, shadows and motion." />
          </ChoiceboxGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Horizontal</h2>
        <div className="docs-canvas">
          <ChoiceboxGroup orientation="horizontal" aria-label="Delivery">
            <Choicebox value="email" title="Email" description="Within 24 hours." />
            <Choicebox value="cloud" title="Cloud sync" description="Instant, always available." />
          </ChoiceboxGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Without description</h2>
        <div className="docs-canvas">
          <ChoiceboxGroup type="multiple" aria-label="Extras">
            <Choicebox value="gift" title="Add gift wrap" />
            <Choicebox value="receipt" title="Paper receipt" />
          </ChoiceboxGroup>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <ChoiceboxGroup defaultValue="locked" disabled className="docs-field" aria-label="Disabled plan">
            <Choicebox value="locked" title="Enterprise" description="Talk to sales to enable." />
            <Choicebox value="pro" title="Pro" description="Available right now." />
          </ChoiceboxGroup>
        </div>
      </section>
      <DocsCodeBlock code={choiceboxCode} />
    </article>
  );
}
