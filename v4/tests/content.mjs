import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const langs=['pt-BR','en-CA','fr-CA']
let baseline
for(const l of langs){
 const d=JSON.parse(await readFile(new URL('../src/content/'+l+'.json',import.meta.url),'utf8'))
 assert.equal(d.lessons.length,8);assert.equal(d.lessons.flatMap(x=>x.slides).length,121);assert.equal(d.questions.length,104);assert.equal(d.atlas.length,12);assert.equal(d.cases.length,6);assert.equal(d.glossary.length,34)
 assert.equal(new Set(d.questions.map(x=>x.id)).size,104)
 for(const q of d.questions){assert.ok(q.prompt&&q.feedback&&q.options.every(Boolean));assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length)}
 for(const x of d.lessons.flatMap(x=>x.slides)){assert.ok(x.title);assert.ok(x.body||x.rows?.length);assert.ok(!JSON.stringify(x).includes('undefined'))}
 const ids=d.questions.map(q=>[q.id,q.answer,q.critical]);if(baseline)assert.deepEqual(ids,baseline);else baseline=ids
 console.log(l,'validated')
}
