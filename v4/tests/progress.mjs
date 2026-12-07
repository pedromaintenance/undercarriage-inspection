import assert from 'node:assert/strict'
import {sanitizeCompleted,sanitizeScores,sanitizePositions} from '../src/learning/progress.ts'
assert.deepEqual(sanitizeCompleted([0,0,19,20,-1,'1',null],20),[0,19])
assert.deepEqual(sanitizeCompleted({bad:true},20),[])
const valid={best:8,total:10,attempts:2,passed:true}
assert.deepEqual(sanitizeScores({'0':valid,'101':{...valid,total:24},'20':valid,'1':null,'2':{...valid,best:11},'3':{...valid,attempts:-1},'constructor':valid},20),{'0':valid,'101':{...valid,total:24}})
assert.deepEqual(sanitizeScores([],20),{})
assert.deepEqual(sanitizePositions({'0':999,'1':2,'2':-1,'3':'2','10':0,'constructor':1},[15,21,16,21]),{0:14,1:2})
console.log('4.0.1: local progress schema recovery validated')
