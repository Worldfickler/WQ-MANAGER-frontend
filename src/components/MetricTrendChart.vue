<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import VChart from 'vue-echarts'
import { format, use } from 'echarts/core'
import type { EChartsOption, TooltipComponentOption } from 'echarts'
import { SVGRenderer } from 'echarts/renderers'
import type { MetricTrendChartData } from '@/utils/trendChart'

use([SVGRenderer])

const props = defineProps<{ chart: MetricTrendChartData; label: string }>()
const viewport = ref<HTMLElement>()
const visibleWidth = ref(0)
let resizeObserver: ResizeObserver | undefined

onMounted(() => {
  const element = viewport.value
  if (!element) return

  const measureWidth = () => {
    visibleWidth.value = element.clientWidth
  }
  measureWidth()
  resizeObserver = new ResizeObserver(measureWidth)
  resizeObserver.observe(element)
})

onUnmounted(() => resizeObserver?.disconnect())

const fontSize = 12
const fontFamily = 'sans-serif'
const lineHeight = 16
const chartInitOptions = { renderer: 'svg' } as const

const labelLayout = computed(() => {
  const { dateRanges, updateDates } = props.chart
  let maxWidth = 0
  let maxLines = 1
  const labels = updateDates.map((date, index) => {
    const lines = (dateRanges[index] || date).split('、').map(part => part.trim())
    for (const line of lines) {
      maxWidth = Math.max(maxWidth, format.getTextRect(line, `${fontSize}px ${fontFamily}`).width)
    }
    maxLines = Math.max(maxLines, lines.length)
    return lines.join('\n')
  })
  return {
    labels,
    // Reserve room for the y-axis and a gap between neighboring date ranges.
    minWidth: Math.ceil((maxWidth + 16) * labels.length + 100),
    height: 340 + (maxLines - 1) * lineHeight
  }
})

const scrollable = computed(() => visibleWidth.value > 0 && labelLayout.value.minWidth > visibleWidth.value)

const tooltipPosition: TooltipComponentOption['position'] = ([x, y], _, __, ___, size) => {
  const left = viewport.value?.scrollLeft ?? 0
  const [width, height] = size.contentSize
  const right = left + (visibleWidth.value || size.viewSize[0])
  const top = y + height + 12 < size.viewSize[1] ? y + 12 : Math.max(0, y - height - 12)
  return [Math.max(left, Math.min(x + 12, right - width)), top]
}

const option = computed<EChartsOption>(() => ({
  ...props.chart.option,
  animation: false,
  grid: {
    left: 20,
    right: 16,
    top: props.chart.option.legend ? 54 : 28,
    bottom: 12,
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: props.chart.updateDates,
    boundaryGap: true,
    axisTick: { alignWithLabel: true },
    axisLabel: {
      interval: 0,
      hideOverlap: false,
      formatter: (date, index) => labelLayout.value.labels[index] ?? date,
      fontSize,
      fontFamily,
      lineHeight,
      margin: 10,
      color: '#6f665d'
    }
  },
  tooltip: {
    ...props.chart.option.tooltip,
    trigger: 'axis',
    confine: true,
    position: tooltipPosition,
    extraCssText: 'max-width: min(420px, var(--metric-viewport-width, 100%)); white-space: normal; overflow-wrap: anywhere;'
  }
}))
</script>

<template>
  <p v-if="scrollable" class="metric-trend-hint">横向滚动查看全部统计区间</p>
  <div
    ref="viewport"
    class="metric-trend-scroll"
    :role="scrollable ? 'region' : undefined"
    :aria-label="scrollable ? label : undefined"
    :tabindex="scrollable ? 0 : undefined"
    :style="{ '--metric-viewport-width': visibleWidth ? `${visibleWidth}px` : undefined }"
  >
    <v-chart
      :init-options="chartInitOptions"
      :option="option"
      autoresize
      class="metric-trend-plot"
      :style="{ minWidth: `${labelLayout.minWidth}px`, height: `${labelLayout.height}px` }"
    />
  </div>
</template>

<style scoped>
.metric-trend-hint {
  margin: 0 0 6px;
  color: var(--ink-soft);
  font-size: 0.8rem;
}

.metric-trend-scroll {
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
}

.metric-trend-plot {
  width: 100%;
}
</style>
