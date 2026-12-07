
import {ref} from 'vue'
export const offlineReady=ref(false),updateReady=ref(false),online=ref(navigator.onLine)
let update:((reloadPage?:boolean)=>Promise<void>)|undefined
window.addEventListener('online',()=>online.value=true)
window.addEventListener('offline',()=>online.value=false)
if(import.meta.env.PROD&&'serviceWorker' in navigator){
 navigator.serviceWorker.ready.then(reg=>{offlineReady.value=!!navigator.serviceWorker.controller;if(navigator.onLine)void reg.update().catch(()=>{})})
 window.addEventListener('focus',()=>{if(navigator.onLine)void navigator.serviceWorker.getRegistration().then(reg=>reg?.update()).catch(()=>{})})
 navigator.serviceWorker.addEventListener('controllerchange',()=>{offlineReady.value=!!navigator.serviceWorker.controller})
 import('virtual:pwa-register').then(({registerSW})=>{
  update=registerSW({immediate:true,onOfflineReady(){offlineReady.value=!!navigator.serviceWorker.controller},onNeedRefresh(){updateReady.value=true}})
 }).catch(()=>{})
}
export function applyUpdate(){return update?.(true)}
