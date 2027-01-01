import test from 'node:test'
import assert from 'node:assert/strict'
import {state,term,validate,goal,boundary,record,restore,comparable} from '../public/challenge.mjs'
const t=Date.parse('2027-01-01T10:00Z'),day=86400000
function run(extra={}){
 return {id:'sample',config:validate({name:'Test',activity:'Course',unit:'km',first:1,factor:1000,kind:'prime',period:'week',mode:'sum',once:false,rest:0,zone:'Europe/Brussels',start:'2027-01-01',...extra}),logs:[]}
}
for(const [kind,terms] of Object.entries({prime:[2,3,5,7,11,13],linear:[1,2,3,4,5,6],even:[2,4,6,8,10,12],fib:[1,1,2,3,5,8]})){
 test(kind,()=>assert.deepEqual(terms.map((_,i)=>term(kind,i+1)),terms))
}
test('multiplicateur et limite de précision',()=>{
 assert.equal(goal(run({factor:500}).config,2),1500)
 assert.throws(()=>run({factor:500,unit:'répétitions'}))
 assert.throws(()=>run({kind:'fib',first:78}))
})
test('objectif hebdomadaire, surplus perdu et attente',()=>{
 let r=record(run(),1000,t)
 assert.equal(state(r,t).amount,1000)
 r=record(r,1500,t+1000)
 assert.equal(state(r,t+day).won,true)
 assert.throws(()=>record(r,1000,t+day))
 const s=state(r,t+day*7)
 assert.deepEqual([s.n,s.amount,s.target],[2,0,3000])
 assert.equal(state(r,t+25*day).ended,'2027-01-15')
})
test('meilleure séance indépendante',()=>{
 let r=record(record(run({mode:'best',first:3}),2000,t),3000,t+day)
 assert.equal(state(r,t+day).amount,3000)
 assert.equal(state(r,t+day).completed,0)
 assert.equal(state(record(r,5000,t+day*2),t+day*2).completed,1)
})
test('échec immédiat, archive immuable, reprise',()=>{
 const r=record(run({mode:'best',once:true}),1000,t)
 assert.equal(state(r,t).ended,'2027-01-01')
 assert.throws(()=>record(r,3000,t+100))
 const next=run({...r.config,start:'2027-01-08'});next.id='retry'
 assert.equal(comparable(r.config),comparable(next.config))
 assert.equal(state(next,t).pending,true)
 assert.equal(restore({version:1,runs:[r,next]},t)[0].logs.length,1)
})
test('repos après tentative et progression sans calendrier',()=>{
 let r=record(run({mode:'best',period:'session',rest:24}),1000,t)
 assert.throws(()=>record(r,2000,t+day-1))
 r=record(r,2000,t+day)
 assert.equal(state(r,t+day*150).n,2)
 assert.equal(state(r,t+day*150).deadline,null)
})
test('mois ancrés, février et retour au 31',()=>{
 const c=run({period:'month',start:'2028-01-31'}).config
 assert.equal(boundary(c,1),'2028-02-29');assert.equal(boundary(c,2),'2028-03-31')
})
test('heure d’été à Bruxelles et passage à minuit',()=>{
 const r=run({period:'day',start:'2027-03-28'})
 assert.equal(state(r,Date.parse('2027-03-28T21:59Z')).open,true)
 assert.equal(state(r,Date.parse('2027-03-28T22:00Z')).ended,'2027-03-29')
})
test('rejet import altéré et règles incompatibles',()=>{
 for(const data of [{version:2,runs:[]},{version:1,runs:[run(),run()]},{version:1,runs:[{...run(),logs:[{at:t,value:-10}]}]}])assert.throws(()=>restore(data,t))
 assert.throws(()=>run({once:true}));assert.throws(()=>run({period:'session'}))
})
