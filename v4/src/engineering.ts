
export type LabId='pressure'|'traction'|'pitch'|'forecast'|'acceleration'|'dimension'|'planning'|'cost'
export type Values=Record<string,number>
export type Result={metrics:number[]; series:{name:number;points:[number,number][]}[]; bars?:number[]}
const finite=(...xs:number[])=>xs.every(x=>typeof x==='number'&&Number.isFinite(x))
const pct=(x:number)=>x>=0&&x<=100
const range=(a:number,b:number,fn:(x:number)=>number):[number,number][]=>Array.from({length:25},(_,i)=>{const x=a+(b-a)*i/24;return [x,fn(x)]})
export function calculate(id:LabId,v:Values):Result|null{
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
 }
}
