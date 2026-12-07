import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const langs=['pt-BR','en-CA','fr-CA']
let baseline
for(const l of langs){
 const d=JSON.parse(await readFile(new URL('../src/content/'+l+'.json',import.meta.url),'utf8'))
 assert.equal(d.lessons.length,20);assert.equal(d.lessons.flatMap(x=>x.slides).length,250);assert.equal(d.questions.length,236);assert.equal(d.atlas.length,12);assert.equal(d.cases.length,24);assert.equal(d.glossary.length,34)
 assert.equal(new Set(d.questions.map(x=>x.id)).size,236)
 for(const q of d.questions){assert.ok(q.prompt&&q.feedback&&q.options.every(Boolean));assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length)}
 assert.equal(new Set(d.lessons.flatMap(x=>x.slides).map(x=>x.id)).size,250);for(const x of d.lessons.flatMap(x=>x.slides)){assert.ok(x.title);assert.ok(x.body||x.rows?.length);assert.ok(!JSON.stringify(x).includes('undefined'))}
 for(const l of d.lessons){assert.equal(d.questions.filter(q=>q.topic===l.id&&!q.id.startsWith('f')).length,l.id<8?13:9)}
 assert.equal(d.questions.filter(q=>q.id.startsWith('f')).length,24)
 const ids=d.questions.map(q=>[q.id,q.answer,q.critical]);if(baseline)assert.deepEqual(ids,baseline);else baseline=ids
 console.log(l,'validated')
}

const modes=JSON.parse(await readFile(new URL('../src/diagnosis/modes.json',import.meta.url),'utf8'));const scenarios=JSON.parse(await readFile(new URL('../src/diagnosis/cases.json',import.meta.url),'utf8'));assert.equal(modes.length,12);assert.equal(scenarios.length,6);assert.equal(new Set(modes.map(m=>m.id)).size,12);for(const m of modes)for(const k of ['component','name','symptom','causes','effect','evidence','action'])assert.ok(m[k].length===3&&m[k].every(Boolean));for(const c of scenarios){assert.ok(modes.some(m=>m.id===c.mode));assert.equal(c.steps.length,2);for(const s of c.steps){assert.equal(s.options.length,3);assert.ok(s.options.every(o=>o.length===3&&o.every(Boolean)))}}console.log('Diagnosis data validated')

const practice=JSON.parse(await readFile(new URL('../src/practice/bank.json',import.meta.url),'utf8'));assert.equal(practice.length,64);assert.equal(new Set(practice.map(x=>x.id)).size,64);for(const x of practice){assert.ok(x.title.length===3&&x.feedback.length===3&&Number.isInteger(x.topic)&&x.topic>=0&&x.topic<20);if(x.type==='numeric'){assert.ok(Number.isFinite(x.answer)&&x.tolerance>0&&x.prompt.length===3)}else if(x.type==='match'){assert.ok(x.pairs.every(p=>p.length===2&&p.every(y=>y.length===3)))}else assert.ok(x.items.every(y=>y.length===3))}console.log('Applied exercises validated')

assert.equal(236+practice.length,300)
