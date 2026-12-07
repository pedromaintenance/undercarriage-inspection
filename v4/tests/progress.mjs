import assert from 'node:assert/strict'
import {sanitizeCompleted,sanitizeScores,sanitizePositions} from '../src/learning/progress.ts'
assert.deepEqual(sanitizeCompleted([0,0,19,20,-1,'1',null],20),[0,19])
assert.deepEqual(sanitizeCompleted({bad:true},20),[])
const valid={best:8,total:10,attempts:2,passed:true}
assert.deepEqual(sanitizeScores({'0':valid,'101':{...valid,total:24},'20':valid,'1':null,'2':{...valid,best:11},'3':{...valid,attempts:-1},'constructor':valid},20),{'0':valid,'101':{...valid,total:24}})
assert.deepEqual(sanitizeScores([],20),{})
assert.deepEqual(sanitizePositions({'0':999,'1':2,'2':-1,'3':'2','10':0,'constructor':1},[15,21,16,21]),{0:14,1:2})
console.log('4.0.1: local progress schema recovery validated')

import {sanitizeLastLesson,parseProgressBackup,mergeProgressBackup} from '../src/learning/progress.ts'
import {sanitize} from '../src/learning/history.ts'
const empty={schema:1,kind:'tracklab-learning',completed:[],scores:{},positions:{},lastLesson:null,history:{}}
const b={...empty,completed:[1],scores:{'1':valid},positions:{'1':2},lastLesson:1,history:{'practice:n0':{attempts:1,correct:1,lastCorrect:true,lastAt:'2026-12-07T00:00:00Z'}}}
assert.equal(sanitizeLastLesson(20,20),null)
assert.deepEqual(parseProgressBackup(b,[15,21],sanitize),b)
assert.deepEqual(mergeProgressBackup(empty,b),b)
assert.deepEqual(mergeProgressBackup(b,b),b)
assert.throws(()=>parseProgressBackup({...b,positions:{'1':99}},[15,21],sanitize))
assert.throws(()=>parseProgressBackup({...b,completed:[1,1]},[15,21],sanitize))
assert.throws(()=>mergeProgressBackup(b,{...b,scores:{'1':{...valid,attempts:3}}}))
assert.throws(()=>mergeProgressBackup(b,{...b,history:{'practice:n0':{...b.history['practice:n0'],attempts:2}}}))
assert.equal(mergeProgressBackup(b,{...b,positions:{'1':7}}).positions[1],2)
console.log('4.0.1 dev2: learning backup validation and conservative merge passed')
