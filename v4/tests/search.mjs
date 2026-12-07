import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {makeSearchIndex,normalizeSearch,searchIndex} from '../src/search.ts'
assert.equal(normalizeSearch('  Répétabilité — TENSÃO, ŒUVRE  '),'repetabilite tensao oeuvre')
for(const lang of ['pt-BR','en-CA','fr-CA']){
 const course=JSON.parse(readFileSync(new URL('../src/content/'+lang+'.json',import.meta.url),'utf8'))
 const index=makeSearchIndex(course)
 assert.equal(index.length,340)
 assert.equal(new Set(index.map(e=>e.id)).size,index.length)
 assert.equal(index.filter(e=>e.kind==='slide').length,250)
 for(const entry of index.filter(e=>e.kind==='slide')){
  const slide=course.lessons[Number(entry.to.query.lesson)].slides.find(s=>s.id===entry.to.query.slide)
  assert.ok(slide)
  assert.ok(!entry.fields.includes(slide.answer)||!slide.answer)
 }
 assert.ok(searchIndex(index,'undercarriage','glossary').some(x=>x.entry.id==='glossary:Undercarriage'))
 assert.deepEqual(searchIndex(index,'zzzxxyy000'),[])
 assert.deepEqual(searchIndex(index,'  --- '),[])
 const s=course.lessons[18].slides[3]
 const hits=searchIndex(index,s.title,'slide')
 assert.equal(hits[0].entry.id,'slide:'+s.id)
 assert.equal(hits[0].entry.to.query.slide,s.id)
}
const pt=JSON.parse(readFileSync(new URL('../src/content/pt-BR.json',import.meta.url),'utf8'))
const idx=makeSearchIndex(pt)
assert.deepEqual(searchIndex(idx,'tensão').map(x=>x.entry.id),searchIndex(idx,'tensao').map(x=>x.entry.id))
assert.ok(searchIndex(idx,'incerteza tipo','slide').some(x=>x.entry.id==='slide:l18s3'))
console.log('4.0.1 dev3: 340 search entries per locale; ranking, filters and slide links validated')
