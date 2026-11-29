import { useState } from 'react';
import { Form, FormField, Input, Switch, Button, Note } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const formCode = `import { Button, Form, FormField, Input } from '@crystalplatforms/creu';

<Form>
  <FormField label="Username">
    <Input placeholder="mrystal" />
  </FormField>
  <FormField label="Password">
    <Input type="password" placeholder="••••••••" />
  </FormField>
  <Button type="submit" variant="accent">Sign in</Button>
</Form>`;

export default function FormPage() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Form</h1>
      </header>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <Form size="sm" className="docs-field">
              <FormField label="Name">
                <Input placeholder="Small spacing" />
              </FormField>
              <FormField label="Email">
                <Input type="email" placeholder="you@example.com" />
              </FormField>
            </Form>
            <Form size="md" className="docs-field">
              <FormField label="Name">
                <Input placeholder="Medium spacing" />
              </FormField>
              <FormField label="Email">
                <Input type="email" placeholder="you@example.com" />
              </FormField>
            </Form>
            <Form size="lg" className="docs-field">
              <FormField label="Name">
                <Input placeholder="Large spacing" />
              </FormField>
              <FormField label="Email">
                <Input type="email" placeholder="you@example.com" />
              </FormField>
            </Form>
          </div>
        </section>

        <section className="docs-section">
          <h2>Submit</h2>
          <div className="docs-canvas">
            <Form className="docs-field" onSubmit={() => setSubmitted(`Signed in at ${new Date().toLocaleTimeString()}`)}>
              <FormField label="Username">
                <Input placeholder="mrystal" />
              </FormField>
              <FormField label="Password">
                <Input type="password" placeholder="••••••••" />
              </FormField>
              <Button type="submit" variant="accent">Sign in</Button>
            </Form>
            {submitted ? <Note variant="accent">{submitted}</Note> : null}
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <Form disabled className="docs-field">
              <FormField label="Username">
                <Input placeholder="Whole form is disabled" />
              </FormField>
              <FormField label="Newsletter">
                <Switch defaultChecked>Weekly digest</Switch>
              </FormField>
              <Button type="submit" variant="accent">Sign in</Button>
            </Form>
          </div>
        </section>
      <DocsCodeBlock code={formCode} />
    </article>
  );
}
