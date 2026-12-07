
export type LabId='pressure'|'traction'|'pitch'|'forecast'|'acceleration'|'dimension'|'planning'|'cost'|'reactions'|'uncertainty'|'elastic'|'replacement'
export type Values=Record<string,number>
export type Result={metrics:number[]; series:{name:number;points:[number,number][]}[]; bars?:number[]}
const finite=(...xs:number[])=>xs.every(x=>typeof x==='number'&&Number.isFinite(x))
const pct=(x:number)=>x>=0&&x<=100
const range=(a:number,b:number,fn:(x:number)=>number):[number,number][]=>Array.from({length:25},(_,i)=>{const x=a+(b-a)*i/24;return [x,fn(x)]})
const required:Record<LabId,string[]>={
 pressure:['weight','area'],traction:['torque','radius'],pitch:['span','intervals','nominal'],
 forecast:['h0','h1','w0','w1','target'],acceleration:['h0','h1','h2','w0','w1','w2'],
 dimension:['initial','discard','measured'],planning:['remaining','utilization','lead'],
 cost:['partsA','labourA','hoursA','partsB','labourB','hoursB'],reactions:['load','length','offset'],
 uncertainty:['a','b','c','resolution','calibration'],elastic:['stiffness','deflection'],
 replacement:['costA','stopA','lifeA','costB','stopB','lifeB','stopRate']
}
export function calculate(id:LabId,v:Values):Result|null{
 if(!Object.hasOwn(required,id)||!v||!required[id].every(k=>Object.hasOwn(v,k)&&finite(v[k])))return null
 const result=calculateModel(id,v)
 if(!result||!finite(...result.metrics,...(result.bars??[]))||!result.series.every(s=>s.points.every(p=>finite(...p))))return null
 return result
}
function calculateModel(id:LabId,v:Values):Result|null{
 if(!finite(...Object.values(v)))return null
 switch(id){
 case 'pressure':{const {weight,area}=v;if(weight<=0||area<=0)return null;return {metrics:[weight/area],series:[{name:0,points:range(area*.5,area*1.8,x=>weight/x)},{name:1,points:[[area,weight/area]]}]}}
 case 'traction':{const {torque,radius}=v;if(torque<0||radius<=0)return null;return {metrics:[torque/radius],series:[{name:0,points:range(radius*.5,radius*1.8,x=>torque/x)},{name:1,points:[[radius,torque/radius]]}]}}
 case 'pitch':{const {span,intervals,nominal}=v;if(span<=0||intervals<1||!Number.isInteger(intervals)||nominal<=0)return null;const p=span/intervals,e=(p/nominal-1)*100;return {metrics:[p,e],series:[{name:0,points:range(Math.min(span,intervals*nominal)*.98,Math.max(span,intervals*nominal)*1.02,x=>(x/(intervals*nominal)-1)*100)},{name:1,points:[[span,e]]}]}}
 case 'forecast':{const {h0,h1,w0,w1,target}=v;if(h0<0||h1<=h0||![w0,w1,target].every(pct)||w1<=w0||target<w1)return null;const r=(w1-w0)/(h1-h0),remaining=(target-w1)/r;return {metrics:[r*100,remaining,h1+remaining],series:[{name:0,points:[[h0,w0],[h1,w1]]},{name:1,points:[[h1,w1],[h1+remaining,target]]}]}}
 case 'acceleration':{const {h0,h1,h2,w0,w1,w2}=v;if(h0<0||h1<=h0||h2<=h1||![w0,w1,w2].every(pct)||w1<w0||w2<w1)return null;const a=(w1-w0)/(h1-h0)*100,b=(w2-w1)/(h2-h1)*100;return {metrics:[a,b,b-a],series:[{name:0,points:[[h0,w0],[h1,w1],[h2,w2]]}]}}
 case 'dimension':{const {initial,discard,measured}=v;if(initial<=0||discard<=0||measured<=0||initial===discard)return null;const p=(measured-initial)/(discard-initial)*100;return {metrics:[p],series:[{name:0,points:range(Math.min(initial,discard,measured),Math.max(initial,discard,measured),x=>(x-initial)/(discard-initial)*100)},{name:1,points:[[measured,p]]}]}}
 case 'planning':{const {remaining,utilization,lead}=v;if(remaining<0||utilization<=0||utilization>24||lead<0)return null;const days=remaining/utilization;return {metrics:[days,days-lead],series:[],bars:[days,lead]}}
 case 'cost':{const {partsA,labourA,hoursA,partsB,labourB,hoursB}=v;if([partsA,labourA,partsB,labourB].some(x=>x<0)||hoursA<=0||hoursB<=0)return null;const a=(partsA+labourA)/hoursA,b=(partsB+labourB)/hoursB;return {metrics:[a,b,a-b],series:[],bars:[a,b]}}
 case 'reactions':{const {load,length,offset}=v;if(load<=0||length<=0||offset<0||offset>length)return null;const b=load*offset/length,a=load-b;return {metrics:[a,b,Math.abs(a-b)],series:[{name:0,points:range(0,length,x=>load*(1-x/length))},{name:1,points:range(0,length,x=>load*x/length)}]}}
 case 'uncertainty':{const {a,b,c,resolution,calibration}=v;if(Math.min(a,b,c)<=0||resolution<=0||calibration<0)return null;const mean=(a+b+c)/3,s=Math.sqrt(((a-mean)**2+(b-mean)**2+(c-mean)**2)/2),u=Math.hypot(s/Math.sqrt(3),resolution/Math.sqrt(12),calibration);return {metrics:[mean,s,u,2*u],series:[{name:0,points:[[1,a],[2,b],[3,c]]},{name:1,points:[[1,mean],[3,mean]]}]}}
 case 'elastic':{const {stiffness,deflection}=v;if(stiffness<=0||deflection<0)return null;const x=deflection/1000;return {metrics:[stiffness*x,stiffness*x*x/2],series:[{name:0,points:range(0,Math.max(deflection*1.2,1),mm=>stiffness*mm/1000)},{name:1,points:[[deflection,stiffness*x]]}]}}
 case 'replacement':{const {costA,stopA,lifeA,costB,stopB,lifeB,stopRate}=v;if([costA,stopA,costB,stopB,stopRate].some(x=>x<0)||lifeA<=0||lifeB<=0)return null;const a=(costA+stopA*stopRate)/lifeA,b=(costB+stopB*stopRate)/lifeB;return {metrics:[a,b,a-b],series:[],bars:[a,b]}}

 }
}
