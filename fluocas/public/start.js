import {illustrate} from './art.js'
import {code,dishes,addDistance} from './content.mjs'
const el=id=>document.getElementById(id)
document.querySelectorAll('[data-art]').forEach(illustrate)
function buttons(id,fn){
 const set=Array.from(el(id).children)
 set.forEach((b,i)=>b.onclick=()=>{set.forEach(v=>v.setAttribute('aria-pressed',v===b));fn(i,b)})
}
if(el('filters'))buttons('filters',(i,b)=>document.querySelectorAll('[data-cat]').forEach(a=>a.hidden=i>0&&a.dataset.cat!==b.textContent))
if(el('primality'))import('./primality.js').then(m=>m.mountPrimality(el('primality')))
if(el('view')){
 let show,latest=0
 try{show=(await import('./dish.js')).renderer()}catch{}
 const choice=Array.from(el('dishes').children)
 async function select(i){
 const token=++latest
 choice.forEach((b,j)=>{b.hidden=Math.floor(i/5)!==Math.floor(j/5);b.setAttribute('aria-pressed',j===i)})
 el('label').textContent=dishes[i]
 el('view').hidden=el('controls').hidden=true
 el('fallback').hidden=false;el('fallback').src='/posters/'+code(i)+'.png';el('fallback').alt=dishes[i]
 el('hint').textContent='Aperçu statique'
 if(!show)return
 try{
 const r=await fetch('/glb/'+code(i)+'.glb');if(!r.ok)return
 const bytes=await r.arrayBuffer();if(latest!==token)return
 show(i,bytes);el('fallback').hidden=true;el('view').hidden=el('controls').hidden=false
 el('hint').textContent='Glisse pour tourner · Molette pour zoomer'
 }catch{el('hint').textContent='Aperçu statique · 3D indisponible'}
 }
 buttons('switch',i=>{el('weeks').textContent=i?'Semaines 3 et 4':'Semaines 1 et 2';select(i*5)})
 buttons('dishes',select);select(0)
}
