declare module 'reveal.js' {
 export default class Reveal {
 constructor(element:HTMLElement,config?:Record<string,unknown>);
 initialize():Promise<unknown>; destroy():void; layout():void; configure(options:Record<string,unknown>):void; slide(h:number,v?:number):void; prev():void; next():void; getIndices():{h:number;v:number}; getCurrentSlide():HTMLElement; on(event:string,listener:(event:any)=>void):void;
 }
}
declare module 'reveal.js/dist/reveal.css'
