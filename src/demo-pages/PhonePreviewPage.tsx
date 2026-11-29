import { useState } from 'react';
import { Avatar, Badge, Button, Item, List, PhonePreview, Switch } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconAntennaBars5, IconBell, IconBattery, IconChevronLeft, IconInbox, IconSettings, IconWifi } from '@tabler/icons-react';
import { portrait } from './demo-media';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'flex-start' } as const;

const inbox = [
  { id: '1', from: 'Ava Stone', text: 'The new spacing tokens look great.', time: '09:41', unread: true },
  { id: '2', from: 'Northwind', text: 'Your November invoice is ready.', time: '08:15', unread: false },
  { id: '3', from: 'Liam Ortega', text: 'I can bring the wide lens on Thursday.', time: 'Yesterday', unread: false },
  { id: '4', from: 'Maya Lindqvist', text: 'Notes from the interview are in the doc.', time: 'Yesterday', unread: false },
  { id: '5', from: 'Noah Fischer', text: 'Dashboard refresh shipped.', time: 'Monday', unread: false },
  { id: '6', from: 'Iris Novak', text: 'Can we move the review to 3pm?', time: 'Monday', unread: false },
  { id: '7', from: 'Theo Marchetti', text: 'Photos from the trip are uploaded.', time: 'Sunday', unread: false },
  { id: '8', from: 'Ava Stone', text: 'Thanks, merged!', time: 'Sunday', unread: false },
];

function StatusBar() {
  return (
    <>
      <span>9:41</span>
      <span style={{ display: 'inline-flex', gap: 4 }} aria-hidden="true">
        <IconAntennaBars5 size={12} stroke={2} />
        <IconWifi size={12} stroke={2} />
        <IconBattery size={12} stroke={2} />
      </span>
    </>
  );
}

function InboxScreen() {
  const [notifications, setNotifications] = useState(true);
  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 12px 12px',
          borderBottom: '1px solid var(--creu-border)',
        }}
      >
        <IconChevronLeft size={20} stroke={1.75} aria-hidden />
        <strong style={{ fontSize: 'var(--creu-text-lg)' }}>Inbox</strong>
        <span style={{ marginLeft: 'auto' }}>
          <IconSettings size={18} stroke={1.75} aria-hidden />
        </span>
      </div>
      <List variant="plain" dividers="inset">
        {inbox.map((mail) => (
          <Item
            key={mail.id}
            leading={<Avatar size="sm" name={mail.from} variant={mail.unread ? 'accent' : 'neutral'} />}
            title={mail.from}
            description={mail.text}
            meta={mail.time}
            onClick={() => {}}
          />
        ))}
        <Item
          leading={<IconBell {...iconProps} />}
          title="Notifications"
          description="Mentions"
          onClick={() => setNotifications((value) => !value)}
          trailing={
            <>
              <Badge size="lg" variant={notifications ? 'accent' : 'neutral'}>{notifications ? 'Synced' : 'Off'}</Badge>
              <Switch size="lg" checked={notifications} onCheckedChange={setNotifications} aria-label="Notifications" />
            </>
          }
        />
      </List>
    </div>
  );
}

const phonePreviewCode = `import { PhonePreview } from '@crystalplatforms/creu';

<PhonePreview label="Home screen preview">
  <div style={{ padding: 16 }}>
    <strong>Inbox</strong>
    <p style={{ margin: '6px 0 0', color: 'var(--creu-fg-muted)' }}>
      A 320 px screen; taller content scrolls inside.
    </p>
  </div>
</PhonePreview>`;

export default function PhonePreviewPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Phone Preview</h1>
      </header>

      <section className="docs-section">
        <h2>Default</h2>
        <div className="docs-canvas">
          <PhonePreview
            label="Inbox screen preview"
            footer={
              <Button variant="accent" size="sm">
                Compose
              </Button>
            }
          >
            <InboxScreen />
          </PhonePreview>
        </div>
        <p className="docs-note">A 320 px screen; taller content scrolls inside. Tab to the screen to scroll it with the keyboard.</p>
      </section>

      <section className="docs-section">
        <h2>Status bar</h2>
        <div className="docs-canvas">
          <PhonePreview statusBar={<StatusBar />} label="Home screen preview">
            <div style={{ padding: '4px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {inbox.slice(0, 4).map((mail) => (
                <Item key={mail.id} leading={<IconInbox {...iconProps} />} title={mail.from} description={mail.text} meta={mail.time} />
              ))}
            </div>
          </PhonePreview>
        </div>
      </section>

      <section className="docs-section">
        <h2>Custom size</h2>
        <div className="docs-canvas" style={column}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, width: '100%' }}>
            <PhonePreview width={280} height={480} label="Compact phone preview">
              <div style={{ padding: 16, fontSize: 'var(--creu-text-sm)', lineHeight: 1.55, color: 'var(--creu-fg-muted)' }}>
                280 × 480
                <br />
                A smaller frame for side-by-side comparisons.
              </div>
            </PhonePreview>
            <PhonePreview width={360} height={420} statusBar={<StatusBar />} label="Short and wide preview">
              <List variant="plain" size="sm">
                {inbox.slice(0, 3).map((mail) => (
                  <Item key={mail.id} leading={<Avatar size="sm" name={mail.from} />} title={mail.from} description={mail.text} />
                ))}
              </List>
            </PhonePreview>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Profile example</h2>
        <div className="docs-canvas">
          <PhonePreview statusBar={<StatusBar />} label="Profile screen preview" height={560}>
            <div style={{ padding: 8 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '8px 0 16px' }}>
                <Avatar size="xl" name="Ava Stone" src={portrait('#f59e0b', '#ef4444')} alt="Ava Stone" status="accent" statusLabel="Online" />
                <strong>Ava Stone</strong>
                <span style={{ fontSize: 'var(--creu-text-sm)', color: 'var(--creu-fg-muted)' }}>Product designer · Warsaw</span>
              </div>
              <List variant="plain" dividers="inset">
                <Item leading={<IconInbox {...iconProps} />} title="Messages" meta="4" chevron onClick={() => {}} />
                <Item leading={<IconBell {...iconProps} />} title="Notifications" chevron onClick={() => {}} />
                <Item leading={<IconSettings {...iconProps} />} title="Settings" chevron onClick={() => {}} />
              </List>
            </div>
          </PhonePreview>
        </div>
      </section>
      <DocsCodeBlock code={phonePreviewCode} />
    </article>
  );
}
