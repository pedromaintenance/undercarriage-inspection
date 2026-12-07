export type Locale='pt-BR'|'en-CA'|'fr-CA'
export type Slide={id:string;kind:string;title:string;body?:string;rows?:string[][];take?:string;answer?:string;visual?:string|null;diagram?:string}
export type Lesson={id:number;title:string;minutes:number;reading:string;exercise:string;slides:Slide[]}
export type Question={id:string;topic:number;prompt:string;options:string[];answer:number;feedback:string;critical:boolean;level:number}
export type Course={locale:Locale;lessons:Lesson[];questions:Question[];atlas:{id:number;title:string;function:string;inspection:string;wear:string;decision:string;diagram:string}[];cases:{id:number;title:string;observation:string;answer:string}[];glossary:{en:string;fr:string;pt:string}[]}
