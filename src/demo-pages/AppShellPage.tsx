import { useState } from 'react';
import {
  AppBar,
  AppShell,
  Avatar,
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Grid,
  IconButton,
  Item,
  List,
  Sidebar,
  Stack,
  StatCard,
  Tabs,
} from '../creu';
import type { SidebarSection, TabItem } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import {
  IconBell,
  IconCreditCard,
  IconFileText,
  IconFolder,
  IconHistory,
  IconKey,
  IconLayoutDashboard,
  IconMenu2,
  IconPlus,
  IconSearch,
  IconSettings,
  IconUser,
  IconUsers,
} from '@tabler/icons-react';
import { portrait } from './demo-media';
import { Labelled, iconProps } from './demo-helpers';

const frame = { border: '1px solid var(--creu-border)', borderRadius: 'var(--creu-radius-lg)', overflow: 'hidden' } as const;

const sections: SidebarSection[] = [
  {
    label: 'Workspace',
    items: [
      { value: 'overview', label: 'Overview', icon: <IconLayoutDashboard {...iconProps} /> },
      { value: 'documents', label: 'Documents', icon: <IconFileText {...iconProps} />, badge: 12 },
      { value: 'projects', label: 'Projects', icon: <IconFolder {...iconProps} /> },
    ],
  },
  {
    label: 'Account',
    items: [
      { value: 'team', label: 'Team', icon: <IconUsers {...iconProps} /> },
      { value: 'settings', label: 'Settings', icon: <IconSettings {...iconProps} /> },
    ],
  },
];

const recent = [
  { id: 'ridge', title: 'Ridge line above the valley', description: 'Field notes · Ava Stone', meta: '2h', photo: portrait('#f59e0b', '#ef4444'), author: 'Ava Stone' },
  { id: 'budget', title: 'Budget FY27', description: 'Spreadsheet · Liam Ortega', meta: '5h', author: 'Liam Ortega' },
  { id: 'brief', title: 'Atlas brief', description: 'Document · Maya Lindqvist', meta: '1d', author: 'Maya Lindqvist' },
];

function Bar() {
  return (
    <AppBar
      sticky
      leading={
        <IconButton size="sm" label="Open menu">
          <IconMenu2 {...iconProps} />
        </IconButton>
      }
      title="Atlas Workspace"
      actions={
        <>
          <IconButton size="sm" label="Search">
            <IconSearch {...iconProps} />
          </IconButton>
          <IconButton size="sm" label="Notifications">
            <IconBell {...iconProps} />
          </IconButton>
          <Button size="sm" variant="accent">
            Invite
          </Button>
        </>
      }
    />
  );
}

function Dashboard({ active, statColumns = "auto" }: { active: string; statColumns?: 3 | "auto" }) {
  const [opened, setOpened] = useState('nothing yet');

  return (
    <div>
      <Stack direction="row" justify="between" align="center" wrap>
        <strong style={{ fontSize: 'var(--creu-text-xl)', fontWeight: 500, letterSpacing: 'var(--creu-tracking)' }}>
          {tabItems.find((item) => item.value === active)?.label ?? 'Overview'}
        </strong>
        <Button size="sm" variant="accent" leading={<IconPlus {...iconProps} />}>
          New document
        </Button>
      </Stack>
      <Grid columns={statColumns} minItemWidth={120} gap="sm" style={{ marginTop: 16 }}>
        <StatCard size="sm" label="Open documents" value="128" trend="up" delta="+6" />
        <StatCard size="sm" label="Review due" value="9" trend="down" delta="−2" />
        <StatCard size="sm" label="Members" value="14" />
      </Grid>
      <Card padding="sm" style={{ marginTop: 16 }}>
        <CardHeader title="Recent" description="Edited this week" />
        <List variant="plain" dividers="inset" size="sm" style={{ marginTop: 4 }}>
          {recent.map((doc) => (
            <Item
              key={doc.id}
              leading={doc.photo ? <Avatar src={doc.photo} alt={doc.author} size="sm" /> : <Avatar name={doc.author} size="sm" />}
              title={doc.title}
              description={doc.description}
              meta={doc.meta}
              chevron
              onClick={() => setOpened(doc.title)}
            />
          ))}
        </List>
        <CardFooter justify="start">
          <span aria-live="polite" style={{ color: 'var(--creu-fg-muted)', fontSize: 'var(--creu-text-xs)' }}>
            Last opened: {opened}
          </span>
        </CardFooter>
      </Card>
    </div>
  );
}

const accountLinks = [
  { value: 'profile', label: 'Profile', icon: <IconUser {...iconProps} /> },
  { value: 'billing', label: 'Billing', icon: <IconCreditCard {...iconProps} /> },
  { value: 'access', label: 'Access tokens', icon: <IconKey {...iconProps} /> },
  { value: 'audit', label: 'Audit log', icon: <IconHistory {...iconProps} /> },
];

/** A custom node instead of Sidebar: a Box as the navigation landmark holding a list of Items. */
function AccountNav({ active, onSelect }: { active: string; onSelect: (value: string) => void }) {
  return (
    <Box as="nav" aria-label="Account" padding="sm" style={{ height: '100%' }}>
      <List variant="plain" dividers="none" size="sm">
        {accountLinks.map((link) => (
          <Item
            key={link.value}
            leading={link.icon}
            title={link.label}
            selected={active === link.value}
            onClick={() => onSelect(link.value)}
          />
        ))}
      </List>
    </Box>
  );
}

