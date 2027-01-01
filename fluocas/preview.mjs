import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {page} from './src/features/pages.mjs'
import {routes} from './public/content.mjs'
const types={png:'image/png',jpg:'image/jpeg',pdf:'application/pdf',css:'text/css',js:'text/javascript',mjs:'text/javascript',glb:'model/gltf-binary'}
createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 try{
 if(routes.includes(path)){
 res.setHeader('Content-Type','text/html;charset=utf-8')
 return res.end('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/assets/Wali.png"><title>Fluocas · Lucas Michaud</title><link rel="stylesheet" href="/fluocas.css"><body>'+page(path)+'<script type="module" src="/start.js"></script></body></html>')}
 if(!/^\/[a-zA-Z0-9_/-]+\.[a-z0-9]+$/.test(path))throw Error()
 const file=await readFile(new URL('./public'+path,import.meta.url))
 res.setHeader('Content-Type',types[path.split('.').pop()]||'application/octet-stream');res.end(file)
 }catch{res.writeHead(404);res.end('Page introuvable')}
}).listen(3141,'127.0.0.1',()=>console.log('http://127.0.0.1:3141'))
