<script setup lang="ts">
import {ref} from 'vue'
import {tr,learningBackup,importLearningBackup,progressSaved} from '../state'
const notice=ref(''),error=ref(''),busy=ref(false)
function download(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(learningBackup(),null,2)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='tracklab-learning-v1.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
async function restore(event:Event){
 const input=event.target as HTMLInputElement,file=input.files?.[0];if(!file)return
 busy.value=true;notice.value='';error.value=''
 try{
  if(file.size>2000000)throw Error('size')
  const saved=importLearningBackup(JSON.parse(await file.text()))
  if(saved)notice.value=tr('Progresso incorporado sem duplicar tentativas.','Progress merged without duplicate attempts.','Progression fusionnée sans tentatives en double.')
  else error.value=tr('Progresso incorporado em memória, mas o armazenamento local não foi confirmado. Exporte um backup antes de sair.','Progress merged in memory, but local storage was not confirmed. Export a backup before leaving.','Progression fusionnée en mémoire, mais stockage local non confirmé. Exporter avant de quitter.')
 }catch{error.value=tr('Arquivo inválido ou conflito com resultados existentes. Nenhum progresso foi importado.','Invalid file or conflict with existing results. No progress imported.','Fichier invalide ou conflit avec les résultats existants. Aucune progression importée.')}
 finally{busy.value=false;input.value=''}
}
</script>
<template><details class="card"><summary>{{tr('Backup do aprendizado','Learning backup','Sauvegarde de l’apprentissage')}}</summary>
<p>{{tr('Exporte aulas concluídas, posições dos slides, notas e histórico de exercícios. Importe em outro dispositivo ou navegador. Registros iguais não são duplicados; resultados divergentes são rejeitados. Posições locais têm prioridade. Não inclui registros de inspeção de campo.','Export completed lessons, slide positions, scores and exercise history. Import on another device or browser. Identical records are not duplicated; conflicting results are rejected. Local positions take priority. Field inspections are not included.','Exporter leçons terminées, positions, notes et historique des exercices. Importer sur un autre appareil ou navigateur. Les doublons sont ignorés; les résultats divergents sont refusés. Les positions locales sont prioritaires. Les inspections terrain sont exclues.')}}</p>
<div class="actions"><button data-testid="learning-export" :disabled="busy" @click="download">{{tr('Exportar progresso JSON','Export progress JSON','Exporter la progression JSON')}}</button><label>{{tr('Importar progresso JSON','Import progress JSON','Importer la progression JSON')}} <input data-testid="learning-import" type="file" accept=".json,application/json" :disabled="busy" @change="restore"></label></div>
<p v-if="notice" role="status" data-testid="learning-backup-notice">{{notice}}</p><p v-if="error" role="alert" data-testid="learning-backup-error">{{error}}</p></details>
<p v-if="!progressSaved" role="alert" class="notice">{{tr('Não foi possível confirmar a gravação do progresso neste dispositivo. Exporte um backup.','Could not confirm progress was saved on this device. Export a backup.','Impossible de confirmer l’enregistrement sur cet appareil. Exporter une sauvegarde.')}}</p></template>
