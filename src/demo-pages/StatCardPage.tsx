import { useState } from 'react';
import {
  Avatar,
  Button,
  Grid,
  GridItem,
  StatCard,
} from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import {
  IconActivity,
  IconClock,
  IconCurrencyDollar,
  IconShoppingCart,
  IconUsers,
} from '@tabler/icons-react';
import { portrait } from './demo-media';

const iconProps = { size: 18, stroke: 1.75, 'aria-hidden': true } as const;

const revenue = [31, 34, 33, 36, 38, 37, 40, 42, 41, 45, 47, 48];
const users = [12.1, 12.4, 12.9, 12.6, 12.2, 11.8, 11.9, 11.4, 11.1, 10.9, 10.7, 10.6];
const uptime = [99.98, 99.97, 99.99, 99.98, 100, 99.98, 99.99, 99.97, 99.98, 99.99, 99.98, 99.98];

const statCardCode = `import { StatCard } from '@crystalplatforms/creu';

<StatCard
  label="Monthly revenue"
  value="$48.2k"
  trend="up"
  delta="+12.4%"
  sparkline={[31, 34, 33, 36, 38, 37, 40, 42, 41, 45, 47, 48]}
  sparklineLabel="Monthly revenue, last 12 months, thousands of dollars"
/>`;

export default function StatCardPage() {
  const [lastAction, setLastAction] = useState('none');

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Stat Card</h1>
      </header>

      <section className="docs-section">
        <h2>Overview</h2>
        <div className="docs-canvas">
          <Grid columns="auto" minItemWidth={210} style={{ width: '100%' }}>
            <StatCard label="Revenue" value="$48,210" trend="up" delta="+12.4%" />
            <StatCard label="Active users" value="8,942" trend="down" delta="−3.1%" />
            <StatCard label="Uptime" value="99.98%" trend="flat" delta="0.00%" />
          </Grid>
        </div>
      </section>

      <section className="docs-section">
        <h2>Trend and delta</h2>
        <div className="docs-canvas">
          <Grid columns="auto" minItemWidth={170} gap="sm" style={{ width: '100%' }}>
            <StatCard label="up" value="1,204" trend="up" delta="+86" />
            <StatCard label="down" value="1,204" trend="down" delta="−86" />
            <StatCard label="flat" value="1,204" trend="flat" delta="±0" />
            <StatCard label="delta without trend" value="1,204" delta="vs last week" />
            <StatCard label="no delta" value="1,204" />
          </Grid>
        </div>
        <p className="docs-note">The arrow is the direction; the colour of the chip is only a second cue. Screen readers hear “rising”, “falling” or “steady” before the delta text.</p>
      </section>

      <section className="docs-section">
        <h2>Icon and avatar</h2>
        <div className="docs-canvas">
          <Grid columns="auto" minItemWidth={210} gap="sm" style={{ width: '100%' }}>
            <StatCard
              label="Orders"
              value="312"
              trend="up"
              delta="+4.2%"
              icon={<IconShoppingCart {...iconProps} />}
            />
            <StatCard
              label="Top account"
              value="Ava Stone"
              delta="$9,120"
              icon={<Avatar name="Ava Stone" src={portrait('#f59e0b', '#ef4444')} alt="Ava Stone" />}
            />
            <StatCard
              label="Avg. response"
              value="1.8 s"
              trend="down"
              delta="−0.3 s"
              icon={<IconActivity {...iconProps} />}
            />
          </Grid>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sparkline</h2>
        <div className="docs-canvas">
          <Grid columns="auto" minItemWidth={210} gap="sm" style={{ width: '100%' }}>
            <StatCard
              label="Monthly revenue"
              value="$48.2k"
              trend="up"
              delta="+12.4%"
              sparkline={revenue}
              sparklineLabel="Monthly revenue, last 12 months, thousands of dollars"
            />
            <StatCard
              label="Active users"
              value="10.6k"
              trend="down"
              delta="−3.1%"
              sparkline={users}
              sparklineLabel="Active users, last 12 months, thousands"
            />
            <StatCard
              label="Uptime"
              value="99.98%"
              trend="flat"
              delta="0.00%"
              sparkline={uptime}
              sparklineLabel="Uptime, last 12 months, percent"
            />
          </Grid>
        </div>
        <p className="docs-note">The sparkline comes from the library; its hidden table with the values is reachable for screen readers.</p>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <Grid columns={3} gap="sm" style={{ width: '100%' }}>
            <StatCard size="sm" label="Small" value="1,204" trend="up" delta="+86" />
            <StatCard size="md" label="Medium" value="1,204" trend="up" delta="+86" />
            <StatCard size="lg" label="Large" value="1,204" trend="up" delta="+86" />
          </Grid>
        </div>
      </section>

      <section className="docs-section">
        <h2>Footer</h2>
        <div className="docs-canvas">
          <Grid columns="auto" minItemWidth={230} gap="sm" style={{ width: '100%' }}>
            <StatCard
              label="Revenue"
              value="$48,210"
              trend="up"
              delta="+12.4%"
              footer={
                <>
                  <IconClock size={14} stroke={1.75} aria-hidden />
                  Updated 4 minutes ago
                </>
              }
            />
            <StatCard
              label="Active users"
              value="8,942"
              trend="down"
              delta="−3.1%"
              footer={
                <Button size="sm" variant="accent" onClick={() => setLastAction('footer button')}>
                  View report
                </Button>
              }
            />
          </Grid>
        </div>
      </section>

      <section className="docs-section">
        <h2>Clickable</h2>
        <div className="docs-canvas">
          <Grid columns="auto" minItemWidth={210} gap="sm" style={{ width: '100%' }}>
            <GridItem>
              <StatCard
                label="Revenue"
                value="$48,210"
                trend="up"
                delta="+12.4%"
                onClick={() => setLastAction('card click')}
              />
            </GridItem>
            <GridItem>
              <StatCard
                label="Open the Card docs"
                value="Linked"
                href="/components/card"
                actionLabel="Open the Card documentation"
              />
            </GridItem>
            <GridItem>
              <StatCard
                label="Archived"
                value="$1,020"
                onClick={() => setLastAction('should not fire')}
                disabled
              />
            </GridItem>
          </Grid>
          <p className="docs-note" style={{ marginTop: 0 }} aria-live="polite">
            Last action: {lastAction}. Click a card — it insets on press; the whole card is one keyboard stop.
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Variants</h2>
        <div className="docs-canvas">
          <Grid columns={3} gap="sm" style={{ width: '100%' }}>
            <StatCard variant="raised" label="Raised" value="1,204" icon={<IconCurrencyDollar {...iconProps} />} />
            <StatCard variant="inset" label="Inset" value="1,204" icon={<IconCurrencyDollar {...iconProps} />} />
            <StatCard variant="plain" label="Plain" value="1,204" icon={<IconUsers {...iconProps} />} />
          </Grid>
        </div>
      </section>
      <DocsCodeBlock code={statCardCode} />
    </article>
  );
}
