// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { LineChartProps } from './LineChart';
import { CartesianChart } from './LineChart';

export interface AreaChartProps extends Omit<LineChartProps, 'zeroBaseline'> {
  // Same props as LineChart; the Y axis always starts at zero, because the area under the line encodes magnitude.
}

/** Area Chart — lines with the series filled at ~10% opacity; Y axis from zero. */
export function AreaChart(props: AreaChartProps) {
  return <CartesianChart {...props} area zeroBaseline />;
}
