import { useEffect, useState } from 'react';
import {
  Button,
  Checkbox,
  DataTable,
  EmptyState,
  Pagination,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '../creu';
import type { DataTableColumn, DataTableKey, DataTableSort } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';
import { IconFileText, IconRefresh } from '@tabler/icons-react';
import { iconProps } from './demo-helpers';

type Status = 'Paid' | 'Pending' | 'Overdue';

interface Order {
  id: string;
  customer: string;
  items: number;
  amount: number;
  date: string;
  status: Status;
}

const statusColor: Record<Status, string> = {
  Paid: 'var(--creu-accent)',
  Pending: 'var(--creu-fg-muted)',
  Overdue: 'var(--creu-destructive)',
};

const customers = ['Contoso Ltd', 'Fabrikam Inc', 'Northwind Traders', 'Lucerne Publishing', 'Adventure Works', 'Tailspin Toys'];
const statuses: Status[] = ['Paid', 'Paid', 'Pending', 'Paid', 'Overdue', 'Pending'];

const orders: Order[] = Array.from({ length: 24 }, (_, index) => ({
  id: `#20${41 + index}`,
  customer: customers[index % customers.length],
  items: 1 + ((index * 7) % 9),
  amount: 96 + ((index * 137) % 2400),
  date: `Nov ${String(1 + (index % 27)).padStart(2, '0')}`,
  status: statuses[index % statuses.length],
}));

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;
const docNames = ['Atlas brief.pdf', 'Budget FY27.xlsx', 'Kickoff deck.key'];
const docSizes = ['2.4 MB', '0.8 MB', '14.0 MB'];

function StatusPill({ status }: { status: Status }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
      <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: statusColor[status] }} />
      {status}
    </span>
  );
}

const euro = (value: number) => `€${value.toLocaleString('en-US')}`;

const sortableColumns: DataTableColumn<Order>[] = [
  { key: 'id', header: 'Order', sortable: true, width: 90, nowrap: true },
  { key: 'customer', header: 'Customer', sortable: true },
  { key: 'status', header: 'Status', sortable: true, render: (row) => <StatusPill status={row.status} /> },
  { key: 'date', header: 'Date', sortable: true, sortValue: (row) => Number(row.date.slice(4)) },
  { key: 'amount', header: 'Amount', sortable: true, align: 'end', render: (row) => euro(row.amount) },
];

const selectableColumns: DataTableColumn<Order>[] = [
  { key: 'id', header: 'Order', nowrap: true },
  { key: 'customer', header: 'Customer' },
  { key: 'items', header: 'Items', align: 'end' },
  { key: 'amount', header: 'Amount', align: 'end', render: (row) => euro(row.amount) },
];

const stateColumns: DataTableColumn<Order>[] = [
  { key: 'id', header: 'Order', sortable: true },
  { key: 'customer', header: 'Customer' },
  { key: 'amount', header: 'Amount', align: 'end' },
];

const tableCode = `import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@crystalplatforms/creu';

<Table>
  <TableCaption>Orders from the last 30 days.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Order</TableHead>
      <TableHead>Customer</TableHead>
      <TableHead align="end">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell nowrap>#2041</TableCell>
      <TableCell>Contoso Ltd</TableCell>
      <TableCell align="end">€1,240</TableCell>
    </TableRow>
    <TableRow>
      <TableCell nowrap>#2042</TableCell>
      <TableCell>Northwind Traders</TableCell>
      <TableCell align="end">€860</TableCell>
    </TableRow>
  </TableBody>
</Table>`;

