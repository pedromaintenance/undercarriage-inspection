import {createApp} from 'vue'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import Dashboard from './views/Dashboard.vue'
import './style.css'
const router=createRouter({history:createWebHashHistory(),routes:[{path:'/',component:Dashboard},{path:'/search',component:()=>import('./views/Search.vue')},{path:'/lessons',component:()=>import('./views/Lessons.vue')},{path:'/tests',component:()=>import('./views/Tests.vue')},{path:'/practice',component:()=>import('./views/Practice.vue')},{path:'/atlas',component:()=>import('./views/Library.vue'),props:{mode:'atlas'}},{path:'/diagnosis',component:()=>import('./views/Library.vue'),props:{mode:'diagnosis'}},{path:'/library',component:()=>import('./views/Library.vue'),props:{mode:'library'}},{path:'/labs',component:()=>import('./views/Labs.vue')},{path:'/field',component:()=>import('./views/Field.vue')},{path:'/:pathMatch(.*)*',redirect:'/'}],scrollBehavior:()=>({top:0})})
createApp(App).use(router).mount('#app')

import './offline'
