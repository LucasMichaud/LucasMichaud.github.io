import fs from 'node:fs'
const html=fs.readFileSync('Fluocas.html','utf8')
for(const [path,action] of Object.entries({
primality:"document.querySelector('form').requestSubmit();if(el('score').textContent!=='1 / 2 km'||!el('status').textContent.includes('50 %'))throw Error()",
portfolio:"el('filters').children[2].click();if(document.querySelectorAll('[data-cat]:not([hidden])').length!==2)throw Error()",
'cubic-root':"el('split').click();if(el('split').textContent!=='Rassembler')throw Error();el('switch').children[1].click();el('dishes').children[9].click();el('view').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));if(el('label').textContent!==dishes[9]||el('controls').hidden)throw Error()"
})){
fs.writeFileSync('qa/tmp/'+path+'.html',html.replace('pages[location.hash.slice(1)]',"pages['/"+path+"']").replace('</script>',action+";document.title='TEST_OK';</script>"))
}
