
import {ref,watch} from 'vue'
import {record,sanitize,type History} from './history'
const key='pm.tracklab.v4.learning.v1'
function load():History{try{return sanitize(JSON.parse(localStorage.getItem(key)||'{}'))}catch{return {}}}
export const learningHistory=ref<History>(load())
export const historySaved=ref(true)
watch(learningHistory,v=>{try{localStorage.setItem(key,JSON.stringify(v));historySaved.value=true}catch{historySaved.value=false}},{deep:true,flush:'sync'})
export function recordLearning(items:{id:string;correct:boolean}[]){let h=learningHistory.value;const at=new Date().toISOString();for(const item of items)h=record(h,item.id,item.correct,at);learningHistory.value=h}
