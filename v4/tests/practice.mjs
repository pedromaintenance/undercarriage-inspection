
import assert from 'node:assert/strict'
import {parseNumber,numericCorrect,permutationCorrect,shuffled} from '../src/practice/grading.ts'
assert.equal(parseNumber(' -1,5 '),-1.5);assert.equal(parseNumber('0.10'),.1);assert.equal(parseNumber(''),null);assert.equal(parseNumber('1.000,5'),null);assert.equal(parseNumber('0x10'),null);assert.equal(parseNumber('1e3'),null);assert.equal(parseNumber('12 mm'),null)
assert.ok(numericCorrect('0,101',.1,.001));assert.ok(!numericCorrect('0,102',.1,.001));assert.ok(!numericCorrect('',0,.1));assert.ok(permutationCorrect([0,1,2,3],4));assert.ok(!permutationCorrect([0,1,1,3],4));assert.ok(!permutationCorrect([],4));for(let i=0;i<20;i++){const a=shuffled(4);assert.equal(new Set(a).size,4);assert.ok(!permutationCorrect(a,4))}
console.log('Practice grading validated')
