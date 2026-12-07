<script setup lang="ts">
import {computed} from 'vue'
import katex from 'katex'
import 'katex/dist/katex.min.css'
const props=defineProps<{tex:string}>()
const html=computed(()=>katex.renderToString(props.tex,{displayMode:true,throwOnError:false,trust:false,output:'htmlAndMathml'}))
</script>
<template><div class="math-formula" v-html="html"></div></template>
