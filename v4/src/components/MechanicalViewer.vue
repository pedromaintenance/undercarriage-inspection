
<script setup lang="ts">
import {ref,onMounted,onBeforeUnmount,watch} from 'vue'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {createAssembly,type Assembly} from '../atlas3d/geometry'
import type {Model} from '../atlas3d/catalog'
import {tr} from '../state'
const props=defineProps<{model:Model;selected:string;explode:number;isolate:boolean;playing:boolean;resetKey:number}>()
const emit=defineEmits<{select:[id:string];ready:[ok:boolean]}>()
const host=ref<HTMLElement|null>(null),status=ref<'loading'|'ready'|'unavailable'>('loading')
let renderer:T.WebGLRenderer|undefined,scene:T.Scene|undefined,camera:T.PerspectiveCamera|undefined,controls:OrbitControls|undefined,assembly:Assembly|undefined,observer:ResizeObserver|undefined,visibility:IntersectionObserver|undefined,visible=true,frame=0,phase=0,last=0
let startX=0,startY=0
const position=new T.Vector3(6.7,4.2,7.4)
function reset(){if(!camera||!controls)return;camera.position.copy(position);controls.target.set(0,0,0);controls.update()}
function apply(){
 if(!assembly)return
 assembly.motion(0)
 assembly.root.rotation.set(0,0,0)
 for(const [id,e] of assembly.parts){e.group.position.copy(e.base).addScaledVector(e.explode,props.explode);e.group.rotation.set(0,0,0);e.group.visible=!props.isolate||!props.selected||id===props.selected;e.group.traverse(o=>{if(o instanceof T.Mesh){const m=o.material as T.MeshStandardMaterial;m.emissive.setHex(id===props.selected?0x6a5414:0x000000);m.emissiveIntensity=id===props.selected ? .55 : 0}})}
 if(props.explode===0)assembly.motion(phase)
}
function resize(){if(!host.value||!renderer||!camera)return;const w=host.value.clientWidth,h=host.value.clientHeight;if(w<=0||h<=0)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
function pick(e:PointerEvent){if(!renderer||!camera||!assembly||Math.hypot(e.clientX-startX,e.clientY-startY)>6)return;const r=renderer.domElement.getBoundingClientRect();const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hits=ray.intersectObject(assembly.root,true).filter(h=>{let node:T.Object3D|null=h.object;while(node){if(!node.visible)return false;node=node.parent}return true});const id=hits[0]?.object.userData.part;if(typeof id==='string')emit('select',id)}
function down(e:PointerEvent){startX=e.clientX;startY=e.clientY}
function loop(time:number){if(!renderer||!scene||!camera)return;const dt=last?Math.min(.05,(time-last)/1000):0;last=time;if(!visible||document.hidden){frame=requestAnimationFrame(loop);return}if(props.playing&&props.explode===0){phase+=dt*1.7;apply()}controls?.update();renderer.render(scene,camera);frame=requestAnimationFrame(loop)}
function dispose(){cancelAnimationFrame(frame);observer?.disconnect();visibility?.disconnect();controls?.dispose();assembly?.dispose();if(renderer){renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointerup',pick);renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.dispose();renderer.domElement.remove()}renderer=undefined}
function lost(e:Event){e.preventDefault();status.value='unavailable';emit('ready',false);dispose()}
onMounted(()=>{try{
 if(!host.value)throw Error('Missing host');renderer=new T.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setClearColor(0x111923);host.value.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true')
 renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointerup',pick);renderer.domElement.addEventListener('webglcontextlost',lost)
 scene=new T.Scene();camera=new T.PerspectiveCamera(42,1,.1,100);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.minDistance=3;controls.maxDistance=26;reset()
 scene.add(new T.HemisphereLight(0xffffff,0x303746,2.1));const light=new T.DirectionalLight(0xffffff,2.5);light.position.set(5,7,5);scene.add(light);const fill=new T.DirectionalLight(0xa8c9ff,1.1);fill.position.set(-4,2,-5);scene.add(fill)
 assembly=createAssembly(props.model);scene.add(assembly.root);apply();resize();observer=new ResizeObserver(resize);observer.observe(host.value);if('IntersectionObserver' in window){visibility=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true});visibility.observe(host.value)}status.value='ready';emit('ready',true);frame=requestAnimationFrame(loop)
 }catch{dispose();status.value='unavailable';emit('ready',false)}})
watch(()=>[props.selected,props.explode,props.isolate,props.playing],()=>{apply()})
watch(()=>props.resetKey,()=>{phase=0;apply();reset()})
onBeforeUnmount(dispose)
</script>
<template><div class="mechanical-viewport" ref="host" :data-status="status" data-testid="mechanical-viewport"><div v-if="status!=='ready'" class="viewer-message" role="status">{{status==='loading'?tr('Carregando modelo…','Loading model…','Chargement du modèle…'):tr('WebGL indisponível. Use a ficha técnica e o esquema 2D abaixo.','WebGL unavailable. Use the technical card and 2D schematic below.','WebGL indisponible. Utiliser la fiche et le schéma 2D ci-dessous.')}}</div></div></template>
