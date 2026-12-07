import {createApp} from 'vue'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import Dashboard from './views/Dashboard.vue'
import Lessons from './views/Lessons.vue'
import Tests from './views/Tests.vue'
import Library from './views/Library.vue'
import Labs from './views/Labs.vue'
import './style.css'
const router=createRouter({history:createWebHashHistory(),routes:[{path:'/',component:Dashboard},{path:'/lessons',component:Lessons},{path:'/tests',component:Tests},{path:'/atlas',component:Library,props:{mode:'atlas'}},{path:'/diagnosis',component:Library,props:{mode:'diagnosis'}},{path:'/library',component:Library,props:{mode:'library'}},{path:'/labs',component:Labs},{path:'/field',component:()=>import('./views/Field.vue')},{path:'/:pathMatch(.*)*',redirect:'/'}],scrollBehavior:()=>({top:0})})
createApp(App).use(router).mount('#app')

if(import.meta.env.PROD&&'serviceWorker' in navigator){import('virtual:pwa-register').then(({registerSW})=>registerSW({immediate:true})).catch(()=>{})}
