import './primality.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {routes,addDistance,dishes,code} from '../public/content.mjs'
import {page} from '../src/features/pages.mjs'
for(const path of routes)test(path,()=>{
 const str=page(path)
 assert.equal(str.match(/<h1>/g).length,1)
 for(const [,v] of str.matchAll(/(?:href|src)="(\/[^"]*)"/g))assert.ok(routes.includes(v)||fs.existsSync('public'+v),v)
})
test('CV',()=>assert.equal(fs.readFileSync('public/assets/LucasMichaudCV.pdf').toString('ascii',0,5),'%PDF-'))
test('Primality',()=>{
 assert.equal(addDistance(0,'1')/2000,.5)
 assert.equal(addDistance(1000,'0,125'),1125)
 assert.equal(addDistance(1000,'1.0'),2000)
 for(const x of ['','-1','0','0.0002','abc'])assert.equal(addDistance(0,x),null)
})
dishes.forEach((name,i)=>test(name,()=>{
 const b=fs.readFileSync('public/glb/'+code(i)+'.glb')
 assert.equal(b.readUInt32LE(8),b.length)
 const g=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 assert(g.meshes.length>0)
 if(!i)assert.equal(g.meshes.filter(m=>m.name.startsWith('Part')).length,6)
 assert(fs.statSync('public/posters/'+code(i)+'.png').size>10000)
}))
test('une liste indicative par plat',async()=>{
 const {ingredients}=await import('../public/content.mjs')
 assert.equal(Object.keys(ingredients).length,10)
 dishes.forEach((_,i)=>assert.ok(ingredients[code(i)]?.length))
})
