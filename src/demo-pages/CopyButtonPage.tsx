import { IconCheck, IconCopy } from '@tabler/icons-react';
import { CopyButton, Snippet } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const row = { display: 'inline-flex', alignItems: 'center', gap: '10px' } as const;

const copyButtonCode = `import { IconCheck, IconCopy } from '@tabler/icons-react';
import { CopyButton } from '@crystalplatforms/creu';

<CopyButton
  value="https://creu.dev"
  label="Copy link"
  copiedChildren={<IconCheck size={16} stroke={1.75} />}
>
  <IconCopy size={16} stroke={1.75} />
</CopyButton>`;

export default function CopyButtonPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Copy Button</h1>
      </header>

      <section className="docs-section">
        <h2>Copy</h2>
        <div className="docs-canvas">
          <CopyButton
            value="https://creu.dev"
            label="Copy the Creu homepage URL"
            copiedChildren={<IconCheck {...iconProps} />}
          >
            <IconCopy {...iconProps} />
          </CopyButton>
          <CopyButton
            value="hello@creu.dev"
            label="Copy the contact email"
            copiedChildren={<IconCheck {...iconProps} />}
            shape="circle"
            variant="plain"
          >
            <IconCopy {...iconProps} />
          </CopyButton>
        </div>
        <p className="docs-note">Click to copy — the icon swaps to a check for two seconds.</p>
      </section>

      <section className="docs-section">
        <h2>Command</h2>
        <div className="docs-canvas">
          <span style={row}>
            <Snippet>npm run build</Snippet>
            <CopyButton
              value="npm run build"
              label="Copy the build command"
              copiedChildren={<IconCheck {...iconProps} />}
              size="sm"
              variant="plain"
            >
              <IconCopy size={14} stroke={1.75} aria-hidden />
            </CopyButton>
          </span>
        </div>
      </section>
      <DocsCodeBlock code={copyButtonCode} />
    </article>
  );
}
