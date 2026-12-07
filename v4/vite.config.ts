
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import {VitePWA} from 'vite-plugin-pwa'
export default defineConfig({base:'./',plugins:[vue(),VitePWA({registerType:'prompt',injectRegister:false,manifest:{name:'Pedro Maintenance TrackLab',short_name:'TrackLab',description:'Undercarriage engineering and field inspection',start_url:'./',scope:'./',display:'standalone',background_color:'#0B0F14',theme_color:'#0B0F14',icons:[{src:'tracklab-icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]},workbox:{globPatterns:['**/*.{js,css,html,svg,png,ico,woff,woff2,ttf,json,webmanifest}'],maximumFileSizeToCacheInBytes:8*1024*1024,navigateFallback:'index.html',cleanupOutdatedCaches:true,clientsClaim:true,skipWaiting:true,navigateFallbackDenylist:[/\\/preview\\//]}})]})
