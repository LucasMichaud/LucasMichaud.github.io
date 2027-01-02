import fs from 'node:fs'
const session=Date.now()
const html=fs.readFileSync('Fluocas.html','utf8').replace('fluocas-ingredients-', 'qa-menu-'+session).replace('fluocas-primality','qa-'+session)
for(const [path,action] of Object.entries({
primality:`
let deleted=false
const watch=setInterval(()=>{
 const quick=document.querySelector('[data-do="quick"]')
 if(deleted){if(quick&&el('feedback').textContent.includes('supprimé')){passed();clearInterval(watch)}return}
 if(quick&&!quick.disabled){quick.click();quick.disabled=true}
 const box=el('quantity')
 if(box&&!box.dataset.done&&document.querySelector('.meter strong')?.textContent==='0 %'){
 box.dataset.done='1';box.value='1';el('add-log').requestSubmit()
 }
 if(document.querySelector('.meter strong')?.textContent==='50 %'&&document.querySelector('.line')){
 const remove=document.querySelector('[data-do=remove]')
 window.confirm=()=>false;remove.click()
 if(document.querySelector('.line')){deleted=true;window.confirm=()=>true;remove.click()}}
},50)`,
custom:`
let step=0
window.confirm=()=>true
const timer=setInterval(()=>{
 const find=s=>document.querySelector(s)
 if(step===0&&find('[data-do="new"]')){
 step++;find('[data-do="new"]').click()
 const f=el('new-run'),a=f.elements
 a.activity.value='Tractions';a.unit.value='répétitions';a.period.value='session'
 f.dispatchEvent(new Event('input'))
 a.once.value='yes';a.kind.value='even';f.requestSubmit()
 }else if(step===1&&el('quantity')){
 step++;el('quantity').value='1';el('add-log').requestSubmit()
 }else if(step===2&&el('feedback')?.textContent.includes('archivé')){
 step++;const archive=document.createElement('div')
 archive.dataset.path='/primality/history';document.body.append(archive)
 mountPrimality(archive)
 }else if(step===3&&find('[data-do="retry"]')){
 find('[data-do="retry"]').click()
 if(el('new-run').elements.activity.value==='Tractions'&&el('new-run').elements.once.value==='yes'){
 step++;document.querySelector('#new-run [data-do=cancel]').click();document.querySelector('[data-do=remove]').click()}
 }else if(step===4&&document.querySelector('[data-do=retry]')===null&&document.body.innerText.includes('Aucun défi terminé')){passed();clearInterval(timer)}
},50)`,
portfolio:"el('filters').children[2].click();if(document.querySelectorAll('[data-cat]:not([hidden])').length!==2)throw Error()",
'cubic-root':"if(!el('ingredient-list').textContent.includes('Œufs'))throw Error();el('edit-list').click();el('lines').value='Test 250 g';el('edit-ingredients').requestSubmit();el('dishes').children[1].click();if(!el('ingredient-list').textContent.includes('sésame'))throw Error();el('dishes').children[0].click();if(el('ingredient-list').textContent!=='Test 250 g')throw Error();el('split').click();if(el('split').textContent!=='Rassembler')throw Error();el('switch').children[1].click();el('dishes').children[9].click();el('view').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));if(!el('ingredient-list').textContent.includes('Gnocchis')||el('label').textContent!==dishes[9]||el('controls').hidden)throw Error()"
})){
fs.writeFileSync('qa/tmp/'+path+'.html',html.replace('<script>', '<script>function passed(){document.title="TEST_OK";document.body.textContent="TEST_OK";document.body.style.background="#34f5a5"}').replace('qa-'+session,'qa-'+session+path).replace('pages[location.hash.slice(1)]',"pages['/"+(path==="custom"?"primality":path)+"']").replace('</script>',action+(['custom','primality'].includes(path)?'':";passed();")+"</script>"))
}
