import type { LineChartProps } from './LineChart';
import { CartesianChart } from './LineChart';

export interface AreaChartProps extends Omit<LineChartProps, 'zeroBaseline'> {
  // Ten sam zestaw propsów co LineChart; oś Y zawsze od zera, bo pole pod linią oznacza wielkość.
}

/** Area Chart — linie z wypełnieniem serii na ~10% krycia; oś Y od zera. */
export function AreaChart(props: AreaChartProps) {
  return <CartesianChart {...props} area zeroBaseline />;
}
