import { useState } from 'react';
import type { ReactNode } from 'react';
import { Accordion, AccordionItem, Button, Card, List, ListItem } from '../creu';
import type { AccordionValue } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconFileText, IconSettings, IconUsers } from '@tabler/icons-react';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;

const topics: { value: string; title: string; description?: string; body: ReactNode }[] = [
  {
    value: 'getting-started',
    title: 'Getting started',
    description: 'Install, import, render',
    body: 'Install the package, import a component from the package root and render it. Tokens load with the first import; set data-theme="light" on <html> for the light theme.',
  },
  {
    value: 'theming',
    title: 'Theming',
    description: 'Tokens and the two built-in themes',
    body: (
      <List variant="plain" size="sm" dividers="inset">
        <ListItem>Dark is the default; light is a token swap, not a second stylesheet.</ListItem>
        <ListItem>Every colour, radius and shadow comes from a --creu-* variable.</ListItem>
        <ListItem>Components never override tokens by theme.</ListItem>
      </List>
    ),
  },
  {
    value: 'accessibility',
    title: 'Accessibility',
    body: 'Interactive components ship with roles, names and keyboard support. Arrow keys move between accordion headers; Enter and Space toggle a section.',
  },
];

const accordionCode = `import { Accordion, AccordionItem } from '@crystalplatforms/creu';

<Accordion type="multiple" defaultValue={['getting-started']} aria-label="Documentation topics">
  <AccordionItem value="getting-started" title="Getting started" description="Install, import, render">
    Install the package, import a component from the package root and render it.
  </AccordionItem>
  <AccordionItem value="theming" title="Theming">
    Every colour, radius and shadow comes from a --creu-* variable.
  </AccordionItem>
</Accordion>`;

export default function AccordionPage() {
  const [controlled, setControlled] = useState<AccordionValue>('');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Accordion</h1>
      </header>

      <section className="docs-section">
        <h2>Single</h2>
        <div className="docs-canvas" style={column}>
          <Accordion aria-label="Documentation topics">
            {topics.map((topic) => (
              <AccordionItem key={topic.value} value={topic.value} title={topic.title} description={topic.description}>
                {topic.body}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <p className="docs-note">One section at a time; the open section collapses on click. Use Up and Down to move between headers.</p>
      </section>

      <section className="docs-section">
        <h2>Multiple</h2>
        <div className="docs-canvas" style={column}>
          <Accordion type="multiple" defaultValue={['getting-started']} aria-label="Multiple sections">
            {topics.map((topic) => (
              <AccordionItem key={topic.value} value={topic.value} title={topic.title}>
                {topic.body}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas" style={column}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Button size="sm" onClick={() => setControlled('theming')}>Open Theming</Button>
            <Button size="sm" onClick={() => setControlled('')}>Close all</Button>
            <p className="docs-note" style={{ margin: 0 }} aria-live="polite">Value: {controlled || '""'}</p>
          </div>
          <Accordion
            value={controlled}
            onValueChange={setControlled}
            collapsible={false}
            aria-label="Controlled accordion"
          >
            {topics.map((topic) => (
              <AccordionItem key={topic.value} value={topic.value} title={topic.title}>
                {topic.body}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <p className="docs-note">Without collapsible, a section cannot be closed by clicking its header — only through the value.</p>
      </section>

      <section className="docs-section">
        <h2>Plus indicator</h2>
        <div className="docs-canvas" style={column}>
          <Accordion indicator="plus" defaultValue={['a']} aria-label="Plus indicator">
            <AccordionItem value="a" title="What is Creumorphism?">
              A light neumorphic language: neutral surfaces, soft inset shadows and one green accent.
            </AccordionItem>
            <AccordionItem value="b" title="Is the library free?">
              Yes, for use in any project.
            </AccordionItem>
            <AccordionItem value="c" title="Does it depend on an icon set?">
              No. Icons arrive as React nodes; a small set of internal glyphs covers the defaults.
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes and disabled section</h2>
        <div className="docs-canvas" style={column}>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Accordion key={size} size={size} defaultValue={['one']} aria-label={`${size} accordion`}>
              <AccordionItem value="one" title={`${size} size`}>Content scaled with the header.</AccordionItem>
              <AccordionItem value="two" title="Disabled section" disabled>
                Needs a higher plan.
              </AccordionItem>
            </Accordion>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Inside a card</h2>
        <div className="docs-canvas">
          <Card padding="none" style={{ width: 360 }}>
            <Accordion variant="plain" defaultValue={['account']} aria-label="Settings sections">
              <AccordionItem value="account" title="Account" description="Profile and sign-in">
                <IconUsers {...iconProps} /> Team of 14 · SSO enabled
              </AccordionItem>
              <AccordionItem value="billing" title="Billing" description="Invoices and payment">
                Next invoice on 1 December.
              </AccordionItem>
              <AccordionItem value="data" title="Data" description="Exports and retention">
                <IconFileText {...iconProps} /> Exports kept for 30 days. <IconSettings {...iconProps} /> Retention configurable.
              </AccordionItem>
            </Accordion>
          </Card>
        </div>
      </section>
      <DocsCodeBlock code={accordionCode} />
    </article>
  );
}
