
import assert from 'node:assert/strict'
import {record,summarize,sanitize} from '../src/learning/history.ts'
let h={};const at='2026-12-07T00:00:00Z'
assert.equal(summarize(h,['mcq:q0']).accuracy,null)
h=record(h,'mcq:q0',false,at);h=record(h,'mcq:q0',true,at);h=record(h,'practice:n0',false,at)
assert.deepEqual(summarize(h,['mcq:q0','practice:n0','mcq:q1']),{available:3,attempted:2,correct:1,accuracy:.5,attempts:3})
assert.equal(summarize(h,['mcq:q0','mcq:q0']).available,1)
assert.deepEqual(sanitize(h),h);assert.deepEqual(sanitize({'mcq:x':{attempts:-1,correct:0,lastCorrect:true,lastAt:at}}),{})
console.log('Learning history and coverage validated')
