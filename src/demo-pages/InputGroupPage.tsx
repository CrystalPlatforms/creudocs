import { useState } from 'react';
import { IconEye, IconEyeOff, IconKey, IconLink, IconUser } from '@tabler/icons-react';
import { Input, InputGroup, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const inputGroupCode = `import { IconUser } from '@tabler/icons-react';
import { Input, InputGroup } from '@crystalplatforms/creu';

<InputGroup leading={<IconUser size={16} stroke={1.75} />}>
  <Input placeholder="Username" />
</InputGroup>`;

export default function InputGroupPage() {
  const [visible, setVisible] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Input Group</h1>
      </header>

        <section className="docs-section">
          <h2>Leading icon</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <InputGroup leading={<IconUser {...iconProps} />}>
                <Input placeholder="Username" />
              </InputGroup>
            </div>
            <div className="docs-field">
              <InputGroup leading={<IconKey {...iconProps} />}>
                <Input type="password" placeholder="API key" />
              </InputGroup>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Leading text</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <InputGroup leading="https://">
                <Input placeholder="example.com" />
              </InputGroup>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Trailing action</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <InputGroup
                trailing={
                  <button
                    type="button"
                    className="creu-input-group__action"
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    onClick={() => setVisible((current) => !current)}
                  >
                    {visible ? <IconEyeOff {...iconProps} /> : <IconEye {...iconProps} />}
                  </button>
                }
              >
                <Input type={visible ? 'text' : 'password'} placeholder="Password" />
              </InputGroup>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Both sides</h2>
          <div className="docs-canvas">
            <div className="docs-field docs-field--wide">
              <InputGroup
                leading={<IconLink {...iconProps} />}
                trailing={<Button size="sm">Save</Button>}
              >
                <Input defaultValue="creudocs.dev/getting-started" />
              </InputGroup>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Sizes</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <InputGroup size="sm" leading={<IconUser {...iconProps} />}>
                <Input size="sm" placeholder="Small" />
              </InputGroup>
            </div>
            <div className="docs-field">
              <InputGroup size="md" leading={<IconUser {...iconProps} />}>
                <Input size="md" placeholder="Medium" />
              </InputGroup>
            </div>
            <div className="docs-field">
              <InputGroup size="lg" leading={<IconUser {...iconProps} />}>
                <Input size="lg" placeholder="Large" />
              </InputGroup>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>Invalid</h2>
          <div className="docs-canvas">
            <div className="docs-field">
              <InputGroup leading="https://" invalid>
                <Input invalid defaultValue="not a url" />
              </InputGroup>
            </div>
          </div>
        </section>
      <DocsCodeBlock code={inputGroupCode} />
    </article>
  );
}