export default function TablePage() {
  const [lastRow, setLastRow] = useState('none');
  const [selected, setSelected] = useState<DataTableKey[]>(['#2041', '#2044']);
  const [sort, setSort] = useState<DataTableSort | null>({ key: 'amount', direction: 'desc' });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pickedDocs, setPickedDocs] = useState<string[]>(['Atlas brief.pdf']);
  const toggleDoc = (name: string) =>
    setPickedDocs((current) => (current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name]));

  // First load: a skeleton for 1.5s, then the empty state — Reload does the same.
  useEffect(() => {
    if (!loading) return undefined;
    const id = window.setTimeout(() => setLoading(false), 1500);
    return () => window.clearTimeout(id);
  }, [loading]);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Table / Data Table</h1>
      </header>

      <section className="docs-section">
        <h2>Composition</h2>
        <div className="docs-canvas" style={column}>
          <Table>
            <TableCaption>Orders from the last 30 days, grouped by customer.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead align="end">Items</TableHead>
                <TableHead align="end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.slice(0, 4).map((order) => (
                <TableRow key={order.id}>
                  <TableCell nowrap>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell align="end">{order.items}</TableCell>
                  <TableCell align="end">{euro(order.amount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>Total</TableCell>
                <TableCell align="end">14</TableCell>
                <TableCell align="end">{euro(orders.slice(0, 4).reduce((sum, order) => sum + order.amount, 0))}</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </section>

      <section className="docs-section">
        <h2>Variants and dividers</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          {(['bordered', 'plain'] as const).map((variant) =>
            (['horizontal', 'vertical', 'both', 'none'] as const).map((dividers) => (
              <Table key={`${variant}-${dividers}`} variant={variant} dividers={dividers} size="sm" style={{ width: 160 }}>
                <TableHeader>
                  <TableRow>
                    <TableHead>A</TableHead>
                    <TableHead>B</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>1</TableCell>
                    <TableCell>2</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3</TableCell>
                    <TableCell>4</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            )),
          )}
        </div>
        <p className="docs-note">Bordered and plain, with horizontal, vertical, both or no dividers.</p>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas" style={column}>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Table key={size} size={size}>
              <TableHeader>
                <TableRow>
                  <TableHead>{size} size</TableHead>
                  <TableHead align="end">Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Cell padding follows the size</TableCell>
                  <TableCell align="end">1,284</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Hover, selection and click</h2>
        <div className="docs-canvas" style={column}>
          <Table hoverable>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Status</TableHead>
                <TableHead align="end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.slice(4, 9).map((order, index) => (
                <TableRow
                  key={order.id}
                  selected={index === 1}

                  onClick={() => setLastRow(order.id)}
                >
                  <TableCell nowrap>{order.id}</TableCell>
                  <TableCell>
                    <StatusPill status={order.status} />
                  </TableCell>
                  <TableCell align="end">{euro(order.amount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="docs-note" style={{ marginTop: 0 }} aria-live="polite">
            Rows are clickable (Enter or Space works too). Last clicked: {lastRow}
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Sticky header</h2>
        <div className="docs-canvas" style={column}>
          <Table stickyHeader maxHeight={180}>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead align="end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell nowrap>{order.date}</TableCell>
                  <TableCell align="end">{euro(order.amount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="docs-section">
        <h2>Data Table — sorting</h2>
        <div className="docs-canvas" style={column}>
          <DataTable
            columns={sortableColumns}
            rows={orders}
            rowKey={(row) => row.id}
            sort={sort}
            onSortChange={setSort}
            maxHeight={320}
            stickyHeader
            aria-label="Orders sorted by the chosen column"
          />
          <p className="docs-note" style={{ marginTop: 0 }} aria-live="polite">
            Sort: {sort ? `${sort.key} ${sort.direction}` : 'none'} — click a header to cycle ascending, descending, none.
          </p>
        </div>
      </section>

      <section className="docs-section">
        <h2>Data Table — selection and pagination</h2>
        <div className="docs-canvas" style={column}>
          <DataTable
            columns={selectableColumns}
            rows={orders}
            rowKey={(row) => row.id}
            selectable
            selected={selected}
            onSelectedChange={setSelected}
            page={page}
            pageSize={8}
            aria-label="Orders with row selection"
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <p className="docs-note" style={{ margin: 0 }} aria-live="polite">
              {selected.length} selected
            </p>
            <Pagination total={3} page={page} onChange={setPage} aria-label="Orders pages" />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Loading and empty</h2>
        <div className="docs-canvas" style={{ alignItems: 'flex-start' }}>
          <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button
              size="sm"
              onClick={() => setLoading(true)}
            >
              <IconRefresh {...iconProps} /> Reload
            </Button>
            <DataTable
              columns={stateColumns}
              rows={loading ? orders : []}
              loading={loading}
              loadingRows={4}
              rowKey={(row) => row.id}
              aria-label="Orders loading"
              empty={<EmptyState size="sm" icon={<IconFileText {...iconProps} />} title="No orders yet" description="New orders appear here." />}
            />
            <p className="docs-note" style={{ margin: 0 }}>
              Reload shows the skeleton rows for 1.5 seconds, then the empty state.
            </p>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Composed controls</h2>
        <div className="docs-canvas" style={column}>
          <Table size="sm">
            <TableHeader>
              <TableRow>
                <TableHead className="docs-table-check">
                  <Checkbox
                    size="sm"
                    aria-label="Select all"
                    checked={pickedDocs.length === docNames.length}
                    indeterminate={pickedDocs.length > 0 && pickedDocs.length < docNames.length}
                    onCheckedChange={() => setPickedDocs(pickedDocs.length === docNames.length ? [] : docNames)}
                  />
                </TableHead>
                <TableHead>Document</TableHead>
                <TableHead align="end">Size</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {docNames.map((name, index) => {
                const picked = pickedDocs.includes(name);
                return (
                  <TableRow
                    key={name}
                    selected={picked}
                    tabIndex={-1}
                    onClick={() => toggleDoc(name)}
                  >
                    <TableCell className="docs-table-check">
                      <Checkbox size="sm" aria-label={`Select ${name}`} checked={picked} onCheckedChange={() => toggleDoc(name)} />
                    </TableCell>
                    <TableCell>{name}</TableCell>
                    <TableCell align="end">{docSizes[index]}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </section>
      <DocsCodeBlock code={tableCode} />
    </article>
  );
}
