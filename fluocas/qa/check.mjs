import fs from 'node:fs'
const session=Date.now()
const html=fs.readFileSync('Fluocas.html','utf8').replace('fluocas-primality','qa-'+session)
for(const [path,action] of Object.entries({
primality:`
const watch=setInterval(()=>{
 const quick=document.querySelector('[data-do="quick"]')
 if(quick&&!quick.disabled){quick.click();quick.disabled=true}
 const box=el('quantity')
 if(box&&!box.dataset.done&&document.querySelector('.meter strong')?.textContent==='0 %'){
 box.dataset.done='1';box.value='1';el('add-log').requestSubmit()
 }
 if(document.querySelector('.meter strong')?.textContent==='50 %'&&document.querySelector('.line')){
 clearInterval(watch);document.title='TEST_OK'}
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
 document.title='TEST_OK';clearInterval(timer)}
 }
},50)`,
portfolio:"el('filters').children[2].click();if(document.querySelectorAll('[data-cat]:not([hidden])').length!==2)throw Error()",
'cubic-root':"el('split').click();if(el('split').textContent!=='Rassembler')throw Error();el('switch').children[1].click();el('dishes').children[9].click();el('view').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));if(el('label').textContent!==dishes[9]||el('controls').hidden)throw Error()"
})){
fs.writeFileSync('qa/tmp/'+path+'.html',html.replace('qa-'+session,'qa-'+session+path).replace('pages[location.hash.slice(1)]',"pages['/"+(path==="custom"?"primality":path)+"']").replace('</script>',action+(['custom','primality'].includes(path)?'':";document.title='TEST_OK';")+"</script>"))
}
