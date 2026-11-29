import { FormField, Input, Textarea, Checkbox } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const formFieldCode = `import { FormField, Input } from '@crystalplatforms/creu';

<FormField
  label="Display name"
  description="Shown on your public profile."
  required
>
  <Input placeholder="Ada Lovelace" />
</FormField>`;

export default function FormFieldPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Form Field</h1>
      </header>

        <section className="docs-section">
          <h2>Label and description</h2>
          <div className="docs-canvas">
            <FormField
              className="docs-field"
              label="Display name"
              description="Shown on your public profile."
            >
              <Input placeholder="Ada Lovelace" />
            </FormField>
          </div>
        </section>

        <section className="docs-section">
          <h2>Required</h2>
          <div className="docs-canvas">
            <FormField className="docs-field" label="Email" required>
              <Input type="email" placeholder="you@example.com" />
            </FormField>
          </div>
        </section>

        <section className="docs-section">
          <h2>Without label</h2>
          <div className="docs-canvas">
            <FormField className="docs-field" description="We only use it for order updates.">
              <Input type="email" placeholder="Email address" />
            </FormField>
          </div>
        </section>

        <section className="docs-section">
          <h2>Error</h2>
          <div className="docs-canvas">
            <FormField className="docs-field" label="Email" error="Enter a valid email address.">
              <Input type="email" defaultValue="not-an-email" />
            </FormField>
            <FormField className="docs-field" label="Bio" description="Up to 200 characters." error="Bio is required.">
              <Textarea placeholder="Tell us about yourself" />
            </FormField>
          </div>
        </section>

        <section className="docs-section">
          <h2>With checkbox</h2>
          <div className="docs-canvas">
            <FormField
              className="docs-field"
              label="Consent"
              description="Required before creating an account."
              error="You must accept the terms."
            >
              <Checkbox defaultChecked={false}>I accept the terms of service</Checkbox>
            </FormField>
          </div>
        </section>
      <DocsCodeBlock code={formFieldCode} />
    </article>
  );
}
