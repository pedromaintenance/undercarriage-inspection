<script setup lang="ts">
import {ref,onMounted,onBeforeUnmount,nextTick,watch} from 'vue'
import Reveal from 'reveal.js'
import {ChevronLeft,ChevronRight,X} from 'lucide-vue-next'
import MathFormula from './MathFormula.vue'
import {slideMath} from '../slideMath'
import 'reveal.js/dist/reveal.css'
import type {Lesson} from '../model'
import {tr,positions,complete} from '../state'
const props=defineProps<{lesson:Lesson;initialSlide?:number}>()
const emit=defineEmits<{navigate:[index:number]}>()
const root=ref<HTMLElement|null>(null),host=ref<HTMLElement|null>(null),index=ref(props.initialSlide??positions.value[props.lesson.id]??0),reading=ref(matchMedia('(max-width: 800px) and (orientation: portrait)').matches),immersive=ref(false),exitButton=ref<HTMLButtonElement|null>(null),enterButton=ref<HTMLButtonElement|null>(null)
const portrait=matchMedia('(max-width: 800px) and (orientation: portrait)')
let manualMode=false,priorReading=false,nativeActive=false,orientationLocked=false,fullscreenSession=0,priorOverflow=''
type LockableOrientation=ScreenOrientation&{lock?:(orientation:'landscape')=>Promise<void>;unlock?:()=>void}
function toggleReading(){manualMode=true;reading.value=!reading.value}
function orientationChanged(){if(!immersive.value&&!manualMode)reading.value=portrait.matches}
let reveal:Reveal|undefined, observer:ResizeObserver|undefined, disposed=false,ready=false,frame=0
function uniqueSvg(html:string|undefined,prefix:string){return (html||'').replace(/id="([^"]+)"/g,(_,id)=>'id="'+prefix+'-'+id+'"').replace(/url\(#([^)]+)\)/g,(_,id)=>'url(#'+prefix+'-'+id+')')}
function fit(){if(disposed||reading.value||!reveal)return;const active=reveal.getCurrentSlide();const region=active?.querySelector<HTMLElement>('.deck-body'),inner=region?.querySelector<HTMLElement>('.deck-inner');if(!region||!inner)return;inner.style.transform='none';inner.style.top='0';const natural=inner.scrollHeight;const scale=Math.min(1,region.clientHeight/Math.max(1,natural),region.clientWidth/Math.max(1,inner.scrollWidth));inner.style.transform='scale('+scale+')';inner.style.top=Math.max(0,(region.clientHeight-natural*scale)/2)+'px';inner.dataset.fit=String(scale)}
function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(fit)}
function select(n:number,user=false){const v=Math.min(props.lesson.slides.length-1,Math.max(0,n));index.value=v;positions.value[props.lesson.id]=v;if(ready&&!reading.value)reveal?.slide(v);schedule();if(user)emit('navigate',v)}
function relayout(){void nextTick(()=>{if(disposed||!ready||reading.value||!reveal)return;reveal.configure({margin:immersive.value?0:0.025});reveal.slide(index.value);reveal.layout();schedule()})}
function unlockOrientation(){if(orientationLocked){try{(screen.orientation as LockableOrientation|undefined)?.unlock?.()}catch{}orientationLocked=false}}
async function fullscreen(){
 if(immersive.value||!host.value)return
 const session=++fullscreenSession
 priorReading=reading.value;priorOverflow=document.body.style.overflow
 immersive.value=true;reading.value=false;document.body.style.overflow='hidden'
 // Request native fullscreen directly in the user gesture, before awaiting layout.
 try{if(host.value.requestFullscreen){await host.value.requestFullscreen();if(session!==fullscreenSession||disposed){if(document.fullscreenElement===host.value)await document.exitFullscreen();return}nativeActive=document.fullscreenElement===host.value}}catch{/* Fixed immersive fallback remains usable. */}
 if(session!==fullscreenSession||disposed)return
 relayout();void nextTick(()=>exitButton.value?.focus({preventScroll:true}))
 // Android Chromium typically permits this only after entering native fullscreen.
 const orientation=screen.orientation as LockableOrientation|undefined
 if(orientation?.lock){try{await orientation.lock('landscape');if(session===fullscreenSession&&immersive.value)orientationLocked=true;else if(!immersive.value)orientation.unlock?.()}catch{/* User can rotate manually if browser policy denies locking. */}}
 relayout()
}
function restorePresentation(){
 if(!immersive.value)return
 fullscreenSession++;nativeActive=false;immersive.value=false;unlockOrientation()
 document.body.style.overflow=priorOverflow
 reading.value=manualMode?priorReading:portrait.matches
 relayout();void nextTick(()=>enterButton.value?.focus({preventScroll:true}))
}
async function exitFullscreen(){
 if(document.fullscreenElement===host.value){try{await document.exitFullscreen()}catch{/* Still restore the in-page presentation. */}}
 restorePresentation()
}
function fullscreenChanged(){
 if(document.fullscreenElement===host.value){nativeActive=true;relayout()}
 else if(nativeActive){restorePresentation()}
}
function keyboard(e:KeyboardEvent){if(immersive.value&&e.key==='Escape'){e.preventDefault();e.stopPropagation();void exitFullscreen();return}if(!immersive.value&&e.target!==host.value&&e.target!==root.value)return;if(immersive.value&&e.target instanceof HTMLElement&&e.target.closest('details,input,select,textarea'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();select(index.value+(e.key==='ArrowRight'?1:-1),true)}}
onMounted(async()=>{portrait.addEventListener('change',orientationChanged);document.addEventListener('fullscreenchange',fullscreenChanged);await nextTick();if(!root.value||disposed)return;const instance=new Reveal(root.value,{width:1280,height:720,margin:0.025,center:false,embedded:true,controls:false,progress:false,hash:false,keyboard:false,touch:false,transition:'none',overview:false,autoAnimate:false});reveal=instance;await instance.initialize();if(disposed){instance.destroy();return}ready=true;instance.on('slidechanged',()=>schedule());select(index.value);relayout();observer=new ResizeObserver(()=>{if(!reading.value){instance.layout();if(instance.getIndices().h!==index.value)instance.slide(index.value);schedule()}});if(host.value)observer.observe(host.value);document.fonts.ready.then(schedule);schedule()})
watch(()=>props.initialSlide,v=>{if(v!==undefined&&v!==index.value)select(v)})
watch(reading,()=>{if(!reading.value)relayout()})
onBeforeUnmount(()=>{if(immersive.value){fullscreenSession++;unlockOrientation();document.body.style.overflow=priorOverflow;if(document.fullscreenElement===host.value)void document.exitFullscreen().catch(()=>{})}portrait.removeEventListener('change',orientationChanged);document.removeEventListener('fullscreenchange',fullscreenChanged);disposed=true;observer?.disconnect();cancelAnimationFrame(frame);reveal?.destroy();reveal=undefined})
</script>
<template><div :class="['deck-host',{'reading-mode':reading,'immersive':immersive}]" ref="host" @keydown.capture="keyboard" tabindex="-1"><div class="deck-toolbar deck-controls"><button @click="select(index-1,true)" :disabled="index===0">← {{tr('Anterior','Previous','Précédent')}}</button><span data-testid="slide-index" aria-live="polite">{{index+1}} / {{lesson.slides.length}}</span><button @click="select(index+1,true)" :disabled="index===lesson.slides.length-1">{{tr('Próximo','Next','Suivant')}} →</button><button @click="toggleReading" :aria-pressed="reading">{{reading?tr('Apresentação','Presentation','Présentation'):tr('Leitura','Reading','Lecture')}}</button><button ref="enterButton" @click="fullscreen" data-testid="deck-fullscreen" :aria-label="tr('Tela cheia','Full screen','Plein écran')">{{tr('Tela cheia','Full screen','Plein écran')}}</button></div><div v-show="!reading" class="reveal deck-reveal" ref="root" tabindex="0" :aria-label="tr('Apresentação de slides','Slide presentation','Présentation de diapositives')"><div class="slides"><section v-for="(slide,i) in lesson.slides" :key="slide.id"><article class="deck-canvas"><div class="deck-top"><span>PM / {{String(lesson.id+1).padStart(2,'0')}}</span><span>{{slide.kind.toUpperCase()}}</span></div><h2 class="deck-heading">{{slide.title}}</h2><div class="deck-body"><div class="deck-inner"><div :class="['deck-content',{'with-visual':!!slide.diagram}]"><div v-if="slide.diagram" class="deck-art" v-html="uniqueSvg(slide.diagram,slide.id)"></div><div class="deck-copy"><p v-if="slide.body&&!slide.rows">{{slide.body}}</p><div v-for="(row,j) in slide.rows||[]" :key="j" class="deck-point"><b>{{String(j+1).padStart(2,'0')}}</b><div><h3>{{row[0]}}</h3><p>{{row[1]}}</p></div></div></div></div><details v-if="slide.answer" @toggle="schedule"><summary>{{tr('Revelar diagnóstico','Reveal diagnosis','Afficher le diagnostic')}}</summary><p>{{slide.answer}}</p></details><MathFormula v-if="slideMath[slide.id]" :tex="slideMath[slide.id]"/><div v-if="slide.take" class="deck-rule">{{slide.take}}</div></div></div><div class="deck-bottom"><span>TRACKLAB / PEDRO MAINTENANCE</span><span>{{i+1}} / {{lesson.slides.length}}</span></div></article></section></div></div><article v-if="reading" class="card reading-slide"><p class="eyebrow">{{tr('Slide','Slide','Diapositive')}} {{index+1}} / {{lesson.slides.length}}</p><h2>{{lesson.slides[index]?.title}}</h2><div v-if="lesson.slides[index]?.diagram" class="reading-art" v-html="uniqueSvg(lesson.slides[index].diagram,'reading-'+lesson.slides[index].id)"></div><p v-if="lesson.slides[index]?.body">{{lesson.slides[index]?.body}}</p><div v-for="(row,j) in lesson.slides[index]?.rows||[]" :key="j"><h3>{{row[0]}}</h3><p>{{row[1]}}</p></div><MathFormula v-if="slideMath[lesson.slides[index]?.id]" :tex="slideMath[lesson.slides[index].id]"/><p v-if="lesson.slides[index]?.take" class="reading-take">{{lesson.slides[index]?.take}}</p><details v-if="lesson.slides[index]?.answer"><summary>{{tr('Revelar diagnóstico','Reveal diagnosis','Afficher le diagnostic')}}</summary><p>{{lesson.slides[index]?.answer}}</p></details></article><div class="deck-toolbar"><select :value="index" @change="select(Number(($event.target as HTMLSelectElement).value),true)"  :aria-label="tr('Selecionar slide','Select slide','Choisir diapositive')"><option v-for="(s,i) in lesson.slides" :key="s.id" :value="i">{{i+1}} · {{s.title}}</option></select><button class="primary" v-if="index===lesson.slides.length-1" @click="complete(lesson.id)">{{tr('Concluir aula','Complete lesson','Terminer la leçon')}}</button></div><div v-if="immersive" class="immersive-controls">
<button class="immersive-prev" data-testid="fullscreen-prev" :aria-label="tr('Slide anterior','Previous slide','Diapositive précédente')" :disabled="index===0" @click="select(index-1,true)"><ChevronLeft :size="28" aria-hidden="true"/></button>
<button class="immersive-next" data-testid="fullscreen-next" :aria-label="tr('Próximo slide','Next slide','Diapositive suivante')" :disabled="index===lesson.slides.length-1" @click="select(index+1,true)"><ChevronRight :size="28" aria-hidden="true"/></button>
<button ref="exitButton" class="immersive-exit" data-testid="fullscreen-exit" :aria-label="tr('Sair da tela cheia','Exit full screen','Quitter le plein écran')" @click="exitFullscreen"><X :size="23" aria-hidden="true"/></button>
</div></div></template>
