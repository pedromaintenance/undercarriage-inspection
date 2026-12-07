
<script setup lang="ts">
import {ref,onMounted,onBeforeUnmount,watch} from 'vue'
import {init,use,type EChartsType} from 'echarts/core'
import {LineChart,BarChart} from 'echarts/charts'
import {GridComponent,TooltipComponent,LegendComponent,AriaComponent} from 'echarts/components'
import {SVGRenderer} from 'echarts/renderers'
import type {EChartsOption} from 'echarts'
use([LineChart,BarChart,GridComponent,TooltipComponent,LegendComponent,AriaComponent,SVGRenderer])
const props=defineProps<{option:EChartsOption;label:string}>()
const element=ref<HTMLElement|null>(null)
let chart:EChartsType|undefined,observer:ResizeObserver|undefined
onMounted(()=>{if(!element.value)return;chart=init(element.value,undefined,{renderer:'svg'});chart.setOption(props.option);observer=new ResizeObserver(()=>chart?.resize());observer.observe(element.value)})
watch(()=>props.option,value=>chart?.setOption(value,{notMerge:true}),{deep:true})
onBeforeUnmount(()=>{observer?.disconnect();chart?.dispose();chart=undefined})
</script>
<template><div ref="element" class="engineering-chart" role="img" :aria-label="label"></div></template>
