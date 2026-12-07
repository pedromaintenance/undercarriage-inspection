<script setup lang="ts">
import {ref,computed,watch} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import {course,tr} from '../state'
import {makeSearchIndex,searchIndex,normalizeSearch,type SearchKind} from '../search'
const route=useRoute(),router=useRouter()
const kinds=['all','lesson','slide','atlas','case','glossary'] as const
type Filter=typeof kinds[number]
const query=ref(typeof route.query.q==='string'?route.query.q.slice(0,200):'')
const filter=ref<Filter>(kinds.includes(route.query.kind as Filter)?route.query.kind as Filter:'all'),limit=ref(30)
const labels=computed<Record<Filter,string>>(()=>({all:tr('Todos','All','Tous'),lesson:tr('Aulas','Lessons','Leçons'),slide:'Slides',atlas:tr('Atlas','Atlas','Atlas'),case:tr('Casos','Cases','Cas'),glossary:tr('Glossário','Glossary','Glossaire')}))
const index=computed(()=>makeSearchIndex(course.value))
const results=computed(()=>searchIndex(index.value,query.value,filter.value))
const ready=computed(()=>!!normalizeSearch(query.value))
watch([query,filter],()=>{limit.value=30})
function sync(){void router.replace({query:{q:query.value||undefined,kind:filter.value==='all'?undefined:filter.value}})}
function choose(k:Filter){filter.value=k;sync()}
watch(()=>route.query, q=>{const text=typeof q.q==='string'?q.q.slice(0,200):'';if(query.value!==text)query.value=text;const k=kinds.includes(q.kind as Filter)?q.kind as Filter:'all';if(filter.value!==k)filter.value=k})
</script>
<template><p class="eyebrow">TRACKLAB / TECHNICAL SEARCH</p><h1>{{tr('Pesquisa técnica','Technical search','Recherche technique')}}</h1>
<p>{{tr('Pesquise títulos, conceitos e conteúdo das aulas no idioma selecionado. O glossário aceita termos nos três idiomas. Não pesquisa gabaritos de avaliações.','Search titles, concepts and lesson content in the selected language. The glossary accepts all three languages. Assessment answer keys are excluded.','Rechercher titres, concepts et contenu dans la langue sélectionnée. Le glossaire accepte les trois langues. Les corrigés des évaluations sont exclus.')}}</p>
<section class="card search-box"><form @submit.prevent="sync"><label for="technical-search">{{tr('Termo ou expressão','Term or phrase','Terme ou expression')}}</label><input id="technical-search" data-testid="technical-search" v-model="query" maxlength="200" type="search" :placeholder="tr('Ex.: tensão, bucha, incerteza','E.g. tension, bushing, uncertainty','Ex. tension, bague, incertitude')" @change="sync"><div class="actions"><button type="submit">{{tr('Pesquisar','Search','Rechercher')}}</button><button type="button" @click="query='';filter='all';sync()">{{tr('Limpar','Clear','Effacer')}}</button></div></form>
<div class="search-filters" :aria-label="tr('Categorias','Categories','Catégories')"><button v-for="k in kinds" :key="k" :data-testid="'search-filter-'+k" :aria-pressed="filter===k" @click="choose(k)">{{labels[k]}}</button></div>
<p class="muted">{{index.length}} {{tr('entradas indexadas no idioma atual','indexed entries in the current language','entrées indexées dans la langue actuelle')}}</p></section>
<p v-if="!ready" class="muted">{{tr('Digite um termo para começar. A pesquisa funciona também offline após preparar o cache.','Enter a term to begin. Search also works offline after cache preparation.','Saisir un terme. La recherche fonctionne aussi hors ligne après préparation du cache.')}}</p>
<template v-else><p role="status" data-testid="search-count">{{results.length}} {{tr('resultados','results','résultats')}}</p><p v-if="!results.length">{{tr('Nenhum resultado. Tente outro termo ou categoria.','No results. Try another term or category.','Aucun résultat. Essayer un autre terme ou une autre catégorie.')}}</p><div class="search-results"><RouterLink v-for="r in results.slice(0,limit)" :key="r.entry.id" :to="r.entry.to" class="search-result" :data-testid="'search-result-'+r.entry.id"><span class="eyebrow">{{labels[r.entry.kind]}} <span v-if="r.entry.context">· {{r.entry.context}}</span></span><h2>{{r.entry.title}}</h2><p>{{r.excerpt}}</p></RouterLink></div><button v-if="limit<results.length" @click="limit+=30">{{tr('Mostrar mais resultados','Show more results','Afficher plus de résultats')}}</button></template></template>
