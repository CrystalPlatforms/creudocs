import { Avatar, Badge, Timeline, TimelineItem } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconCircleCheck, IconHome, IconRocket, IconTruck } from '@tabler/icons-react';
import { portrait } from './demo-media';
import { column } from './demo-helpers';

const shipping = [
  { status: 'done' as const, title: 'Order placed', description: 'Northwind confirmed order #2041.', time: 'Mon 09:12' },
  { status: 'done' as const, title: 'Packed', description: '4 items picked and boxed in the Berlin warehouse.', time: 'Mon 15:40' },
  { status: 'current' as const, title: 'In transit', description: 'With the carrier — arriving at the Warsaw hub.', time: 'Today 07:05' },
  { status: 'pending' as const, title: 'Out for delivery', description: 'Scheduled for tomorrow morning.', time: 'Tomorrow' },
  { status: 'pending' as const, title: 'Delivered', description: 'A signature is required on arrival.', time: '—' },
];

const release = [
  { status: 'done' as const, title: 'Feature freeze', description: 'Branch cut from main.' },
  { status: 'done' as const, title: 'QA pass', description: '148 checks, 2 minor notes.' },
  { status: 'error' as const, title: 'Release build failed', description: 'Signing step timed out. Pipeline rerun at 14:20.' },
  { status: 'current' as const, title: 'Fix and rebuild', description: 'Credentials rotated, build #312 queued.' },
  { status: 'pending' as const, title: 'Publish to store', description: 'Waiting for the signed artefact.' },
];

const timelineCode = `import { Timeline, TimelineItem } from '@crystalplatforms/creu';

<Timeline aria-label="Order history">
  <TimelineItem status="done" title="Order placed" description="Northwind confirmed order #2041." meta="Mon 09:12" />
  <TimelineItem status="current" title="In transit" description="With the carrier." meta="Today 07:05" />
  <TimelineItem status="pending" title="Delivered" description="A signature is required on arrival." />
</Timeline>`;

export default function TimelinePage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Timeline</h1>
      </header>

      <section className="docs-section">
        <h2>Vertical</h2>
        <div className="docs-canvas" style={column}>
          <Timeline aria-label="Order history">
            {shipping.map((event) => (
              <TimelineItem key={event.title} status={event.status} title={event.title} description={event.description} meta={event.time} />
            ))}
          </Timeline>
        </div>
        <p className="docs-note">Done, current and pending markers each carry a different glyph, not just a colour.</p>
      </section>

      <section className="docs-section">
        <h2>With an error</h2>
        <div className="docs-canvas" style={column}>
          <Timeline>
            {release.map((event) => (
              <TimelineItem key={event.title} status={event.status} title={event.title} description={event.description} />
            ))}
          </Timeline>
        </div>
      </section>

      <section className="docs-section">
        <h2>Custom markers</h2>
        <div className="docs-canvas" style={column}>
          <Timeline>
            <TimelineItem status="done" title="Launched" description="v2.4 went to production." icon={<IconRocket size={12} stroke={1.75} aria-hidden />} iconLabel="Launch" meta="12 Nov" />
            <TimelineItem status="done" title="Picked up" description="Handed to the carrier." icon={<IconTruck size={12} stroke={1.75} aria-hidden />} iconLabel="Shipping" meta="13 Nov" />
            <TimelineItem status="done" title="Signed off" description="Maya approved the delivery." icon={<Avatar size="xs" src={portrait('#10b981', '#0ea5e9')} alt="Maya Lindqvist" />} iconLabel="Approved by Maya Lindqvist" meta="14 Nov" />
            <TimelineItem status="pending" title="Installed" description="On-site setup next week." icon={<IconHome size={12} stroke={1.75} aria-hidden />} iconLabel="Installation" />
          </Timeline>
        </div>
      </section>

      <section className="docs-section">
        <h2>Horizontal</h2>
        <div className="docs-canvas" style={column}>
          <Timeline orientation="horizontal" aria-label="Checkout steps">
            <TimelineItem status="done" title="Cart" meta="Step 1" />
            <TimelineItem status="done" title="Shipping" meta="Step 2" />
            <TimelineItem status="current" title="Payment" meta="Step 3" />
            <TimelineItem status="pending" title="Confirm" meta="Step 4" />
          </Timeline>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <Timeline size="sm" aria-label="Small timeline">
            <TimelineItem status="done" title="Small" description="Dense lists and sidebars" />
            <TimelineItem status="current" title="In review" />
            <TimelineItem status="pending" title="Planned" />
          </Timeline>
          <Timeline size="lg" aria-label="Large timeline">
            <TimelineItem status="done" title="Large" description="Marketing pages and onboarding" />
            <TimelineItem status="current" title="In review" />
            <TimelineItem status="pending" title="Planned" />
          </Timeline>
        </div>
      </section>

      <section className="docs-section">
        <h2>Extra content</h2>
        <div className="docs-canvas" style={column}>
          <Timeline>
            <TimelineItem
              status="done"
              title="Design review"
              description="Notes and open questions from the session."
              meta="Yesterday"
            >
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <Badge variant="accent">Approved</Badge>
                <Badge>2 comments</Badge>
              </div>
            </TimelineItem>
            <TimelineItem status="current" title="Accessibility pass" description="Keyboard and screen-reader checks." meta="Today">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-sm)' }}>
                <IconCircleCheck size={14} stroke={1.75} aria-hidden /> 6 of 9 flows checked
              </div>
            </TimelineItem>
          </Timeline>
        </div>
      </section>
      <DocsCodeBlock code={timelineCode} />
    </article>
  );
}
