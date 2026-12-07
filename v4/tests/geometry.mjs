import assert from 'node:assert/strict'
import * as T from 'three'
import {models} from '../src/atlas3d/catalog.ts'
import {createAssembly} from '../src/atlas3d/geometry.ts'
assert.equal(models.length,6)
for(const model of models){
 const a=createAssembly(model)
 assert.deepEqual([...a.parts.keys()],model.parts.map(p=>p.id))
 assert.ok(a.parts.has(model.answer))
 for(const phase of [0,Math.PI/2,Math.PI,2*Math.PI]){
  a.motion(phase);a.root.updateMatrixWorld(true)
  for(const [id,e] of a.parts){
   const b=new T.Box3().setFromObject(e.group)
   assert.ok(!b.isEmpty(),model.id+'/'+id)
   assert.ok([...b.min.toArray(),...b.max.toArray()].every(Number.isFinite),model.id+'/'+id)
  }
 }
 if(model.id==='joint'){
  a.motion(Math.PI/2)
  const outer=a.parts.get('links').group.children.find(x=>x instanceof T.Group)
  assert.ok(outer)
  assert.equal(outer.rotation.z,a.parts.get('pin').group.rotation.z)
  assert.equal(a.parts.get('bush').group.rotation.z,0)
  a.motion(0);assert.equal(outer.rotation.z,0)
 }
 if(model.id==='recoil'){
  a.motion(Math.PI)
  assert.equal(a.parts.get('idler').group.position.x,a.parts.get('adjuster').group.position.x)
  assert.ok(a.parts.get('idler').group.position.x<0)
  a.motion(0);assert.equal(a.parts.get('idler').group.position.x,0)
 }
 a.dispose()
}
console.log('RC1 conceptual geometry: six assemblies, part integrity and selected motion constraints')
