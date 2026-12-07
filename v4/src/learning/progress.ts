export type Score={best:number;total:number;attempts:number;passed:boolean}
const obj=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v)
const integer=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)
export function sanitizeCompleted(v:unknown,n:number):number[]{return Array.isArray(v)?[...new Set(v.filter(x=>integer(x)&&x>=0&&x<n))]:[]}
export function sanitizeScores(v:unknown,n:number):Record<string,Score>{
 const out:Record<string,Score>={}
 if(!obj(v))return out
 for(const [k,x] of Object.entries(v)){
  if(!/^(0|[1-9]\d*)$/.test(k)||!(Number(k)<n||k==='100'||k==='101')||!obj(x))continue
  const {best,total,attempts,passed}=x
  if(integer(best)&&integer(total)&&integer(attempts)&&total>0&&best>=0&&best<=total&&attempts>0&&typeof passed==='boolean')out[k]={best,total,attempts,passed}
 }
 return out
}
export function sanitizePositions(v:unknown,counts:number[]):Record<number,number>{
 const out:Record<number,number>={}
 if(!obj(v))return out
 for(const [k,x] of Object.entries(v)){
  if(!/^(0|[1-9]\d*)$/.test(k))continue
  const i=Number(k)
  if(i<counts.length&&integer(x)&&x>=0)out[i]=Math.min(x,counts[i]-1)
 }
 return out
}

export function sanitizeLastLesson(v:unknown,n:number):number|null{return integer(v)&&v>=0&&v<n?v:null}
type History=import('./history').History
export type ProgressBackup={schema:1;kind:'tracklab-learning';completed:number[];scores:Record<string,Score>;positions:Record<number,number>;lastLesson:number|null;history:History}
export function parseProgressBackup(raw:unknown,counts:number[],sanitizeHistory:(v:unknown)=>History):ProgressBackup{
 if(!obj(raw)||raw.schema!==1||raw.kind!=='tracklab-learning'||!Array.isArray(raw.completed)||!obj(raw.scores)||!obj(raw.positions)||!obj(raw.history))throw Error('invalid backup')
 const completed=sanitizeCompleted(raw.completed,counts.length),scores=sanitizeScores(raw.scores,counts.length),positions=sanitizePositions(raw.positions,counts),history=sanitizeHistory(raw.history),lastLesson=sanitizeLastLesson(raw.lastLesson,counts.length)
 if(completed.length!==raw.completed.length||Object.keys(scores).length!==Object.keys(raw.scores).length||Object.keys(positions).length!==Object.keys(raw.positions).length||Object.keys(history).length!==Object.keys(raw.history).length||raw.lastLesson!==lastLesson)throw Error('invalid backup record')
 for(const [k,x] of Object.entries(raw.positions))if(positions[Number(k)]!==x)throw Error('invalid slide position')
 return {schema:1,kind:'tracklab-learning',completed,scores,positions,lastLesson,history}
}
export function mergeProgressBackup(current:ProgressBackup,incoming:ProgressBackup):ProgressBackup{
 const scores={...current.scores},history={...current.history}
 for(const [id,x] of Object.entries(incoming.scores)){
  const old=scores[id]
  if(old&&(old.best!==x.best||old.total!==x.total||old.attempts!==x.attempts||old.passed!==x.passed))throw Error('score conflict')
  scores[id]=x
 }
 for(const [id,x] of Object.entries(incoming.history)){
  const old=history[id]
  if(old&&(old.attempts!==x.attempts||old.correct!==x.correct||old.lastCorrect!==x.lastCorrect||old.lastAt!==x.lastAt))throw Error('history conflict')
  history[id]=x
 }
 return {schema:1,kind:'tracklab-learning',completed:[...new Set([...current.completed,...incoming.completed])],scores,history,positions:{...incoming.positions,...current.positions},lastLesson:current.lastLesson??incoming.lastLesson}
}
