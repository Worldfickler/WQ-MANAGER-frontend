import type { EChartsOption, GridComponentOption, TooltipComponentOption, XAXisComponentOption } from 'echarts'

export const dateTrendGrid = {
  left: '5%',
  right: 42, // The last date is centered over the right edge of the plot.
  bottom: 12,
  containLabel: true
} satisfies GridComponentOption

export const trendAxisLabel = {
  interval: 'auto',
  hideOverlap: true,
  showMinLabel: true,
  showMaxLabel: true,
  margin: 10,
  fontSize: 12,
  color: '#6f665d'
} satisfies NonNullable<XAXisComponentOption['axisLabel']>

export interface MetricTrendChartData {
  dateRanges: string[]
  updateDates: string[]
  option: EChartsOption & { tooltip: TooltipComponentOption }
}
