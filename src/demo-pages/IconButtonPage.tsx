import { useState } from 'react';
import { IconPlus, IconTrash, IconSearch, IconSend } from '@tabler/icons-react';
import { MoonIcon, SunIcon } from '../components/ThemeIcons';
import { IconButton } from '../creu';
import type { IconButtonSize, IconButtonVariant } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { stroke: 1.75 } as const;

const variants: { variant: IconButtonVariant; label: string }[] = [
  { variant: 'bordered', label: 'Bordered' },
  { variant: 'accent', label: 'Accent' },
  { variant: 'plain', label: 'Plain' },
  { variant: 'destructive', label: 'Destructive' },
];

const sizes: { size: IconButtonSize; label: string }[] = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
];

function SendDemo() {
  const [sending, setSending] = useState(false);

  return (
    <IconButton
      variant="accent"
      shape="circle"
      label="Send"
      loading={sending}
      onClick={() => {
        setSending(true);
        window.setTimeout(() => setSending(false), 1500);
      }}
    >
      <IconSend {...iconProps} />
    </IconButton>
  );
}

function ThemeDemo() {
  const [dark, setDark] = useState(true);

  return (
    <IconButton
      label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setDark((current) => !current)}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
}

const iconButtonCode = `import { IconPlus } from '@tabler/icons-react';
import { IconButton } from '@crystalplatforms/creu';

<IconButton label="Add item" variant="accent">
  <IconPlus size={16} stroke={1.75} />
</IconButton>`;

export default function IconButtonPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Icon Button</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          {variants.map(({ variant, label }) => (
            <IconButton key={variant} variant={variant} label={label}>
              <IconPlus {...iconProps} />
            </IconButton>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          {sizes.map(({ size, label }) => (
            <IconButton key={size} size={size} label={label}>
              <IconSearch {...iconProps} />
            </IconButton>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Shapes</h2>
        <div className="docs-canvas">
          <IconButton label="Square" shape="square">
            <IconPlus {...iconProps} />
          </IconButton>
          <IconButton label="Circle" shape="circle">
            <IconPlus {...iconProps} />
          </IconButton>
          <IconButton variant="accent" label="Circle accent" shape="circle">
            <IconPlus {...iconProps} />
          </IconButton>
        </div>
      </section>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <IconButton label="Disabled" disabled>
            <IconPlus {...iconProps} />
          </IconButton>
          <IconButton label="Loading" loading>
            <IconPlus {...iconProps} />
          </IconButton>
          <IconButton variant="destructive" label="Delete">
            <IconTrash {...iconProps} />
          </IconButton>
          <SendDemo />
          <ThemeDemo />
        </div>
        <p className="docs-note">
          "Send" goes into loading for 1.5 seconds after a click. "Theme"
          toggles its icon.
        </p>
      </section>
      <DocsCodeBlock code={iconButtonCode} />
    </article>
  );
}
