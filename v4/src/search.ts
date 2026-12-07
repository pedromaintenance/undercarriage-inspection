import type {Course} from './model'
export type SearchKind='lesson'|'slide'|'atlas'|'case'|'glossary'
export type SearchEntry={id:string;kind:SearchKind;title:string;context:string;fields:string[];to:{path:string;query:Record<string,string>}}
export type SearchResult={entry:SearchEntry;score:number;excerpt:string}
export const normalizeSearch=(s:string)=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
export function makeSearchIndex(course:Course):SearchEntry[]{
 const entries:SearchEntry[]=[]
 for(const lesson of course.lessons){
  const query={lesson:String(lesson.id)},context=String(lesson.id+1).padStart(2,'0')+' · '+lesson.title
  entries.push({id:'lesson:'+lesson.id,kind:'lesson',title:lesson.title,context,fields:[lesson.reading,lesson.exercise],to:{path:'/lessons',query}})
  lesson.slides.forEach((slide,i)=>entries.push({id:'slide:'+slide.id,kind:'slide',title:slide.title,context:context+' · '+(i+1)+'/'+lesson.slides.length,fields:[slide.body??'',...(slide.rows??[]).flat(),slide.take??''],to:{path:'/lessons',query:{...query,slide:slide.id}}}))
 }
 for(const x of course.atlas)entries.push({id:'atlas:'+x.id,kind:'atlas',title:x.title,context:'',fields:[x.function,x.inspection,x.wear,x.decision],to:{path:'/atlas',query:{item:String(x.id)}}})
 for(const x of course.cases)entries.push({id:'case:'+x.id,kind:'case',title:x.title,context:'',fields:[x.observation],to:{path:'/diagnosis',query:{item:String(x.id)}}})
 for(const x of course.glossary){const title=course.locale==='pt-BR'?x.pt:course.locale==='fr-CA'?x.fr:x.en;entries.push({id:'glossary:'+x.en,kind:'glossary',title,context:'',fields:[x.pt,x.en,x.fr],to:{path:'/library',query:{item:x.en}}})}
 return entries
}
export function searchIndex(entries:SearchEntry[],raw:string,kind:SearchKind|'all'='all'):SearchResult[]{
 const phrase=normalizeSearch(raw.slice(0,200)),tokens=[...new Set(phrase.split(' ').filter(Boolean))]
 if(!tokens.length)return []
 const out:SearchResult[]=[]
 for(const entry of entries){
  if(kind!=='all'&&entry.kind!==kind)continue
  const title=normalizeSearch(entry.title),context=normalizeSearch(entry.context),fields=entry.fields.map(normalizeSearch),hay=[title,context,...fields].join(' ')
  if(!tokens.every(t=>hay.includes(t)))continue
  const score=(title===phrase?100:0)+(title.includes(phrase)?35:0)+tokens.reduce((n,t)=>n+(title.includes(t)?12:0)+(fields.some(f=>f.includes(t))?3:0)+(context.includes(t)?1:0),0)
  let best=0,points=-1
  fields.forEach((field,i)=>{const n=tokens.filter(t=>field.includes(t)).length;if(n>points){points=n;best=i}})
  const source=(entry.fields[best]||entry.title).replace(/\s+/g,' ').trim()
  out.push({entry,score,excerpt:source.length>280?source.slice(0,277)+'…':source})
 }
 return out.sort((a,b)=>b.score-a.score||a.entry.title.localeCompare(b.entry.title)||a.entry.id.localeCompare(b.entry.id))
}
