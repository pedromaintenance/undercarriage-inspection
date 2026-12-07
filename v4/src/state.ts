import {ref,computed,watch} from 'vue'
import type {Course,Locale} from './model'
import {sanitizeCompleted,sanitizeScores,sanitizePositions,type Score} from './learning/progress'
import pt from './content/pt-BR.json'
import en from './content/en-CA.json'
import fr from './content/fr-CA.json'
const sources={'pt-BR':pt,'en-CA':en,'fr-CA':fr} as unknown as Record<Locale,Course>
function read<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
function write(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
const requested=new URLSearchParams(location.search).get('lang')
export const locale=ref<Locale>(requested&&Object.hasOwn(sources,requested)?requested as Locale:read('pm.tracklab.locale','pt-BR'))
if(!Object.hasOwn(sources,locale.value))locale.value='pt-BR'
export const course=computed(()=>sources[locale.value])
export function tr(p:string,e:string,f:string){return locale.value==='pt-BR'?p:locale.value==='en-CA'?e:f}
watch(locale,l=>{write('pm.tracklab.locale',l);document.documentElement.lang=l;const u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u)},{immediate:true})
const slideCounts=pt.lessons.map(l=>l.slides.length)
export const completed=ref<number[]>(sanitizeCompleted(read('pm.tracklab.v4.completed',[]),slideCounts.length))
function migrateScores():Record<string,Score>{const previous=sanitizeScores(read('pm.tracklab.v4.scores',{}),slideCounts.length);const next=read<unknown>('pm.tracklab.v4.scores.v3',null);if(next!==null)return sanitizeScores(next,slideCounts.length);const migrated={...previous};if(previous['8']){migrated['100']=previous['8'];delete migrated['8']}if(previous['9']){migrated['101']=previous['9'];delete migrated['9']}write('pm.tracklab.v4.scores.v3',migrated);return migrated}
export const scores=ref<Record<string,Score>>(migrateScores())
export const positions=ref<Record<number,number>>(sanitizePositions(read('pm.tracklab.v4.positions',{}),slideCounts))
watch(completed,v=>write('pm.tracklab.v4.completed',v),{deep:true})
watch(scores,v=>write('pm.tracklab.v4.scores.v3',v),{deep:true})
watch(positions,v=>write('pm.tracklab.v4.positions',v),{deep:true})
export function complete(id:number){if(!completed.value.includes(id))completed.value.push(id)}

export {learningHistory,recordLearning} from './learning/store'
