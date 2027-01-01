const fs = require('node:fs')
require('./build.cjs')
fs.mkdirSync('public/glb',{recursive:true})
for (const id of require('./models.js').ids) {
  fs.copyFileSync('glb/'+id+'.glb', 'public/glb/'+id+'.glb')
}
