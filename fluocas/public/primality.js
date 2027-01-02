import {series,periods,units,dayAt,goal,validate,state,record,restore,comparable} from './challenge.mjs'
import {illustrate} from './art.js'
import {addDistance} from './content.mjs'

function database(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('fluocas-primality',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('journal')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>resolve(req.result)
 })
}
function access(db,data,revision){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('journal',data?'readwrite':'readonly')
  const store=tx.objectStore('journal'),read=store.get('v1')
  let result
  read.onsuccess=()=>{
   result=read.result||{revision:0,version:1,runs:[]}
   if(data){
    if(revision!==result.revision){tx.abort();return}
    result={version:1,revision:revision+1,runs:data}
    store.put(result,'v1')
   }
  }
  tx.oncomplete=()=>resolve(result)
  tx.onabort=()=>reject(Error('Écriture impossible ou autre onglet actif. Recharge la page.'))
 })
}
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num=x=>(x/1000).toLocaleString('fr-FR',{maximumFractionDigits:3})
const dateLabel=d=>d.split('-').reverse().join('/')
const stamp=(time,c)=>new Date(time).toLocaleString('fr-FR',{timeZone:c.zone,dateStyle:'short',timeStyle:'short'})
const unitLabel={km:'Kilomètres',mi:'Miles',m:'Mètres',min:'Minutes',répétitions:'Répétitions'}
const option=(obj,sel)=>Object.entries(obj).map(([v,t])=>`<option value="${safe(v)}" ${sel===v?'selected':''}>${safe(t)}</option>`).join('')
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone
const defaults=()=>({name:'Course aux nombres premiers',activity:'Course à pied',zone,period:'week',unit:'km',first:1,factor:1000,kind:'prime',mode:'sum',once:false,rest:0,start:dayAt(Date.now(),zone)})
const field=(label,key,value,attrs='')=>`<label>${label}<input required maxlength="80" name="${key}" value="${safe(value)}" ${attrs}></label>`
const choice=(label,key,obj,v)=>`<label>${label}<select name="${key}">${option(obj,v)}</select></label>`
const desc=c=>[c.activity,series[c.kind]+' × '+num(c.factor),periods[c.period],c.mode==='sum'?'Cumul':'Séance unique',c.once?'Un essai':'Essais libres',c.rest?'Repos '+c.rest+' h':''].filter(Boolean).map(safe).join(' · ')
const progress=s=>s.target?Math.min(100,Math.floor(s.amount/s.target*100)):0
export async function mountPrimality(root){
 let db,runs=[],revision=0,selected,busy=false,activeKey=''
 const path=root.dataset.path
 const historyPage=path.endsWith('history')
 const offline=location.protocol==='file:'?'#':''
 const link=p=>offline+'/primality'+p
 const q=s=>root.querySelector(s)
 const error=e=>{q('#feedback').textContent=e.message||String(e)}
 try{
  db=await database()
  const data=await access(db)
  runs=restore(data);revision=data.revision
 }catch(e){
  root.textContent='Stockage local inaccessible. Vérifie les autorisations de ton navigateur. '+e.message
  return
 }
 const snapshot=()=>runs.map(r=>({...r,s:state(r)}))
 function tabs(){
 return `<div class="tabs subnav"><a aria-current="${!historyPage}" href="${link('/challenges')}">Mes défis</a><a aria-current="${historyPage}" href="${link('/history')}">Historique</a><button data-do="new" class="solid">＋ Nouveau défi</button></div><div id="feedback" role="alert"></div>`
 }
 function saveTools(){
 return `<details class="storage"><summary>Données locales · Exporter ou importer</summary><p>Sur ce navigateur uniquement. Exporte une copie avant de changer d’appareil ou de vider tes données.</p><button data-do="export">Exporter en JSON</button> <label>Importer <input type="file" accept=".json" id="import"></label></details>`
 }
 async function save(next,id,message){
 if(busy)return
 busy=true
 try{
  restore({version:1,runs:next})
  const data=await access(db,next,revision)
  runs=next;revision=data.revision;selected=id
  if(historyPage&&id){location.href=link('/challenges');return}
  render();q('#feedback').textContent=message
 }finally{busy=false}
 }
 function editor(c=defaults(),again=false){
 root.innerHTML=tabs()+`<form id="new-run" class="sheet"><h2>${again?'Nouvelle tentative':'Créer un défi'}</h2>
 <div class="fields">
 ${field('Nom','name',c.name)}${field('Activité','activity',c.activity)}
 ${choice('Unité','unit',unitLabel,c.unit)}${choice('Progression','kind',series,c.kind)}
 ${field('Premier niveau','first',c.first,'type="number" min="1" max="10000"')}${field('Multiplicateur','factor',String(c.factor/1000),'inputmode="decimal"')}
 ${choice('Fréquence','period',{...periods,session:'À chaque séance'},c.period)}
 ${choice('Validation','mode',{sum:'Cumul des séances',best:'En une seule séance'},c.mode)}
 ${choice('Tentatives par niveau','once',{no:'Illimitées',yes:'Une seule'},c.once?'yes':'no')}
 ${field('Repos entre séances (heures)','rest',c.rest,'type="number" min="0" max="8760"')}
 ${field('Début','start',c.start,'type="date"')}${field('Fuseau horaire','zone',c.zone,'list="zones"')}
 <datalist id="zones">${(Intl.supportedValuesOf?.('timeZone')||[zone]).map(z=>'<option>'+z+'</option>').join('')}</datalist>
 </div><p id="rules"></p><div id="forecast"></div><p>Un objectif manqué à l’échéance ou un essai unique insuffisant clôt le défi et conserve ton historique.</p>
 <div class="tabs"><button class="solid">Créer le défi</button><button type="button" data-do="cancel">Annuler</button></div></form>`
 const f=q('form'),a=f.elements
 function config(){
 const c=Object.fromEntries(new FormData(f))
 c.name=c.name.trim();c.activity=c.activity.trim()
 c.first=Number(c.first);c.factor=addDistance(0,c.factor)
 c.mode=a.mode.value;c.once=a.once.value==='yes';c.rest=a.rest.disabled?0:Number(a.rest.value)
 return validate(c)
 }
 function update(){
 const session=a.period.value==='session'
 if(session)a.mode.value='best'
 a.mode.disabled=session
 if(a.mode.value==='sum')a.once.value='no'
 a.once.disabled=a.mode.value==='sum';a.rest.disabled=!session
 q('#rules').textContent=session?'Chaque séance est un essai complet. Le repos démarre après chaque essai.':'La période commence à la date choisie. Après réussite, attends la période suivante. Aucun surplus reporté.'
 try{
 const c=config()
 q('#forecast').textContent='Premiers objectifs · '+[0,1,2,3,4].map(i=>goal(c,c.first+i)).filter(Boolean).map(num).join(' → ')+' '+c.unit
 }catch(e){q('#forecast').textContent=e.message}
 }
 f.oninput=update;update()
 f.onsubmit=async e=>{
 e.preventDefault()
 try{
 const configData=config()
 if(configData.start<dayAt(Date.now(),configData.zone))throw Error('Choisis aujourd’hui ou une date future.')
 await create(configData)
 }catch(e){q('#forecast').textContent=e.message}
 }
 }
 async function create(config){
 const r={id:crypto.randomUUID(),config,logs:[]}
 await save([r,...runs],r.id,'Défi créé.')
 }
 function journal(r,all){
 const {s,config:c}=r
 const best=Math.max(...all.filter(v=>comparable(v.config)===comparable(c)).map(v=>v.s.completed))
 return `<section class="sheet log"><h2>Bilan</h2><div class="stats">${[['Niveaux validés',s.completed],['Record comparable',best],['Séances',r.logs.length],['Total · '+c.unit,num(s.total)]].map(([t,v])=>`<div><small>${t}</small><strong>${v}</strong></div>`).join('')}</div>
 <p>Début le ${dateLabel(c.start)} · ${safe(c.zone)} · Départ au niveau ${c.first}</p>
 ${s.history.length?`<details open><summary>Journal des séances</summary>${s.history.slice().reverse().map(l=>`<div class="line"><span>${stamp(l.at,c)} · Niv. ${l.n}</span><b>${num(l.value)} ${c.unit} ${l.won?'✓':''}</b></div>`).join('')}</details>`:''}</section>`
 }
 function dashboard(r,all){
 const {config:c,s}=r
 const waiting=s.unlock>Date.now()
 const label=s.pending?'Début le '+dateLabel(c.start):s.won?'Validé · Prochain niveau le '+dateLabel(s.deadline):waiting?'Repos jusqu’au '+stamp(s.unlock,c):s.deadline?'Échéance le '+dateLabel(s.deadline)+' à 00h00':'Sans échéance'
 let levels=''
 for(let i=Math.max(c.first,s.n-2);i<=s.n+4;i++){
 const v=goal(c,i);if(!v)break
 const done=i<s.n||i===s.n&&s.won
 levels+=`<li class="${i===s.n?'current':''}"><span>${done?'✓':i===s.n?'➜':'○'} &nbsp; Niveau ${i}</span><b>${num(v)} ${c.unit}</b></li>`
 }
 return `<div class="dash"><section class="sheet target"><small>${periods[c.period]} · Niveau ${s.n}</small><h2>${safe(c.name)}</h2><p>${desc(c)}</p>
 <div class="meter" style="--pct:${progress(s)}%"><div><strong>${progress(s)} %</strong><span>${num(s.amount)} / ${s.target?num(s.target):'—'} ${c.unit}</span></div></div>
 <h3>${!s.target?'Limite de précision atteinte':s.won?'Objectif atteint':(c.mode==='best'?'Meilleur essai · ':'')+'Encore '+num(Math.max(0,s.target-s.amount))+' '+c.unit}</h3>
 <p>${label}</p>
 ${s.open?`<form id="add-log"><label for="quantity">Séance en ${c.unit}</label><div class="entry"><input id="quantity" required inputmode="decimal" placeholder="0" maxlength="16"><button class="solid">＋ Ajouter</button></div><output role="alert"></output></form>`:''}
 ${c.once?'<p>Un seul essai. Une séance insuffisante termine ce défi.</p>':''}</section>
 <aside class="sheet"><h2>Parcours</h2><ul>${levels}</ul><p>${c.mode==='sum'?'Toutes les séances de la période s’additionnent.':'Seule la meilleure séance compte pour cet objectif.'}</p></aside></div>${journal(r,all)}`
 }
 function render(){
 const all=snapshot()
 const list=all.filter(r=>Boolean(r.s.ended)===historyPage)
 const r=list.find(r=>r.id===selected)||list[0]
 selected=r?.id
 activeKey=signature(all)
 let html=tabs()
 if(!r){
 html+=historyPage?'<div class="sheet"><h2>Aucun défi terminé</h2><p>Chaque tentative terminée apparaîtra ici.</p></div>':`<div class="sheet starter"><small>Course à pied · Hebdomadaire</small><h2>Commence par 2 km</h2><p>Cumule tes sorties sur sept jours. Passe ensuite à 3, 5, 7 puis 11 km. Jusqu’où iras-tu ?</p><div class="sequence">2 → 3 → 5 → 7 → 11</div><button class="solid" data-do="quick">Commencer aujourd’hui</button><div class="art"><canvas data-art="primality" aria-hidden="true"></canvas></div></div>`
 }else{
 html+='<div class="tabs runs">'+list.map(x=>`<button data-id="${x.id}" aria-pressed="${x===r}">${safe(x.config.name)} · ${historyPage?dateLabel(x.s.ended):'Niv. '+x.s.n}</button>`).join('')+'</div>'
 const {config:c,s}=r
 html+=historyPage?`<section class="sheet"><small>Terminé le ${dateLabel(s.ended)}</small><h2>${safe(c.name)}</h2><p>${desc(c)}</p><p>Dernier niveau validé : ${s.completed?s.n-1:'aucun'} · Objectif manqué au niveau ${s.n} : ${num(s.amount)} / ${num(s.target)} ${c.unit}</p><button class="solid" data-do="retry">Recommencer</button></section>${journal(r,all)}`:dashboard(r,all)
 }
 if(r)html+='<button type="button" class="delete-run" data-do="remove">Supprimer le défi</button>'
 root.innerHTML=html+saveTools()
 const canvas=q('.starter canvas')
 if(canvas)illustrate(canvas)
 const form=q('#add-log')
 if(form)form.onsubmit=async e=>{
 e.preventDefault()
 try{
 const value=addDistance(0,q('#quantity').value.trim())
 if(!value)throw Error('Valeur positive requise, trois décimales maximum.')
 const next=record(r,value)
 const s=state(next)
 if(s.ended&&!confirm('Objectif non atteint. Cette séance terminera le défi et l’archivera. Confirmer ?'))return
 await save(runs.map(x=>x.id===r.id?next:x),r.id,s.ended?'Défi terminé et archivé.':s.completed>r.s.completed?'Niveau validé !':'Séance enregistrée.')
 }catch(err){form.querySelector('output').textContent=err.message}
 }
 q('#import').onchange=async e=>{
 try{
 const file=e.target.files[0];if(!file)return
 if(file.size>5000000)throw Error('Fichier trop volumineux.')
 const parsed=JSON.parse(await file.text())
 const next=restore(parsed)
 if(confirm('Importer '+next.length+' défis dont '+next.filter(r=>state(r).ended).length+' archives et remplacer les '+runs.length+' défis actuels ?'))await save(next,null,'Import terminé.')
 }catch(e){error(e)}
 }
 }
 function signature(all){return JSON.stringify(all.map(x=>[x.id,x.s.n,x.s.ended,x.s.open]))}
 root.onclick=async e=>{
 const b=e.target.closest('button');if(!b||busy)return
 try{
 if(b.dataset.id){selected=b.dataset.id;render();return}
 switch(b.dataset.do){
 case 'new':editor();break
 case 'cancel':render();break
 case 'quick':await create(defaults());break
 case 'remove':{
 const target=runs.find(x=>x.id===selected)
 if(!target)break
 const message='Supprimer définitivement « '+target.config.name+' » du '+dateLabel(target.config.start)+' et ses '+target.logs.length+' séance(s) ? Les autres tentatives seront conservées.'
 if(!confirm(message))break
 await save(runs.filter(x=>x.id!==target.id),null,'Défi supprimé.')
 q('#feedback').scrollIntoView({block:'nearest'})
 break
 }
 case 'retry':{
 const c=runs.find(x=>x.id===selected).config
 editor({...c,start:dayAt(Date.now(),c.zone)},true);break}
 case 'export':{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,runs})],{type:'application/json'}))
 a.download='Primality-'+dayAt(Date.now(),zone)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }}
 }catch(err){error(err)}
 }
 function refresh(){if(!busy&&!q('#new-run')&&signature(snapshot())!==activeKey)render()}
 render()
 document.addEventListener('visibilitychange',refresh)
 setInterval(refresh,15000)
}
