import assert from 'node:assert/strict'
import {readdir,readFile,stat,cp,rm,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {gzipSync} from 'node:zlib'
const dist=new URL('../dist/',import.meta.url),out=new URL('../pages-candidate/',import.meta.url)
const html=await readFile(new URL('index.html',dist),'utf8')
for(const path of ['legacy.html','manifest.webmanifest','sw.js','tracklab-icon.svg'])assert.ok((await stat(new URL(path,dist))).isFile(),path)
const manifest=JSON.parse(await readFile(new URL('manifest.webmanifest',dist),'utf8'))
assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./')
const main=html.match(/<script[^>]+src="\.\/([^"]+\.js)"/)
assert.ok(main,'relative main asset required for Pages')
const entry=await readFile(new URL(main[1],dist))
const walk=async(dir)=>{const files=[];for(const item of await readdir(dir,{withFileTypes:true})){const path=join(dir,item.name);if(item.isDirectory())files.push(...await walk(path));else files.push(path)}return files}
const files=await walk(decodeURIComponent(dist.pathname))
const sizes=await Promise.all(files.map(async f=>(await stat(f)).size))
const total=sizes.reduce((a,b)=>a+b,0),compressed=gzipSync(entry).length
console.log(JSON.stringify({files:files.length,totalBytes:total,entryBytes:entry.length,entryGzipBytes:compressed},null,2))
assert.ok(total<=7*1024*1024,'raw package budget 7 MiB')
assert.ok(compressed<=400*1024,'main JS gzip budget 400 KiB')
await rm(out,{recursive:true,force:true});await cp(dist,out,{recursive:true})
await writeFile(new URL('.nojekyll',out),'')
console.log('Pages candidate packaged; no deployment')
