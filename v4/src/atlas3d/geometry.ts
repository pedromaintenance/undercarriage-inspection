
import * as T from 'three'
import type {Model,Part} from './catalog'
type GroupEntry={group:T.Group;base:T.Vector3;explode:T.Vector3}
export type Assembly={root:T.Group;parts:Map<string,GroupEntry>;motion:(phase:number)=>void;dispose:()=>void}
export function createAssembly(model:Model):Assembly{
 const root=new T.Group(),parts=new Map<string,GroupEntry>()
 const materials=new Map<string,T.MeshStandardMaterial>(),geometries=new Set<T.BufferGeometry>()
 for(const p of model.parts){const group=new T.Group();group.userData.part=p.id;root.add(group);parts.set(p.id,{group,base:new T.Vector3(),explode:new T.Vector3()});materials.set(p.id,new T.MeshStandardMaterial({color:p.color,metalness:.32,roughness:.47,side:T.DoubleSide}))}
 const entry=(id:string)=>parts.get(id)!
 function add(id:string,geo:T.BufferGeometry,x=0,y=0,z=0,rz=0,rx=0){geometries.add(geo);const m=new T.Mesh(geo,materials.get(id)!);m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.userData.part=id;entry(id).group.add(m);return m}
 const box=(id:string,x:number,y:number,z:number,w:number,h:number,d:number)=>add(id,new T.BoxGeometry(w,h,d),x,y,z)
 const shaft=(id:string,r:number,len:number,x=0,y=0,z=0,axis:'x'|'z'='z')=>add(id,new T.CylinderGeometry(r,r,len,48),x,y,z,axis==='x'?Math.PI/2:0,axis==='z'?Math.PI/2:0)
 function ring(id:string,outer:number,inner:number,len:number,x=0,y=0,z=0,arc=2*Math.PI){const pts=[new T.Vector2(inner,-len/2),new T.Vector2(outer,-len/2),new T.Vector2(outer,len/2),new T.Vector2(inner,len/2),new T.Vector2(inner,-len/2)];return add(id,new T.LatheGeometry(pts,64,0,arc),x,y,z,0,Math.PI/2)}
 function exp(id:string,x:number,y:number,z:number){entry(id).explode.set(x,y,z)}
 let motion=(phase:number)=>{void phase}
 if(model.id==='joint'){
  shaft('pin',.38,4.6)
  ring('bush',.73,.4,2.2);[-1.22,1.22].forEach(z=>ring('seal',.73,.41,.17,0,0,z))
  const outer=new T.Group();entry('links').group.add(outer)
  for(const z of [-1.58,1.58]){outer.add(ring('links',1.02,.38,.52,0,0,z));outer.add(box('links',-.95,0,z,1.3,.76,.52))}
  for(const z of [-.79,.79]){ring('links',1.02,.73,.52,0,0,z);box('links',.95,0,z,1.3,.76,.52)}
  exp('pin',0,0,2.5);exp('bush',0,1.5,0);exp('seal',1.35,0,0);exp('links',-1.7,0,0)
  motion=p=>{const a=.9*Math.sin(p);entry('pin').group.rotation.z=a;outer.rotation.z=a}
 }else if(model.id==='sprocket'){
  const n=12,r=2.0;shaft('wheel',1.5,.85);ring('wheel',1.8,.5,.72)
  for(let i=0;i<n;i++){const a=(i+.5)*Math.PI*2/n;const tooth=box('wheel',Math.cos(a)*1.81,Math.sin(a)*1.81,0,.65,.46,.82);tooth.rotation.z=a}
  const joints:T.Vector3[]=[];for(let i=0;i<=6;i++){const a=i*Math.PI*2/n;const p=new T.Vector3(r*Math.cos(a),r*Math.sin(a),0);joints.push(p);shaft('bush',.22,1.12,p.x,p.y,0)}
  for(let i=0;i<joints.length-1;i++){const p=joints[i],q=joints[i+1],d=q.clone().sub(p);for(const z of [-.66,.66]){const m=box('links',(p.x+q.x)/2,(p.y+q.y)/2,z,d.length()+.16,.28,.19);m.rotation.z=Math.atan2(d.y,d.x)}}
  exp('wheel',0,0,-1.7);exp('bush',0,1.2,.6);exp('links',0,1.9,1.1);motion=p=>{root.rotation.z=p*.45}
 }else if(model.id==='roller'){
  const arc=1.5*Math.PI;ring('shell',1.3,.92,2.3,0,0,0,arc);for(const z of [-1.03,1.03])ring('shell',1.53,.92,.29,0,0,z,arc)
  shaft('shaft',.35,4.3);for(const z of [-.72,.72])ring('bearing',.9,.38,.6,0,0,z);for(const z of [-1.27,1.27])ring('seal',.87,.36,.17,0,0,z)
  exp('shaft',0,0,2.2);exp('bearing',0,1.6,0);exp('seal',1.6,0,0);exp('shell',-1.4,0,0);motion=p=>{entry('shell').group.rotation.z=p*.5}
 }else if(model.id==='recoil'){
  shaft('idler',1.22,.9,2.5,0,0);ring('idler',1.36,.5,.16,2.5,0,.5);ring('idler',1.36,.5,.16,2.5,0,-.5)
  shaft('adjuster',.52,1.2,1.08,0,0,'x');shaft('adjuster',.26,1.18,1.7,0,0,'x')
  const points:T.Vector3[]=[];for(let i=0;i<=240;i++){const t=i/240,a=t*2*Math.PI*7;points.push(new T.Vector3(-1.65+t*2.04,.56*Math.cos(a),.56*Math.sin(a)))}
  const spring=add('spring',new T.TubeGeometry(new T.CatmullRomCurve3(points),240,.095,10,false));const origin=new T.Vector3(-1.65,0,0);spring.geometry.translate(-origin.x,0,0);spring.position.copy(origin)
  box('frame',-1.8,0,0,.35,1.6,1.6);box('frame',-.5,-.97,0,3.1,.25,1.2)
  exp('idler',1.2,0,0);exp('adjuster',0,1.45,0);exp('spring',0,0,1.8);exp('frame',-1.2,-.45,0)
  motion=p=>{const d=.25*(1-Math.cos(p));entry('idler').group.position.x=entry('idler').base.x-d;entry('adjuster').group.position.x=entry('adjuster').base.x-d;spring.scale.x=1-d/2.04}
 }else if(model.id==='bogie'){
  box('frame',0,1.28,0,3.5,.65,1.05);box('frame',0,.74,0,.7,.55,.8);shaft('pivot',.29,1.65,0,.28,0)
  const beam=box('beam',0,.1,0,3.1,.42,.85);for(const x of [-1.24,1.24]){shaft('rollers',.76,1.05,x,-.65,0);for(const z of [-.5,.5])ring('rollers',.88,.25,.13,x,-.65,z)}
  exp('beam',0,-.75,0);exp('pivot',0,0,1.75);exp('rollers',0,-1.25,0);exp('frame',0,1.35,0)
  motion=p=>{const a=.16*Math.sin(p);for(const id of ['beam','rollers']){const e=entry(id);e.group.rotation.z=a;e.group.position.copy(e.base).add(new T.Vector3(.28*Math.sin(a),.28*(1-Math.cos(a)),0))}void beam}
 }else if(model.id==='pad'){
  box('base',0,-.38,0,3.8,.55,2.5);for(const x of [-1.45,1.45])box('base',x,-.69,0,.34,.3,2.2)
  for(const z of [-.76,.76])box('rails',0,.06,z,3.1,.34,.43)
  box('lug',0,.43,0,.85,.7,.74)
  for(const z of [-.83,.83])ring('base',.44,.23,.55,1.65,.02,z);ring('base',.44,.23,.65,-1.65,.02,0)
  shaft('pin',.21,2.75,1.65,.02,0);exp('base',0,-1,0);exp('rails',0,1.35,0);exp('lug',0,2,0);exp('pin',0,0,1.75)
 }
 return {root,parts,motion,dispose(){for(const g of geometries)g.dispose();for(const m of materials.values())m.dispose()}}
}
