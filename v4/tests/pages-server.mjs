import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,sep,extname} from 'node:path'
const root=fileURLToPath(new URL('../pages-candidate/',import.meta.url))
const prefix='/undercarriage-inspection/'
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.png':'image/png','.ico':'image/x-icon'}
createServer(async(req,res)=>{
 try{
 const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname)
 if(pathname===prefix.slice(0,-1)){res.writeHead(308,{Location:prefix});res.end();return}
 if(!pathname.startsWith(prefix)){res.writeHead(404);res.end('outside candidate');return}
 const relative=pathname.slice(prefix.length)
 const asset=relative.startsWith('preview/')?relative.slice('preview/'.length):relative
 const path=resolve(root,asset||'index.html')
 if(!path.startsWith(resolve(root)+sep)||!(await stat(path)).isFile())throw Error('not found')
 res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream','Cache-Control':'no-cache'})
 res.end(await readFile(path))
 }catch{res.writeHead(404);res.end('not found')}
}).listen(4174,'127.0.0.1')
