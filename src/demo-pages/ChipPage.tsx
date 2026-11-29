import { useState } from 'react';
import { IconTag, IconUser } from '@tabler/icons-react';
import { Chip } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const iconProps = { size: 14, stroke: 1.75, 'aria-hidden': true } as const;

const pick = () => console.log('chip clicked');

const chipCode = `import { Chip } from '@crystalplatforms/creu';

<Chip defaultSelected onSelectedChange={(selected) => console.log(selected)}>
  Filter: open
</Chip>
<Chip onRemove={() => console.log('removed')}>Assignee</Chip>`;

export default function ChipPage() {
  const [tags, setTags] = useState(['Design', 'Research', 'Frontend']);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Chip</h1>
      </header>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <Chip onClick={pick}>Bordered</Chip>
          <Chip variant="plain" onClick={pick}>Plain</Chip>
          <Chip variant="accent" onClick={pick}>Accent</Chip>
          <Chip variant="destructive" onClick={pick}>Destructive</Chip>
        </div>
      </section>

      <section className="docs-section">
        <h2>Selected</h2>
        <div className="docs-canvas">
          <Chip onSelectedChange={pick} defaultSelected>Filter: open</Chip>
          <Chip onSelectedChange={pick}>Filter: closed</Chip>
          <Chip variant="accent" onSelectedChange={pick} defaultSelected>Filter: mine</Chip>
          <Chip variant="destructive" onSelectedChange={pick}>Filter: urgent</Chip>
        </div>
        <p className="docs-note">Click to toggle the pressed state.</p>
      </section>

      <section className="docs-section">
        <h2>With leading icon</h2>
        <div className="docs-canvas">
          <Chip leading={<IconTag {...iconProps} />}>Tagged</Chip>
          <Chip leading={<IconUser {...iconProps} />}>Assignee</Chip>
        </div>
      </section>

      <section className="docs-section">
        <h2>Removable</h2>
        <div className="docs-canvas">
          {tags.map((tag) => (
            <Chip
              key={tag}
              onRemove={() => setTags((current) => current.filter((item) => item !== tag))}
              removeLabel={`Remove ${tag}`}
            >
              {tag}
            </Chip>
          ))}
          {tags.length === 0 ? <p className="docs-note" style={{ margin: 0 }}>All chips removed.</p> : null}
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Chip size="sm" variant="accent">Small</Chip>
          <Chip size="md" variant="accent">Medium</Chip>
          <Chip size="sm">Small neutral</Chip>
          <Chip size="md">Medium neutral</Chip>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <Chip disabled>Disabled</Chip>
          <Chip disabled onRemove={() => {}}>Disabled removable</Chip>
        </div>
      </section>
      <DocsCodeBlock code={chipCode} />
    </article>
  );
}
