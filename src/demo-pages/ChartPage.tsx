import { AreaChart, BarChart, DonutChart, LineChart, Sparkline } from '../creu';
import type { ChartRow, ChartSeries } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const column = { flexDirection: 'column', alignItems: 'stretch', gap: 18 } as const;

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const revenue: ChartRow[] = months.map((month, index) => ({
  label: month,
  revenue: [18, 22, 19, 27, 31, 29, 36, 34, 41, 39, 47, 52][index] * 1000,
}));

const channels: ChartRow[] = months.map((month, index) => ({
  label: month,
  direct: [11, 13, 12, 16, 18, 17, 21, 20, 24, 23, 27, 30][index] * 1000,
  partner: [7, 9, 7, 11, 13, 12, 15, 14, 17, 16, 20, 22][index] * 1000,
}));

const channelSeries: ChartSeries[] = [
  { key: 'direct', label: 'Direct' },
  { key: 'partner', label: 'Partner' },
];

const traffic: ChartRow[] = months.map((month, index) => ({
  label: month,
  web: [4.2, 4.8, 5.1, 6.3, 6.9, 7.4, 8.8, 8.1, 9.6, 10.2, 11.4, 12.9][index],
  mobile: [2.1, 2.4, 2.9, 3.6, 3.9, 4.8, 5.6, 5.2, 6.1, 6.8, 7.3, 8.4][index],
  api: [0.6, 0.7, 0.9, 1.1, 1.4, 1.3, 1.8, 2.1, 2.0, 2.6, 2.9, 3.4][index],
}));

const trafficSeries: ChartSeries[] = [
  { key: 'web', label: 'Web' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'api', label: 'API' },
];

const storage: ChartRow[] = months.map((month, index) => ({
  label: month,
  used: [32, 34, 33, 38, 41, 45, 44, 49, 53, 57, 60, 64][index],
  free: [28, 26, 27, 22, 19, 15, 16, 11, 7, 3, 0, 0][index],
}));

const storageSeries: ChartSeries[] = [
  { key: 'used', label: 'Used' },
  { key: 'free', label: 'Free' },
];

const shares: ChartRow[] = [
  { label: 'Enterprise', value: 46 },
  { label: 'Mid-market', value: 28 },
  { label: 'Self-serve', value: 19 },
  { label: 'Other', value: 7 },
];

const formatEuro = (value: number) => (value >= 1000 ? `€${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}K` : `€${value}`);
const formatK = (value: number) => `${value.toFixed(1)}K`;

const chartCode = `import { BarChart } from '@crystalplatforms/creu';

<BarChart
  height={220}
  aria-label="Monthly revenue in euros"
  series={[{ key: 'revenue', label: 'Revenue' }]}
  data={[
    { label: 'Jan', revenue: 18000 },
    { label: 'Feb', revenue: 22000 },
    { label: 'Mar', revenue: 19000 },
    { label: 'Apr', revenue: 27000 },
  ]}
/>`;

export default function ChartPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Chart</h1>
      </header>

      <section className="docs-section">
        <h2>Bar chart</h2>
        <div className="docs-canvas" style={column}>
          <BarChart
            data={revenue}
            series={[{ key: 'revenue', label: 'Revenue' }]}
            height={220}
            formatValue={formatEuro}
            aria-label="Monthly revenue, January to December, in euros"
          />
          <BarChart
            data={channels}
            series={channelSeries}
            height={220}
            formatValue={formatEuro}
            aria-label="Monthly revenue by channel, direct and partner, in euros"
          />
          <BarChart
            data={channels}
            series={channelSeries}
            stacked
            height={220}
            formatValue={formatEuro}
            aria-label="Monthly revenue stacked by channel, in euros"
          />
        </div>
        <p className="docs-note">Single series (no legend), grouped series and a stacked variant. Hover or focus a column for the values.</p>
      </section>

      <section className="docs-section">
        <h2>Line chart</h2>
        <div className="docs-canvas" style={column}>
          <LineChart data={traffic} series={trafficSeries} height={260} formatValue={formatK} aria-label="Monthly sessions in thousands for web, mobile and API" />
        </div>
        <p className="docs-note">Crosshair snaps to the month; up to four series get end labels; legend entries toggle series with the keyboard.</p>
      </section>

      <section className="docs-section">
        <h2>Area chart</h2>
        <div className="docs-canvas" style={column}>
          <AreaChart data={storage} series={storageSeries} height={240} formatValue={(value) => `${value} TB`} aria-label="Storage used and free in terabytes, January to December" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Donut chart</h2>
        <div className="docs-canvas">
          <DonutChart data={shares} height={220} formatValue={(value) => `${value}%`} centerLabel="of revenue" aria-label="Revenue share by segment" />
        </div>
        <p className="docs-note">Part-to-whole at a glance, six slices at most. Each slice is focusable; the centre shows the total.</p>
      </section>

      <section className="docs-section">
        <h2>Sparkline</h2>
        <div className="docs-canvas" style={{ alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 220 }}>
            <span style={{ fontSize: 'var(--creu-text-xs)', color: 'var(--creu-fg-muted)' }}>Sign-ups</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <strong style={{ fontSize: 'var(--creu-text-xl)', fontWeight: 500 }}>1,284</strong>
              <Sparkline values={[12, 18, 14, 22, 19, 28, 24, 31, 27, 35, 30, 38]} height={28} fill aria-label="Sign-ups over the last 12 weeks, rising from 12 to 38" />
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 220 }}>
            <span style={{ fontSize: 'var(--creu-text-xs)', color: 'var(--creu-fg-muted)' }}>Churn</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <strong style={{ fontSize: 'var(--creu-text-xl)', fontWeight: 500 }}>2.1%</strong>
              <Sparkline values={[4.8, 4.1, 4.5, 3.6, 3.2, 3.4, 2.9, 2.6, 2.8, 2.3, 2.2, 2.1]} height={28} color="var(--creu-chart-3)" aria-label="Churn rate over the last 12 weeks, falling from 4.8 to 2.1 percent" />
            </span>
          </div>
          <Sparkline values={[3, 5, 4, 7, 6, 9, 8]} height={48} style={{ width: 120 }} aria-label="Seven point trend" />
        </div>
      </section>
      <DocsCodeBlock code={chartCode} />
    </article>
  );
}
