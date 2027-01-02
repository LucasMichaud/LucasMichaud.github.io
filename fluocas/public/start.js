import {illustrate} from './art.js'
import {code,dishes,ingredients} from './content.mjs'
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
 const form=el('edit-ingredients'),items=el('ingredient-list'),lines=el('lines')
 const drafts=new Map()
 let active
 function display(id){
  if(active&&!form.hidden)drafts.set(active,lines.value)
  active=id
  const key='fluocas-ingredients-'+id
  let stored
  try{stored=localStorage.getItem(key)}catch{}
  const values=stored?.trim()?stored.split('\n'):ingredients[id]
  items.replaceChildren(...values.map(value=>{
    const li=document.createElement('li')
    li.textContent=value
    return li
  }))
  const editing=drafts.has(id)
  form.hidden=!editing
  items.hidden=el('edit-list').hidden=editing
  el('source').textContent=editing?'Brouillon':stored?'Liste personnelle · Ce navigateur':'Proposition à adapter à ta recette'
  lines.value=drafts.get(id)??values.join('\n')
  form.querySelector('output').textContent=''
  el('edit-list').onclick=()=>{drafts.set(id,lines.value);display(id);lines.focus()}
  function close(){form.hidden=true;drafts.delete(id);display(id);el('edit-list').focus()}
  el('cancel-edit').onclick=close
  form.onsubmit=e=>{
   e.preventDefault()
   const value=lines.value.split('\n').map(s=>s.trim()).filter(Boolean).join('\n')
   if(!value){form.querySelector('output').textContent='Ajoute au moins un ingrédient.';return}
   try{localStorage.setItem(key,value)}catch{form.querySelector('output').textContent='Enregistrement local impossible. Vérifie les autorisations du navigateur.';return}
   close()
  }
 }
 async function select(i){
 display(code(i))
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
