import { useState } from 'react';
import {
  IconDeviceFloppy,
  IconDownload,
  IconCopy,
  IconPrinter,
  IconTrash,
} from '@tabler/icons-react';
import { SplitButton } from '../creu';
import type { SplitButtonOption } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { iconProps } from './demo-helpers';

const saveOptions: SplitButtonOption[] = [
  { value: 'save-copy', label: 'Save as copy', icon: <IconCopy {...iconProps} /> },
  { value: 'export', label: 'Export as PDF', icon: <IconDownload {...iconProps} /> },
  { value: 'print', label: 'Print', icon: <IconPrinter {...iconProps} /> },
  { value: 'delete', label: 'Delete document', icon: <IconTrash {...iconProps} />, destructive: true },
];

const pick = (option: SplitButtonOption) => console.log('picked:', option.value);

const splitButtonCode = `import { SplitButton } from '@crystalplatforms/creu';

<SplitButton
  options={[
    { value: 'save-copy', label: 'Save as copy' },
    { value: 'export', label: 'Export as PDF' },
  ]}
  onSelect={(option) => console.log(option.value)}
>
  Save
</SplitButton>`;

export default function SplitButtonPage() {
  const [saved, setSaved] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Split Button</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <SplitButton options={saveOptions} onSelect={pick}>
            Save
          </SplitButton>
          <SplitButton variant="accent" options={saveOptions} onSelect={pick}>
            Save
          </SplitButton>
          <SplitButton variant="plain" options={saveOptions} onSelect={pick}>
            Save
          </SplitButton>
          <SplitButton variant="destructive" options={saveOptions} onSelect={pick}>
            Delete
          </SplitButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <SplitButton size="sm" options={saveOptions} onSelect={pick}>
            Small
          </SplitButton>
          <SplitButton size="md" options={saveOptions} onSelect={pick}>
            Medium
          </SplitButton>
          <SplitButton size="lg" options={saveOptions} onSelect={pick}>
            Large
          </SplitButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>With leading icon</h2>
        <div className="docs-canvas">
          <SplitButton leading={<IconDeviceFloppy {...iconProps} />} options={saveOptions} onSelect={pick}>
            Save
          </SplitButton>
          <SplitButton
            variant="accent"
            leading={<IconDeviceFloppy {...iconProps} />}
            options={saveOptions}
            onSelect={pick}
          >
            Save
          </SplitButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>Menu alignment</h2>
        <div className="docs-canvas">
          <SplitButton menuAlign="end" options={saveOptions} onSelect={pick}>
            Align end
          </SplitButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <SplitButton disabled options={saveOptions} onSelect={pick}>
            Save
          </SplitButton>
          <SplitButton variant="accent" disabled options={saveOptions} onSelect={pick}>
            Save
          </SplitButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>Loading</h2>
        <div className="docs-canvas">
          <SplitButton
            variant="accent"
            loading={saved}
            onClick={() => {
              setSaved(true);
              window.setTimeout(() => setSaved(false), 2000);
            }}
            options={saveOptions}
            onSelect={pick}
          >
            Save
          </SplitButton>
        </div>
      </section>
      <DocsCodeBlock code={splitButtonCode} />
    </article>
  );
}
