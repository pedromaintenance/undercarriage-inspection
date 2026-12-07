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
