import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { DataGrid, EmptyState } from '../creu';
import type { DataGridColumn, GridKey } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconSearch } from '@tabler/icons-react';
import { portrait } from './demo-media';

interface Person {
  id: number;
  name: string;
  team: string;
  role: string;
  city: string;
  amount: number;
  score: number;
  active: boolean;
}

/** Deterministic generator (mulberry32) — the same 10,000 rows on every open, no network. */
function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const firstNames = ['Ava', 'Liam', 'Maya', 'Noah', 'Iris', 'Theo', 'Zoe', 'Elena', 'Omar', 'Priya', 'Hugo', 'Nora'];
const lastNames = ['Stone', 'Ortega', 'Lindqvist', 'Fischer', 'Novak', 'Marchetti', 'Haddad', 'Weber', 'Okafor', 'Das', 'Lindgren', 'Rossi'];
const teams = ['Atlas', 'Northwind', 'Harbor', 'Cobalt'];
const roles = ['Designer', 'Engineer', 'Researcher', 'Analyst', 'Manager'];
const cities = ['Warsaw', 'Berlin', 'Lisbon', 'Oslo', 'Kyoto', 'Toronto'];

const people: Person[] = (() => {
  const random = seeded(20261127);
  return Array.from({ length: 10_000 }, (_, index) => ({
    id: index + 1,
    name: `${firstNames[Math.floor(random() * firstNames.length)]} ${lastNames[Math.floor(random() * lastNames.length)]}`,
    team: teams[Math.floor(random() * teams.length)],
    role: roles[Math.floor(random() * roles.length)],
    city: cities[Math.floor(random() * cities.length)],
    amount: Math.round(random() * 48_000 + 120),
    score: Math.round(random() * 1000) / 10,
    active: random() > 0.4,
  }));
})();

const euro = (value: number) => `€${value.toLocaleString('en-US')}`;
const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;

const baseColumns: DataGridColumn<Person>[] = [
  { key: 'id', header: 'ID', width: 80, sortable: true, pinned: 'left', resizable: false },
  { key: 'name', header: 'Name', width: 180, sortable: true, pinned: 'left' },
  { key: 'team', header: 'Team', width: 140, sortable: true },
  { key: 'role', header: 'Role', width: 150 },
  { key: 'city', header: 'City', width: 130 },
  { key: 'amount', header: 'Amount', width: 140, align: 'end', sortable: true, render: (row) => euro(row.amount) },
  { key: 'score', header: 'Score', width: 110, align: 'end', sortable: true, render: (row) => row.score.toFixed(1) },
  { key: 'active', header: 'Active', width: 110, render: (row) => (row.active ? 'Yes' : 'No') },
];

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="docs-note" style={{ marginTop: 0 }} aria-live="polite">
      {children}
    </p>
  );
}

const dataGridCode = `import { DataGrid } from '@crystalplatforms/creu';

<DataGrid
  height={220}
  rowKey={(row) => row.id}
  aria-label="Team spend"
  columns={[
    { key: 'name', header: 'Name', width: 160, sortable: true },
    { key: 'team', header: 'Team', width: 120 },
    { key: 'amount', header: 'Amount', width: 120, align: 'end', render: (row) => \`€\${row.amount}\` },
  ]}
  rows={[
    { id: 1, name: 'Ava Stone', team: 'Atlas', amount: 1240 },
    { id: 2, name: 'Liam Ortega', team: 'Harbor', amount: 860 },
    { id: 3, name: 'Maya Lindqvist', team: 'Cobalt', amount: 2100 },
  ]}
/>`;

export default function DataGridPage() {
  const [selected, setSelected] = useState<GridKey[]>([1, 2, 3]);
  const [lastRow, setLastRow] = useState('none');
  const [resized, setResized] = useState('none');
  const [orderChanged, setOrderChanged] = useState(false);

  const simpleColumns = useMemo(() => baseColumns.filter((entry) => entry.key !== 'active' && entry.key !== 'city'), []);
  const pinnedColumns = useMemo(
    () => baseColumns.map((entry) => (entry.key === 'amount' ? { ...entry, pinned: 'right' as const } : entry)),
    [],
  );

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Data Grid</h1>
      </header>

      <section className="docs-section">
        <h2>10,000 rows</h2>
        <div className="docs-canvas" style={column}>
          <DataGrid
            columns={simpleColumns}
            rows={people}
            rowKey={(row) => row.id}
            height={380}
            aria-label="People, 10,000 rows"
            defaultSort={{ key: 'id', direction: 'asc' }}
            onColumnResize={(key, width) => setResized(`${key} → ${Math.round(width)} px`)}
            onColumnOrderChange={() => setOrderChanged(true)}
          />
          <Note>
            Only the visible rows are in the DOM. Last resize: {resized}. Column order changed: {orderChanged ? 'yes' : 'not yet'}. Drag a header to reorder.
          </Note>
        </div>
        <p className="docs-note">
          Tab enters the grid on one cell; arrows move, Page Up / Down jump, Ctrl or Cmd + Home goes to the first cell. In a
          header, Shift + Left / Right resizes and Enter sorts.
        </p>
      </section>

      <section className="docs-section">
        <h2>Pinned columns and multiple selection</h2>
        <div className="docs-canvas" style={column}>
          <DataGrid
            columns={pinnedColumns}
            rows={people}
            rowKey={(row) => row.id}
            height={340}
            selectionMode="multiple"
            selected={selected}
            onSelectedChange={setSelected}
            aria-label="People with pinned columns"
          />
          <Note>{selected.length} rows selected. Scroll sideways: ID and Name stay left, Amount stays right.</Note>
        </div>
      </section>

      <section className="docs-section">
        <h2>Single selection and row click</h2>
        <div className="docs-canvas" style={column}>
          <DataGrid
            columns={[
              { key: 'name', header: 'Name', width: 200, sortable: true, render: (row) => (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <img src={portrait('#3b82f6', '#8b5cf6')} alt="" width={22} height={22} style={{ borderRadius: '50%' }} />
                  {row.name}
                </span>
              ) },
              { key: 'team', header: 'Team', width: 140 },
              { key: 'city', header: 'City', width: 140 },
              { key: 'role', header: 'Role', width: 160 },
            ]}
            rows={people}
            rowKey={(row) => row.id}
            height={300}
            selectionMode="single"
            onRowClick={(row) => setLastRow(`${row.name} (#${row.id})`)}
            aria-label="People with single selection"
          />
          <Note>
            Click a row or press Space to select it; double-click or Enter activates it. Last activated: {lastRow}
          </Note>
        </div>
      </section>

      <section className="docs-section">
        <h2>Loading and empty</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <div style={{ width: 340 }}>
            <DataGrid columns={baseColumns.slice(0, 3)} rows={people} rowKey={(row) => row.id} height={220} loading aria-label="Loading people" />
          </div>
          <div style={{ width: 340 }}>
            <DataGrid
              columns={baseColumns.slice(0, 3)}
              rows={[]}
              rowKey={(row) => row.id}
              height={220}
              aria-label="People without results"
              empty={
                <EmptyState size="sm" icon={<IconSearch size={16} stroke={1.75} aria-hidden />} title="No matching people" />
              }
            />
          </div>
        </div>
      </section>
      <DocsCodeBlock code={dataGridCode} />
    </article>
  );
}
