
<script setup lang="ts">
import {computed,ref} from 'vue'
import {useRoute} from 'vue-router'
import {tr,locale} from '../state'
import {calculate,type LabId,type Values} from '../engineering'
import {labs,type Tri} from '../labCatalog'
import MathFormula from '../components/MathFormula.vue'
import EngineeringChart from '../components/EngineeringChart.vue'
import type {EChartsOption} from 'echarts'
const route=useRoute(),active=ref<LabId>(labs.some(x=>x.id===route.query.lab)?route.query.lab as LabId:'pressure')
const all=ref<Record<string,Values>>(Object.fromEntries(labs.map(x=>[x.id,{...x.defaults}])))
const lab=computed(()=>labs.find(x=>x.id===active.value)!)
const values=computed(()=>all.value[active.value]!)
const result=computed(()=>calculate(active.value,values.value))
const tx=(x:Tri)=>tr(...x)
const format=(n:number)=>new Intl.NumberFormat(locale.value,{maximumFractionDigits:2,minimumFractionDigits:2}).format(n)
const option=computed<EChartsOption>(()=>{
 const l=lab.value,r=result.value
 const base:EChartsOption={animation:false,color:['#D4AF37','#ED5159'],textStyle:{color:'#DCE2E9'},aria:{enabled:true},grid:{left:12,right:20,top:55,bottom:65,containLabel:true},legend:{top:4,textStyle:{color:'#DCE2E9'}},tooltip:{trigger:'axis',valueFormatter:v=>typeof v==='number'?format(v):String(v)}}
 if(!r)return base
 const axis={axisLabel:{color:'#AAB4C0'},nameTextStyle:{color:'#AAB4C0'},splitLine:{lineStyle:{color:'#303A46'}}}
 if(r.bars)return {...base,xAxis:{...axis,type:'category',data:l.bars!.map(tx)},yAxis:{...axis,type:'value',name:tx(l.axes[1]),nameLocation:'end'},series:[{name:tx(l.series[0]),type:'bar',barMaxWidth:60,data:r.bars.map((value,i)=>({value,itemStyle:{color:i===0?'#D4AF37':'#ED5159'}}))}]}
 return {...base,xAxis:{...axis,type:'value',name:tx(l.axes[0]),nameLocation:'middle',nameGap:30,scale:true},yAxis:{...axis,type:'value',name:tx(l.axes[1]),nameLocation:'end',scale:true},series:r.series.map((s,i)=>({name:tx(l.series[s.name]),type:'line' as const,data:s.points,showSymbol:s.points.length<=3,symbolSize:8,lineStyle:{width:3,type:l.id==='forecast'&&i===1?'dashed' as const:'solid' as const}}))}
})
function set(id:LabId){active.value=id}
function reset(){all.value[active.value]={...lab.value.defaults}}
</script>
<template><p class="eyebrow">TRACKLAB / ENGINEERING LAB</p><h1>{{tr('Laboratórios de material rodante','Undercarriage laboratories','Laboratoires du train de roulement')}}</h1><p class="notice">{{tr('Valores hipotéticos e modelos simplificados. Não constituem limites OEM ou autorização de operação.','Hypothetical values and simplified models. Not OEM limits or authorization to operate.','Valeurs fictives et modèles simplifiés. Ni limites OEM ni autorisation d’exploitation.')}}</p><div class="lab-nav"><button v-for="(l,i) in labs" :key="l.id" :data-testid="'lab-'+l.id" :class="{active:active===l.id}" @click="set(l.id)"><small>{{String(i+1).padStart(2,'0')}}</small>{{tx(l.title)}}</button></div><article class="card lab-workbench"><header><div><p class="eyebrow">{{tr('SIMULAÇÃO INTERATIVA','INTERACTIVE SIMULATION','SIMULATION INTERACTIVE')}}</p><h2>{{tx(lab.title)}}</h2></div><button @click="reset">{{tr('Restaurar exemplo','Reset example','Rétablir l’exemple')}}</button></header><p>{{tx(lab.description)}}</p><MathFormula :tex="lab.formula"/><div class="lab-layout"><div class="lab-inputs"><h3>{{tr('Variáveis de entrada','Input variables','Variables d’entrée')}}</h3><label v-for="input in lab.inputs" :key="input.key">{{tx(input.label)}} <small>{{input.unit}}</small><input type="number" :data-testid="'input-'+input.key" v-model.number="values[input.key]" :step="input.step"></label></div><div class="lab-results"><template v-if="result"><div class="lab-metrics"><div v-for="(m,i) in lab.metrics" :key="i"><small>{{tx(m.label)}}</small><strong :data-testid="'metric-'+i">{{format(result.metrics[i])}} <span>{{m.unit}}</span></strong></div></div><EngineeringChart :option="option" :label="tx(lab.title)+' — '+tx(lab.axes[1])"/></template><p v-else class="notice" role="alert">{{tr('Entradas inválidas ou incompatíveis com este modelo. Verifique os valores, intervalos, unidades e ordem das inspeções.','Invalid or incompatible inputs. Check values, intervals, units and inspection order.','Entrées invalides ou incompatibles. Vérifier valeurs, intervalles, unités et ordre des inspections.')}}</p></div></div><div class="lab-warning"><strong>{{tr('Interpretação e limitações','Interpretation and limitations','Interprétation et limites')}}</strong><p>{{tx(lab.warning)}}</p></div></article></template>
