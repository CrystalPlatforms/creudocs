import { useState } from 'react';
import { IconChevronDown, IconPlus } from '@tabler/icons-react';
import { Button } from '../creu';
import type { ButtonSize, ButtonVariant } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { size: 16, stroke: 1.75 } as const;

const variants: { variant: ButtonVariant; label: string }[] = [
  { variant: 'bordered', label: 'Bordered' },
  { variant: 'accent', label: 'Accent' },
  { variant: 'plain', label: 'Plain' },
  { variant: 'destructive', label: 'Destructive' },
];

const sizes: { size: ButtonSize; label: string }[] = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
];

function SendDemo() {
  const [sending, setSending] = useState(false);

  return (
    <Button
      variant="accent"
      loading={sending}
      onClick={() => {
        setSending(true);
        window.setTimeout(() => setSending(false), 1500);
      }}
    >
      Send
    </Button>
  );
}

function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <Button onClick={() => setCount((current) => current + 1)}>
      Counter: {count}
    </Button>
  );
}

const buttonCode = `import { Button } from '@crystalplatforms/creu';

<Button variant="accent">Save changes</Button>
<Button>Cancel</Button>
<Button variant="destructive">Delete</Button>`;

export default function ButtonPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Button</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          {variants.map(({ variant, label }) => (
            <Button key={variant} variant={variant}>{label}</Button>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          {sizes.map(({ size, label }) => (
            <Button key={size} size={size}>{label}</Button>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Icons</h2>
        <div className="docs-canvas">
          <Button leading={<IconPlus {...iconProps} />}>Add</Button>
          <Button trailing={<IconChevronDown {...iconProps} />}>Expand</Button>
          <Button variant="accent" leading={<IconPlus {...iconProps} />}>New</Button>
        </div>
      </section>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
          <SendDemo />
          <CounterDemo />
        </div>
        <p className="docs-note">
          "Send" goes into loading for 1.5 seconds after a click. "Counter"
          shows onClick firing.
        </p>
      </section>
      <DocsCodeBlock code={buttonCode} />
    </article>
  );
}
