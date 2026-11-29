import { useState } from 'react';
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger, Item, List } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconAdjustments, IconBell, IconMail, IconSettings } from '@tabler/icons-react';
import { iconProps } from './demo-helpers';

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;

const notifications = (
  <List variant="plain" size="sm" dividers="inset">
    <Item leading={<IconMail {...iconProps} />} title="Mentions" description="Email me when someone mentions me" />
    <Item leading={<IconBell {...iconProps} />} title="Reminders" description="Push notifications 10 minutes before" />
    <Item leading={<IconSettings {...iconProps} />} title="Digest" description="A daily summary at 6pm" />
  </List>
);

const collapsibleCode = `import { IconAdjustments } from '@tabler/icons-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@crystalplatforms/creu';

<Collapsible variant="bordered" indicator="plus" defaultOpen>
  <CollapsibleTrigger leading={<IconAdjustments size={16} stroke={1.75} aria-hidden />}>
    Display
  </CollapsibleTrigger>
  <CollapsibleContent>Theme, density and motion preferences live here.</CollapsibleContent>
</Collapsible>`;

export default function CollapsiblePage() {
  const [open, setOpen] = useState(false);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Collapsible</h1>
      </header>

      <section className="docs-section">
        <h2>Default</h2>
        <div className="docs-canvas" style={column}>
          <Collapsible defaultOpen>
            <CollapsibleTrigger>Notification preferences</CollapsibleTrigger>
            <CollapsibleContent>{notifications}</CollapsibleContent>
          </Collapsible>
        </div>
        <p className="docs-note">Enter or Space toggles; the closed region is hidden from keyboard and screen readers.</p>
      </section>

      <section className="docs-section">
        <h2>Controlled</h2>
        <div className="docs-canvas" style={column}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Button size="sm" onClick={() => setOpen((value) => !value)}>
              {open ? 'Close' : 'Open'} from outside
            </Button>
            <p className="docs-note" style={{ margin: 0 }} aria-live="polite">
              open: {String(open)}
            </p>
          </div>
          <Collapsible open={open} onOpenChange={setOpen}>
            <CollapsibleTrigger>Advanced options</CollapsibleTrigger>
            <CollapsibleContent>
              Cache busting, strict mode and source maps. Changes apply after the next build.
            </CollapsibleContent>
          </Collapsible>
        </div>
      </section>

      <section className="docs-section">
        <h2>Bordered with plus</h2>
        <div className="docs-canvas" style={column}>
          <Collapsible variant="bordered" indicator="plus" defaultOpen>
            <CollapsibleTrigger leading={<IconAdjustments {...iconProps} />}>Display</CollapsibleTrigger>
            <CollapsibleContent>Theme, density and motion preferences live here.</CollapsibleContent>
          </Collapsible>
          <Collapsible variant="bordered" indicator="plus">
            <CollapsibleTrigger leading={<IconSettings {...iconProps} />}>Keyboard shortcuts</CollapsibleTrigger>
            <CollapsibleContent>Press ? anywhere to open the shortcut sheet.</CollapsibleContent>
          </Collapsible>
        </div>
      </section>

      <section className="docs-section">
        <h2>Nested</h2>
        <div className="docs-canvas" style={column}>
          <Collapsible variant="bordered" defaultOpen>
            <CollapsibleTrigger>Workspace</CollapsibleTrigger>
            <CollapsibleContent>
              <Collapsible defaultOpen>
                <CollapsibleTrigger>Members</CollapsibleTrigger>
                <CollapsibleContent>14 members in 3 teams.</CollapsibleContent>
              </Collapsible>
              <Collapsible>
                <CollapsibleTrigger>Integrations</CollapsibleTrigger>
                <CollapsibleContent>4 integrations connected.</CollapsibleContent>
              </Collapsible>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas" style={column}>
          <Collapsible disabled defaultOpen>
            <CollapsibleTrigger>Locked by policy</CollapsibleTrigger>
            <CollapsibleContent>Your organisation manages these settings.</CollapsibleContent>
          </Collapsible>
        </div>
      </section>
      <DocsCodeBlock code={collapsibleCode} />
    </article>
  );
}
