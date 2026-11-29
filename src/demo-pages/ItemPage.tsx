import { useState } from 'react';
import { Avatar, Badge, Checkbox, IconButton, Image, Item, List, Switch } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconBell, IconDots, IconFolder, IconMail, IconStar, IconUsers } from '@tabler/icons-react';
import { gradientPhoto, portrait } from './demo-media';
import { column, iconProps } from './demo-helpers';

const inbox = [
  { id: '1', from: 'Ava Stone', subject: 'Design review notes', preview: 'The new spacing tokens look great, one thing about the hover state…', time: '09:41', unread: true },
  { id: '2', from: 'Northwind', subject: 'Invoice #2041 is ready', preview: 'Your November invoice is available in the billing portal.', time: '08:15', unread: false },
  { id: '3', from: 'Liam Ortega', subject: 'Re: Atlas field trip', preview: 'I can bring the wide lens and the tripod. Should we leave on Thursday?', time: 'Yesterday', unread: false },
  { id: '4', from: 'Maya Lindqvist', subject: 'A very long subject line that should truncate gracefully instead of pushing the meta out of the row', preview: 'And a description that is also long enough to be cut with an ellipsis when the row gets narrow.', time: 'Monday', unread: false },
];

const itemCode = `import { Avatar, Item, List } from '@crystalplatforms/creu';

<List dividers="inset">
  <Item
    leading={<Avatar name="Ava Stone" />}
    title="Design review notes"
    meta="09:41"
    description="The new spacing tokens look great…"
    selected
    onClick={() => console.log('open thread')}
  />
  <Item
    leading={<Avatar name="Liam Ortega" />}
    title="Re: Atlas field trip"
    meta="Yesterday"
    description="I can bring the wide lens and the tripod."
    chevron
  />
</List>`;

export default function ItemPage() {
  const [active, setActive] = useState('1');
  const [pinned, setPinned] = useState(true);
  const [muted, setMuted] = useState(false);
  const [digest, setDigest] = useState(true);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Item</h1>
      </header>

      <section className="docs-section">
        <h2>Static rows</h2>
        <div className="docs-canvas" style={column}>
          <Item
            leading={<Avatar name="Ava Stone" />}
            title="Ava Stone"
            meta="09:41"
            description="Product designer · Warsaw"
          />
          <Item
            leading={<IconFolder {...iconProps} />}
            title="Field notes"
            meta="12 files"
            description="Updated yesterday"
          />
        </div>
      </section>

      <section className="docs-section">
        <h2>Leading types</h2>
        <div className="docs-canvas" style={column}>
          <List dividers="inset">
            <Item leading={<Avatar src={portrait('#3b82f6', '#8b5cf6')} alt="Liam Ortega" />} title="Avatar" description="From the Avatar component" />
            <Item leading={<IconUsers {...iconProps} />} title="Icon" description="A single SVG, sized by the row" />
            <Item
              leading={<Image src={gradientPhoto('#f59e0b', '#ef4444', 96, 96)} alt="" width={32} aspectRatio={1} radius="pill" />}
              title="Image"
              description="A round thumbnail"
            />
          </List>
        </div>
      </section>

      <section className="docs-section">
        <h2>Navigation rows</h2>
        <div className="docs-canvas" style={column}>
          <List dividers="inset">
            <Item leading={<IconMail {...iconProps} />} title="Inbox" meta="4" chevron href="/components/item" />
            <Item leading={<IconStar {...iconProps} />} title="Starred" chevron href="/components/item" selected />
            <Item leading={<IconBell {...iconProps} />} title="Notifications" chevron onClick={() => {}} />
          </List>
        </div>
        <p className="docs-note">Rows with a chevron lead somewhere: a link or an action. The middle one is marked current.</p>
      </section>

      <section className="docs-section">
        <h2>Single selection</h2>
        <div className="docs-canvas" style={column}>
          <List dividers="full">
            {inbox.map((mail) => (
              <Item
                key={mail.id}
                leading={<Avatar name={mail.from} variant={mail.unread ? 'accent' : 'neutral'} />}
                title={mail.subject}
                meta={mail.unread ? <Badge variant="accent" dot>New</Badge> : mail.time}
                description={`${mail.from} · ${mail.preview}`}
                selected={active === mail.id}
                onClick={() => setActive(mail.id)}
              />
            ))}
          </List>
        </div>
        <p className="docs-note">Click a row to select it. Pressed rows expose aria-pressed.</p>
      </section>

      <section className="docs-section">
        <h2>Trailing actions</h2>
        <div className="docs-canvas" style={column}>
          <List dividers="full">
          <Item
            leading={<IconStar {...iconProps} />}
            title="Pinned"
            description="Keep this row at the top"
            onClick={() => setPinned((value) => !value)}
            selected={pinned}
            trailing={<Switch size="lg" checked={pinned} onCheckedChange={setPinned} aria-label="Pinned" />}
          />
          <Item
            leading={<IconBell {...iconProps} />}
            title="Mute notifications"
            description="Only mentions reach you"
            onClick={() => setMuted((value) => !value)}
            selected={muted}
            trailing={
              <Badge size="lg" variant={muted ? 'accent' : 'neutral'}>{muted ? 'On' : 'Off'}</Badge>
            }
          />
          <Item
            leading={<IconFolder {...iconProps} />}
            title="Shared with team"
            description="14 members"
            href="/components/item"
            trailing={
              <IconButton size="sm" label="More options">
                <IconDots size={16} stroke={1.75} aria-hidden />
              </IconButton>
            }
          />
          <Item
            leading={<IconBell {...iconProps} />}
            title="Weekly digest"
            description="A summary every Monday"
            onClick={() => setDigest((value) => !value)}
            selected={digest}
            trailing={<Checkbox size="sm" checked={digest} onCheckedChange={setDigest} aria-label="Weekly digest" />}
          />
          </List>
        </div>
        <p className="docs-note">Switch, checkbox, badge or a menu button sit above the clickable row and keep their own clicks.</p>
      </section>

      <section className="docs-section">
        <h2>Density</h2>
        <div className="docs-canvas" style={column}>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <List key={size} size={size} dividers="full">
              <Item leading={<Avatar size={size === 'lg' ? 'lg' : 'md'} name="Ava Stone" />} title={`${size} density`} description="Leading and text scale with the row" meta="2m" />
              <Item leading={<IconMail {...iconProps} />} title="Second row" meta="5m" />
            </List>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas" style={column}>
          <Item leading={<Avatar name="Ava Stone" />} title="Archived project" description="Read-only" onClick={() => {}} disabled chevron />
        </div>
      </section>
      <DocsCodeBlock code={itemCode} />
    </article>
  );
}
