import { NativeSelect } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const nativeSelectCode = `import { NativeSelect } from '@crystalplatforms/creu';

<NativeSelect defaultValue="pl" aria-label="Language">
  <option value="">Choose…</option>
  <option value="pl">Polish</option>
  <option value="en">English</option>
</NativeSelect>`;

export default function NativeSelectPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Native Select</h1>
      </header>

        <section className="docs-section">
          <h2>States</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NativeSelect aria-label="Language" defaultValue="">
                <option value="" disabled>Choose a language…</option>
                <option value="en">English</option>
                <option value="pl">Polski</option>
                <option value="de">Deutsch</option>
              </NativeSelect>
            </div>
            <div className="docs-field">
              <NativeSelect aria-label="Filled language" defaultValue="pl">
                <option value="en">English</option>
                <option value="pl">Polski</option>
                <option value="de">Deutsch</option>
              </NativeSelect>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Groups</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NativeSelect aria-label="Component" defaultValue="input">
                <optgroup label="Fields">
                  <option value="input">Input</option>
                  <option value="textarea">Textarea</option>
                </optgroup>
                <optgroup label="Choices">
                  <option value="checkbox">Checkbox</option>
                  <option value="switch">Switch</option>
                </optgroup>
              </NativeSelect>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NativeSelect size="sm" aria-label="Small native select" defaultValue="a">
                <option value="a">Small</option>
                <option value="b">Option</option>
              </NativeSelect>
            </div>
            <div className="docs-field">
              <NativeSelect size="md" aria-label="Medium native select" defaultValue="a">
                <option value="a">Medium</option>
                <option value="b">Option</option>
              </NativeSelect>
            </div>
            <div className="docs-field">
              <NativeSelect size="lg" aria-label="Large native select" defaultValue="a">
                <option value="a">Large</option>
                <option value="b">Option</option>
              </NativeSelect>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NativeSelect invalid aria-label="Invalid native select" defaultValue="">
                <option value="" disabled>Pick one…</option>
                <option value="a">Option A</option>
              </NativeSelect>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Disabled</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <NativeSelect disabled aria-label="Disabled native select" defaultValue="a">
                <option value="a">Disabled select</option>
              </NativeSelect>
            </div>
            <div className="docs-field">
              <NativeSelect aria-label="Select with disabled option" defaultValue="a">
                <option value="a">Enabled option</option>
                <option value="b" disabled>Disabled option</option>
              </NativeSelect>
            </div>
          </div>
        </section>
      <DocsCodeBlock code={nativeSelectCode} />
    </article>
  );
}
