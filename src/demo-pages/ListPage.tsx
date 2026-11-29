import { useState } from 'react';
import { Avatar, Button, EmptyState, Item, List, ListItem, Toggle, ToggleGroup } from '../creu';
import type { ListDivider, ListVariant } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconFileText, IconFolderOpen, IconInbox, IconUsers } from '@tabler/icons-react';
import { portrait } from './demo-media';
import { column, iconProps } from './demo-helpers';

const threeColumns = { flexDirection: 'column', alignItems: 'stretch', gap: 24 } as const;

const members = [
  { id: 'ava', name: 'Ava Stone', role: 'Product designer', photo: portrait('#f59e0b', '#ef4444') },
  { id: 'liam', name: 'Liam Ortega', role: 'Frontend engineer' },
  { id: 'maya', name: 'Maya Lindqvist', role: 'Research lead' },
  { id: 'noah', name: 'Noah Fischer', role: 'Data analyst' },
];

const listCode = `import { IconInbox, IconUsers, IconFileText } from '@tabler/icons-react';
import { Item, List, ListItem } from '@crystalplatforms/creu';

<List variant="bordered" dividers="inset">
  <Item leading={<IconInbox size={16} stroke={1.75} aria-hidden />} title="Inbox" meta="4" />
  <Item leading={<IconUsers size={16} stroke={1.75} aria-hidden />} title="Team" meta="12" />
  <ListItem>
    <strong>Release 2.4</strong> — shipped on Tuesday.
  </ListItem>
</List>`;

export default function ListPage() {
  const [selected, setSelected] = useState('ava');
  const [query, setQuery] = useState('');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>List</h1>
      </header>

      <section className="docs-section">
        <h2>Dividers</h2>
        <div className="docs-canvas" style={threeColumns}>
          {(['full', 'inset', 'none'] as ListDivider[]).map((dividers) => (
            <div key={dividers}>
              <p className="docs-hint" style={{ marginTop: 0, marginBottom: 8 }}>
                {dividers}
              </p>
              <List dividers={dividers}>
                <Item leading={<IconInbox {...iconProps} />} title="Inbox" meta="4" />
                <Item leading={<IconUsers {...iconProps} />} title="Team" meta="12" />
                <Item leading={<IconFileText {...iconProps} />} title="Reports" />
              </List>
            </div>
          ))}
        </div>
        <p className="docs-note">Inset dividers start after the leading slot.</p>
      </section>

      <section className="docs-section">
        <h2>Surfaces</h2>
        <div className="docs-canvas" style={threeColumns}>
          {(['bordered', 'raised', 'inset', 'plain'] as ListVariant[]).map((variant) => (
            <div key={variant}>
              <p className="docs-hint" style={{ marginTop: 0, marginBottom: 8 }}>
                {variant}
              </p>
              <List variant={variant} dividers={variant === 'plain' ? 'none' : 'full'}>
                <Item leading={<IconInbox {...iconProps} />} title="Inbox" meta="4" onClick={() => {}} />
                <Item leading={<IconUsers {...iconProps} />} title="Team" meta="12" onClick={() => {}} />
              </List>
            </div>
          ))}
        </div>
        <p className="docs-note">Hover colour follows the surface so it stays visible on each one.</p>
      </section>

      <section className="docs-section">
        <h2>Density</h2>
        <div className="docs-canvas" style={column}>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <List key={size} size={size}>
              <Item leading={<Avatar size={size === 'sm' ? 'sm' : 'md'} name="Ava Stone" />} title={`${size}`} description="Density flows from the list to its items" meta="2m" />
              <Item leading={<IconUsers {...iconProps} />} title="Second row" meta="5m" />
            </List>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Selectable</h2>
        <div className="docs-canvas" style={column}>
          <List dividers="inset">
            {members.map((member) => (
              <Item
                key={member.id}
                leading={
                  member.photo ? (
                    <Avatar src={member.photo} alt={member.name} />
                  ) : (
                    <Avatar name={member.name} />
                  )
                }
                title={member.name}
                description={member.role}
                selected={selected === member.id}
                onClick={() => setSelected(member.id)}
              />
            ))}
          </List>
        </div>
      </section>

      <section className="docs-section">
        <h2>Arbitrary rows</h2>
        <div className="docs-canvas" style={column}>
          <List dividers="inset">
            <ListItem>
              <strong>Release 2.4</strong> — shipped on Tuesday. Changelog and migration notes are in the
              handbook.
            </ListItem>
            <ListItem>
              <strong>Release 2.3</strong> — hotfix for the date picker on Safari.
            </ListItem>
            <ListItem style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Older releases</span>
              <Button size="sm" variant="accent">Show all</Button>
            </ListItem>
          </List>
        </div>
      </section>

      <section className="docs-section">
        <h2>Empty state</h2>
        <div className="docs-canvas" style={column}>
          <div style={{ width: 280 }}>
            <div style={{ marginBottom: 14 }}>
              <ToggleGroup
                type="single"
                value={query ? 'search' : 'all'}
                onValueChange={(next) => setQuery(next === 'search' ? 'zzz' : '')}
                aria-label="Members filter"
              >
                <Toggle value="all">Show all</Toggle>
                <Toggle value="search">Search “zzz”</Toggle>
              </ToggleGroup>
            </div>
            <List
              dividers="inset"
              empty={
                <EmptyState
                  size="sm"
                  icon={<IconFolderOpen size={16} stroke={1.75} aria-hidden />}
                  title="No members found"
                  description="Try a different name."
                  action={
                    <Button size="sm" onClick={() => setQuery('')}>
                      Clear search
                    </Button>
                  }
                />
              }
            >
              {members.filter((member) => member.name.toLowerCase().includes(query.toLowerCase())).map((member) => (
                <Item key={member.id} leading={<Avatar name={member.name} />} title={member.name} description={member.role} />
              ))}
            </List>
          </div>
        </div>
        <p className="docs-note">The empty slot renders only when the list has no children.</p>
      </section>
      <DocsCodeBlock code={listCode} />
    </article>
  );
}
