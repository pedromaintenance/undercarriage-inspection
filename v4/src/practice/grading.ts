
export function parseNumber(text:string):number|null{const s=text.trim();if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(s))return null;const n=Number(s.replace(',','.'));return Number.isFinite(n)?n:null}
export function numericCorrect(text:string,answer:number,tolerance:number){const n=parseNumber(text);return n!==null&&Math.abs(n-answer)<=tolerance+1e-12}
export function permutationCorrect(values:number[],size:number){return values.length===size&&values.every((v,i)=>v===i)}
export function shuffled(size:number){const a=Array.from({length:size},(_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(size>1&&permutationCorrect(a,size))a.push(a.shift()!);return a}
