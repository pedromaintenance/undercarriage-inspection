<script setup lang="ts">
import {ref,computed,watch} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import {course,locale,tr,completed,lastLesson} from '../state'
import SlideDeck from '../components/SlideDeck.vue'
import MotionLab from '../components/MotionLab.vue'
const route=useRoute(),router=useRouter()
function routeLesson(){const q=route.query.lesson;return typeof q==='string'&&/^\d+$/.test(q)&&Number(q)<course.value.lessons.length?Number(q):lastLesson.value??0}
const id=ref(routeLesson())
watch(()=>route.query.lesson,()=>{id.value=routeLesson()})
watch(id,v=>{lastLesson.value=v},{immediate:true,flush:'sync'})
function chooseLesson(v:number){if(v===id.value)return;id.value=v;void router.replace({query:{lesson:String(v)}})}
const requestedSlide=computed(()=>{const s=route.query.slide;if(typeof s!=='string'||typeof route.query.lesson!=='string'||Number(route.query.lesson)!==id.value)return undefined;const i=course.value.lessons[id.value].slides.findIndex(x=>x.id===s);return i>=0?i:undefined})
function updateSlideLink(i:number){if(requestedSlide.value===undefined)return;void router.replace({query:{lesson:String(id.value),slide:course.value.lessons[id.value].slides[i].id}})}
const lesson=computed(()=>course.value.lessons[id.value]!)
const motionLinks:Record<number,'rolling'|'abrasion'|'reaction'>={1:'reaction',4:'abrasion',12:'rolling',14:'reaction',17:'abrasion'}
const modelLinks:Record<number,string>={8:'joint',9:'joint',11:'sprocket',12:'roller',13:'recoil',14:'bogie',15:'pad'}
</script>
<template><p class="eyebrow">01 / {{tr('FORMAÇÃO','TRAINING','FORMATION')}}</p><h1>{{tr('Aulas técnicas','Technical lessons','Leçons techniques')}}</h1><div v-for="group in [0,1,2]" :key="group" class="curriculum-group"><h2>{{group===0?tr("Fundamentos e inspeção","Foundations and inspection","Fondements et inspection"):group===1?tr("Engenharia dos componentes","Component engineering","Ingénierie des composants"):tr("Engenharia avançada","Advanced engineering","Ingénierie avancée")}}</h2><div class="lesson-list"><button v-for="l in course.lessons.filter(x=>group===0?x.id<8:group===1?x.id>=8&&x.id<16:x.id>=16)" :key="l.id" :class="{active:id===l.id}" :aria-pressed="id===l.id" @click="chooseLesson(l.id)" :data-testid="'lesson-'+l.id"><span>{{String(l.id+1).padStart(2,'0')}} · {{l.title}}</span><small>{{l.slides.length}} slides {{completed.includes(l.id)?'✓':''}}</small></button></div></div><SlideDeck :key="locale+'-'+id" :lesson="lesson" :initial-slide="requestedSlide" @navigate="updateSlideLink"/><MotionLab v-if="motionLinks[id]" :key="'motion-'+id" :initial="motionLinks[id]"/><details class="card"><summary>{{tr('Leitura aprofundada','Technical reading','Lecture approfondie')}}</summary><p>{{lesson.reading}}</p><h3>{{tr('Exercício de campo','Field exercise','Exercice terrain')}}</h3><p>{{lesson.exercise}}</p></details><RouterLink class="primary" :to="'/tests?topic='+id">{{tr('Teste da aula','Lesson test','Test de la leçon')}}</RouterLink> <RouterLink v-if="modelLinks[id]" class="primary" :to="'/atlas?model='+modelLinks[id]">{{tr("Explorar modelo 3D","Explore 3D model","Explorer modèle 3D")}}</RouterLink></template>
