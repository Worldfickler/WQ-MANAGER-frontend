<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import * as echarts from 'echarts'
import { dateTrendGrid, trendAxisLabel } from '@/utils/trendChart'

interface ChartData {
  dates: string[]
  weights: number[]
}

const props = defineProps<{ data: ChartData }>()

const computeYAxisRange = (values: number[]) => {
  if (!values.length) return { min: 0, max: 1 }

  const dataMin = Math.min(...values)
  const dataMax = Math.max(...values)
  const range = dataMax - dataMin
  if (range === 0) {
    const offset = Math.max(Math.abs(dataMax) * 0.05, 1)
    return { min: dataMin - offset, max: dataMax + offset }
  }
  const margin = Math.max(range * 0.12, Math.abs(dataMax) * 0.02, 1)
  return { min: dataMin - margin, max: dataMax + margin }
}

const option = computed<echarts.EChartsOption>(() => {
  const { dates, weights } = props.data
  const { min, max } = computeYAxisRange(weights)

  return {
    tooltip: {
      trigger: 'axis',
      confine: true,
      formatter: (params: any) => {
        const point = Array.isArray(params) ? params[0] : params
        const value = typeof point?.value === 'number' ? point.value.toFixed(2) : '-'
        return point ? `日期: ${point.axisValue}<br/>权重: ${value}` : ''
      }
    },
    grid: { ...dateTrendGrid, top: 30 },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false,
      axisLabel: trendAxisLabel
    },
    yAxis: {
      type: 'value',
      name: '权重因子',
      min,
      max,
      scale: true,
      axisLabel: {
        formatter: (value: number) => value.toFixed(2)
      }
    },
    series: [
      {
        name: '权重',
        type: 'line',
        smooth: true,
        data: weights,
        itemStyle: { color: '#d56a3a' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(213, 106, 58, 0.3)' },
            { offset: 1, color: 'rgba(213, 106, 58, 0.05)' }
          ])
        },
        emphasis: { focus: 'series' },
        markLine: {
          data: [{ type: 'average', name: '平均值' }]
        }
      }
    ]
  }
})
</script>

<template>
  <v-chart :option="option" autoresize class="weight-trend-chart" />
</template>

<style scoped>
.weight-trend-chart {
  width: 100%;
  height: 100%;
  min-height: 400px;
}
</style>
