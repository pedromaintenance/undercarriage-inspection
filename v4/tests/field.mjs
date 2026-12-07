
import assert from 'node:assert/strict'
import {seriesKey,trend,validSnapshot,csv,checkKeys} from '../src/field/model.ts'
const i={id:'i',asset:'T-01',model:'Example',serial:'S01',arrangement:'A',date:'2026-12-07',meter:1000,inspector:'Training',document:'Example ref',checks:Object.fromEntries(checkKeys.map(k=>[k,'unchecked'])),disposition:'review',notes:''}
const r={id:'r',inspectionId:'i',asset:i.asset,serial:i.serial,arrangement:i.arrangement,component:'rail',side:'L',position:'01',instance:'cycle1',measure:'height',method:'caliper / datum A',reference:'chart rev 1',unit:'mm',value:100,hours:500,date:i.date,notes:'',condition:'observed'}
assert.ok(validSnapshot({schema:1,inspections:[i],readings:[r]}))
assert.ok(!validSnapshot({schema:1,inspections:[i],readings:[{...r,serial:'bad'}]}))
assert.ok(!validSnapshot({schema:1,inspections:[i],readings:[{...r,value:''}]}))
assert.ok(!validSnapshot({schema:1,inspections:[i],readings:[r,r]}))
assert.notEqual(seriesKey(r),seriesKey({...r,instance:'cycle2'}))
assert.notEqual(seriesKey(r),seriesKey({...r,reference:'chart rev 2'}))
assert.equal(trend([r,{...r,hours:600,value:98}]).rate,-2)
assert.equal(trend([r,{...r,hours:600,value:98,unit:'in'}]).comparable,false)
assert.equal(trend([r,{...r,value:98}]).rate,null)
assert.equal(trend([r,{...r,hours:600,date:'2026-12-06'}]).comparable,false)
assert.ok(csv([['=1+1',-2]]).includes('"\'=1+1";"-2"'))
console.log('Field schemas, traceability, trend and safe CSV validated')
