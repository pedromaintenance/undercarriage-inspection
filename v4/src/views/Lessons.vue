<script setup lang="ts">
import {ref,computed} from 'vue'
import {useRoute} from 'vue-router'
import {course,locale,tr,completed} from '../state'
import SlideDeck from '../components/SlideDeck.vue'
const route=useRoute(),id=ref(Math.max(0,Math.min(7,Number(route.query.lesson)||0)))
const lesson=computed(()=>course.value.lessons[id.value]!)
</script>
<template><p class="eyebrow">01 / {{tr('FORMAÇÃO','TRAINING','FORMATION')}}</p><h1>{{tr('Aulas técnicas','Technical lessons','Leçons techniques')}}</h1><div class="lesson-list"><button v-for="l in course.lessons" :key="l.id" :class="{active:id===l.id}" @click="id=l.id" :data-testid="'lesson-'+l.id"><span>{{String(l.id+1).padStart(2,'0')}} · {{l.title}}</span><small>{{l.slides.length}} slides {{completed.includes(l.id)?'✓':''}}</small></button></div><SlideDeck :key="locale+'-'+id" :lesson="lesson"/><details class="card"><summary>{{tr('Leitura aprofundada','Technical reading','Lecture approfondie')}}</summary><p>{{lesson.reading}}</p><h3>{{tr('Exercício de campo','Field exercise','Exercice terrain')}}</h3><p>{{lesson.exercise}}</p></details><RouterLink class="primary" :to="'/tests?topic='+id">{{tr('Teste da aula','Lesson test','Test de la leçon')}}</RouterLink></template>
