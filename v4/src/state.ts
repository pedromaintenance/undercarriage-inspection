import {ref,computed,watch} from 'vue'
import type {Course,Locale} from './model'
import {sanitizeCompleted,sanitizeScores,sanitizePositions,sanitizeLastLesson,parseProgressBackup,mergeProgressBackup,type ProgressBackup,type Score} from './learning/progress'
import {learningHistory,historySaved} from './learning/store'
import {sanitize as sanitizeHistory} from './learning/history'
import pt from './content/pt-BR.json'
import en from './content/en-CA.json'
import fr from './content/fr-CA.json'
const sources={'pt-BR':pt,'en-CA':en,'fr-CA':fr} as unknown as Record<Locale,Course>
function read<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
export const progressSaved=ref(true)
function write(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value))}catch{progressSaved.value=false}}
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
export const lastLesson=ref<number|null>(sanitizeLastLesson(read('pm.tracklab.v4.lastLesson',null),slideCounts.length))
watch(lastLesson,v=>write('pm.tracklab.v4.lastLesson',v),{flush:'sync'})
watch(completed,v=>write('pm.tracklab.v4.completed',v),{deep:true,flush:'sync'})
watch(scores,v=>write('pm.tracklab.v4.scores.v3',v),{deep:true,flush:'sync'})
watch(positions,v=>write('pm.tracklab.v4.positions',v),{deep:true,flush:'sync'})
export function complete(id:number){if(!completed.value.includes(id))completed.value.push(id)}

export {learningHistory,recordLearning} from './learning/store'

export function learningBackup():ProgressBackup{return {schema:1,kind:'tracklab-learning',completed:[...completed.value],scores:{...scores.value},positions:{...positions.value},lastLesson:lastLesson.value,history:{...learningHistory.value}}}
export function importLearningBackup(raw:unknown){
 const incoming=parseProgressBackup(raw,slideCounts,sanitizeHistory)
 const next=mergeProgressBackup(learningBackup(),incoming)
 // Conflict checks are complete before any assignment. Browser storage writes are not transactional.
 completed.value=next.completed;scores.value=next.scores;positions.value=next.positions;lastLesson.value=next.lastLesson;learningHistory.value=next.history
 return progressSaved.value&&historySaved.value
}
