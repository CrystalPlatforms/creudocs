import { useState } from 'react';
import { Avatar, Entity, IconButton } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import {
  IconChartBar,
  IconCode,
  IconDatabase,
  IconDots,
  IconFileText,
  IconFolder,
  IconUsers,
} from '@tabler/icons-react';
import { portrait } from './demo-media';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'flex-start' } as const;

const objects = [
  { id: 'doc', icon: <IconFileText {...iconProps} />, kicker: 'Document', name: 'Field notes — Atlas' },
  { id: 'db', icon: <IconDatabase {...iconProps} />, kicker: 'Database', name: 'northwind-prod' },
  { id: 'chart', icon: <IconChartBar {...iconProps} />, kicker: 'Dashboard', name: 'Revenue weekly' },
  { id: 'code', icon: <IconCode {...iconProps} />, kicker: 'Repository', name: 'creu/design-system' },
];

const entityCode = `import { IconFileText } from '@tabler/icons-react';
import { Entity } from '@crystalplatforms/creu';

<Entity
  icon={<IconFileText size={16} stroke={1.75} aria-hidden />}
  kicker="Document"
  name="Field notes — Atlas"
  meta="Updated today"
  href="/documents/field-notes"
/>`;

export default function EntityPage() {
  const [selected, setSelected] = useState('doc');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Entity</h1>
      </header>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas" style={{ alignItems: 'center' }}>
          <Entity size="sm" icon={<IconFileText {...iconProps} />} kicker="Document" name="Field notes" />
          <Entity icon={<IconFileText {...iconProps} />} kicker="Document" name="Field notes" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Icon or avatar</h2>
        <div className="docs-canvas">
          <Entity icon={<IconFolder {...iconProps} />} name="Expeditions" meta="24 items" />
          <Entity avatar={<Avatar name="Ava Stone" src={portrait('#f59e0b', '#ef4444')} alt="Ava Stone" />} name="Ava Stone" kicker="Person" />
          <Entity
            avatar={<Avatar size="sm" name="Liam Ortega" />}
            size="sm"
            name="Liam Ortega"
            kicker="Reviewer"
            meta="2 open"
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Kicker and meta</h2>
        <div className="docs-canvas">
          {objects.map((object) => (
            <Entity key={object.id} icon={object.icon} kicker={object.kicker} name={object.name} meta="Updated today" />
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Link</h2>
        <div className="docs-canvas">
          <Entity icon={<IconFileText {...iconProps} />} kicker="Document" name="Open the Image page" href="/components/image" />
          <Entity
            avatar={<Avatar name="Ava Stone" />}
            name="Ava Stone"
            kicker="Profile"
            href="/components/entity"
            selected
            meta="Current"
          />
        </div>
        <p className="docs-note">A linked entity navigates; the second one is marked current.</p>
      </section>

      <section className="docs-section">
        <h2>Selectable</h2>
        <div className="docs-canvas">
          {objects.map((object) => (
            <Entity
              key={object.id}
              icon={object.icon}
              kicker={object.kicker}
              name={object.name}
              selected={selected === object.id}
              onSelectedChange={(next) => {
                if (next) setSelected(object.id);
              }}
            />
          ))}
        </div>
        <p className="docs-note">Click to pick one. The selected entity stays pressed (aria-pressed).</p>
      </section>

      <section className="docs-section">
        <h2>With actions</h2>
        <div className="docs-canvas">
          <Entity
            icon={<IconUsers {...iconProps} />}
            kicker="Team"
            name="Atlas field team"
            meta="14 members"
            actions={
              <IconButton size="sm" label="More options">
                <IconDots size={16} stroke={1.75} aria-hidden />
              </IconButton>
            }
          />
          <Entity
            icon={<IconDatabase {...iconProps} />}
            kicker="Database"
            name="northwind-prod"
            href="/components/entity"
            actions={
              <IconButton size="sm" label="Pin database">
                <IconChartBar size={16} stroke={1.75} aria-hidden />
              </IconButton>
            }
          />
        </div>
        <p className="docs-note">Actions stay clickable even when the entity itself is a link.</p>
      </section>

      <section className="docs-section">
        <h2>Long names</h2>
        <div className="docs-canvas" style={column}>
          <Entity
            icon={<IconFileText {...iconProps} />}
            kicker="Document"
            name="Quarterly planning document with a deliberately long title that has to truncate"
            style={{ maxWidth: 320 }}
          />
          <Entity size="sm" icon={<IconCode {...iconProps} />} kicker="Repository" name="A very long repository name that will not fit either" style={{ maxWidth: 220 }} />
        </div>
      </section>
      <DocsCodeBlock code={entityCode} />
    </article>
  );
}