const tabItems: TabItem[] = sections.flatMap((section) => section.items).map(({ value, label, icon }) => ({ value, label, icon }));

/** Navigation for the narrow shell: library Tabs in the side slot. No panels — the shell drives the content. */
function WorkspaceTabs({ value, onChange, iconsOnly = false }: { value: string; onChange: (value: string) => void; iconsOnly?: boolean }) {
  return (
    <Tabs
      items={tabItems}
      value={value}
      onValueChange={(next) => {
        if (typeof next === 'string' && next !== '') onChange(next);
      }}
      aria-label="Workspace sections"
      className={iconsOnly ? 'docs-tabs-icons' : undefined}
    />
  );
}

const appShellCode = `import { AppBar, AppShell, Sidebar } from '@crystalplatforms/creu';

<AppShell
  header={<AppBar title="Atlas Workspace" />}
  headerLabel="Application header"
  sidebarLabel="Application sidebar"
  mainLabel="Workspace content"
  sidebar={
    <Sidebar
      aria-label="Workspace"
      defaultActiveValue="overview"
      items={[
        { value: 'overview', label: 'Overview' },
        { value: 'documents', label: 'Documents', badge: 12 },
        { value: 'settings', label: 'Settings' },
      ]}
    />
  }
>
  <div style={{ padding: 24 }}>Your workspace content lives here.</div>
</AppShell>`;

export default function AppShellPage() {
  const [active, setActive] = useState('overview');
  const [rightActive, setRightActive] = useState('billing');

  const sidebar = (
    <Sidebar
      sections={sections}
      header="Atlas"
      footer="Ava Stone · Admin"
      activeValue={active}
      onSelect={(item) => setActive(item.value)}
      aria-label="Workspace navigation"
    />
  );

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>App Shell</h1>
      </header>

      <section className="docs-section">
        <h2>Full shell</h2>
        <div className="docs-canvas">
          <Labelled label="AppBar on top, Sidebar on the left in a sunken column, scrollable content">
            <AppShell header={<Bar />} sidebar={sidebar} mainAs="div" style={{ ...frame, height: 480 }}>
              <Dashboard active={active} />
            </AppShell>
          </Labelled>
        </div>
        <p className="docs-note">
          Tab order follows the regions: bar, sidebar, content. In an app the content is a <code>&lt;main&gt;</code> landmark and the AppBar is the banner; here it renders as a <code>div</code> because the docs page already has one.
        </p>
      </section>

      <section className="docs-section">
        <h2>Right side, custom aside, no header</h2>
        <div className="docs-canvas">
          <Labelled label="sidebarSide = right, sidebarWidth = 180, a Box with a List of Items instead of Sidebar">
            <AppShell
              sidebarSide="right"
              sidebarWidth={180}
              sidebar={<AccountNav active={rightActive} onSelect={setRightActive} />}
              mainAs="div"
              mainLabel="Account settings"
              style={{ ...frame, height: 320 }}
            >
              <Card padding="md" style={{ maxWidth: 420 }}>
                <CardHeader
                  title={accountLinks.find((link) => link.value === rightActive)?.label}
                  description="Account settings"
                  titleAs="span"
                />
                <CardBody>
                  Any node works as the sidebar: the items on the right are Item in a plain List, so they hover, press and mark the current section exactly like the rest of the library.
                </CardBody>
                <CardFooter>
                  <Button size="sm" variant="bordered">Cancel</Button>
                  <Button size="sm" variant="accent">Save changes</Button>
                </CardFooter>
              </Card>
            </AppShell>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Header only</h2>
        <div className="docs-canvas">
          <Labelled label="no sidebar — the content takes the full width">
            <AppShell header={<Bar />} mainAs="div" style={{ ...frame, height: 240 }}>
              <Dashboard active="overview" statColumns={3} />
            </AppShell>
          </Labelled>
        </div>
      </section>

      <section className="docs-section">
        <h2>Narrow</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start', gap: 14 }}>
          <Labelled label="600 px wide — Tabs as the navigation, icons and labels" width={600}>
            <AppShell header={<Bar />} sidebar={<WorkspaceTabs value={active} onChange={setActive} />} mainAs="div" style={{ ...frame, height: 420 }}>
              <Dashboard active={active} />
            </AppShell>
          </Labelled>
          <Labelled label="320 px wide — the same Tabs stretched, only the active tab keeps its label" width={320}>
            <AppShell header={<Bar />} sidebar={<WorkspaceTabs value={active} onChange={setActive} iconsOnly />} mainAs="div" style={{ ...frame, height: 420 }}>
              <Dashboard active={active} />
            </AppShell>
          </Labelled>
        </div>
        <p className="docs-note">
          Below 680 px the sidebar slot moves under the bar. Here it holds the library Tabs: with labels at 600 px, stretched at 320 px with only the active tab labelled (the other labels stay as the accessible names). A Sidebar in that slot would turn into a horizontal strip instead.
        </p>
      </section>
      <DocsCodeBlock code={appShellCode} />
    </article>
  );
}
