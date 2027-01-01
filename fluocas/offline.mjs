import './prepare-models.cjs'
import fs from 'node:fs'
import {routes} from './public/content.mjs'
import {page} from './src/features/pages.mjs'
const read=p=>fs.readFileSync('public/'+p,'utf8')
function data(p){return fs.readFileSync('public/'+p).toString('base64')}
const bundle=(dir,ext)=>Object.fromEntries(fs.readdirSync('public/'+dir).filter(f=>f.endsWith(ext)).map(f=>[f,data(dir+'/'+f)]))
const join=p=>read(p).replace(/^import .*$/gm,'').replaceAll('export function','function').replaceAll('export const','const')
const start=join('start.js').replace("import('./primality.js').then(m=>m.mountPrimality(el('primality')))","mountPrimality(el('primality'))").replace("(await import('./dish.js')).renderer()","renderer()").replace("'/posters/'+code(i)+'.png'","'data:image/png;base64,'+posters[code(i)+'.png']").replace(/const r=await fetch[^]*?if\(latest!==token\)return/,"const bytes=Uint8Array.from(atob(models[code(i)+'.glb']),c=>c.charCodeAt(0)).buffer;")
const icon="data:image/png;base64,"+data("assets/Wali.png")
const pages=Object.fromEntries(routes.map(r=>[r,page(r).replace('/assets/Wali.png',icon).replaceAll('href="/','href="#/')]))
const html=`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="${icon}"><title>Fluocas · Lucas Michaud</title><style>${read('fluocas.css')}</style><body><div id="root"></div><script>
const pages=${JSON.stringify(pages)},images=${JSON.stringify(bundle('assets','.png'))},models=${JSON.stringify(bundle('glb','.glb'))},posters=${JSON.stringify(bundle('posters','.png'))}
const root=document.getElementById('root')
root.innerHTML=pages[location.hash.slice(1)]||pages['/']
function blob(str,type){return URL.createObjectURL(new Blob([Uint8Array.from(atob(str),ch=>ch.charCodeAt(0))],{type}))}
for(const a of document.querySelectorAll('[download]')){a.href=blob('${data('assets/LucasMichaudCV.pdf')}','application/pdf');a.download='LucasMichaudCV.pdf'}
for(const img of document.querySelectorAll('img[src^="/assets/"]')){img.src=blob(images[img.getAttribute('src').split('/').pop()],'image/png');if(img.parentElement.tagName==='A'&&!img.closest('.work'))img.parentElement.href=img.src}
window.onhashchange=()=>{window.scrollTo(0,0);location.reload()}
${join('content.mjs')}
${join('art.js')}
${join('dish.js')}
${join('challenge.mjs')}
${join('primality.js').replace('export async function','async function')}
${start}
</script></body></html>`
fs.writeFileSync('Fluocas.html',html)
if(process.argv.includes('--qa')){
 fs.writeFileSync('qa/tmp/posters.html',html.replace('pages[location.hash.slice(1)]',"pages['/cubic-root']").replace('buttons(\'dishes\',select);select(0)',`buttons('dishes',select);
const results=[]
for(let i=0;i<10;i++){
 select(i);el('view').style.width='440px';el('view').style.height='440px'
 const scene=renderer();scene(i,Uint8Array.from(atob(models[code(i)+'.glb']),c=>c.charCodeAt(0)).buffer)
 results.push(el('view').toDataURL())
}
document.body.textContent=JSON.stringify(results)`).replace('el(\'split\').hidden=idx!==0;reset()', "el('split').hidden=idx!==0;reset();draw(16)"))
}

