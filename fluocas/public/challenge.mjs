// Quantités en millièmes d'unité. Les séances sont le journal de référence.
export const series={prime:'Nombres premiers',linear:'Linéaire',even:'Nombres pairs',fib:'Fibonacci'}
export const periods={week:'Semaine',day:'Jour',month:'Mois',session:'Séance'}
export const units=['km','mi','m','min','répétitions']
const primes=[2],fib=[0,1]
function check(ok,msg='Sauvegarde invalide'){if(!ok)throw Error(msg)}
export function term(kind,n){
 check(Number.isSafeInteger(n)&&n>=1&&n<=100000,'Rang hors limites')
 if(kind==='linear')return n
 if(kind==='even')return 2*n
 if(kind==='fib'){
   if(n>78)return Infinity
   while(fib.length<=n)fib.push(fib.at(-1)+fib.at(-2))
   return fib[n]
 }
 check(kind==='prime')
 for(let x=primes.at(-1)+1;primes.length<n;x++){
   let prime=true
   for(const p of primes){if(p*p>x)break;if(x%p===0){prime=false;break}}
   if(prime)primes.push(x)
 }
 return primes[n-1]
}
export function goal(c,n){
 const value=term(c.kind,n)*c.factor
 return Number.isSafeInteger(value)?value:null
}
const calendars=new Map()
export function dayAt(time,zone){
 if(!calendars.has(zone))calendars.set(zone,new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}))
 return calendars.get(zone).format(time)
}
export function boundary(c,i){
 if(c.period==='session')return i?null:c.start
 const date=new Date(c.start+'T00:00:00Z')
 if(c.period==='month'){
   const day=date.getUTCDate()
   date.setUTCMonth(date.getUTCMonth()+i,1)
   const end=new Date(date);end.setUTCMonth(end.getUTCMonth()+1,0)
   date.setUTCDate(Math.min(day,end.getUTCDate()))
 }else date.setUTCDate(date.getUTCDate()+i*(c.period==='week'?7:1))
 return date.toISOString().slice(0,10)
}
export function validate(c){
 for(const key of ['name','activity','zone'])check(typeof c[key]==='string'&&c[key].trim()&&c[key].length<=80,'Nom, activité ou fuseau invalide')
 check(Object.hasOwn(series,c.kind)&&Object.hasOwn(periods,c.period)&&units.includes(c.unit)&&['sum','best'].includes(c.mode)&&typeof c.once==='boolean')
 check(typeof c.start==='string'&&/^\d{4}-\d\d-\d\d$/.test(c.start)&&c.start>='1900-01-01'&&c.start<='9998-12-31'&&boundary({...c,period:'day'},0)===c.start,'Date invalide')
 dayAt(Date.now(),c.zone)
 check(Number.isInteger(c.first)&&c.first>=1&&c.first<=10000&&Number.isSafeInteger(c.factor)&&c.factor>0&&goal(c,c.first),'Objectif hors limites')
 check(c.unit!=='répétitions'||c.factor%1000===0,'Choisis un multiplicateur entier pour les répétitions.')
 check(Number.isInteger(c.rest)&&c.rest>=0&&c.rest<=8760&&(c.period==='session'||!c.rest))
 check(!(c.mode==='sum'&&(c.once||c.period==='session')))
 return c
}
export function comparable(c){
 return JSON.stringify(['activity','kind','unit','factor','first','period','mode','once','rest','zone'].map(k=>c[k]))
}
// Rejouer le journal permet de vérifier les imports et les échéances après fermeture.
export function state(run,now=Date.now()){
 const {config:c,logs}=run
 let n=c.first,amount=0,total=0,ended='',unlock=0,won=false
 const history=[]
 function advance(t){
   const date=dayAt(t,c.zone)
   check(date>=c.start,'Le défi n’a pas encore commencé.')
   if(c.period==='session')return
   if(won&&date>=boundary(c,n-c.first+1)){won=false;n++;amount=0}
   const end=boundary(c,n-c.first+1)
   if(!won&&date>=end)ended=end
 }
 let previous=0
 for(const log of logs){
   const {at,value}=log
   check(Number.isSafeInteger(at)&&at>=previous&&at<=now&&Number.isSafeInteger(value)&&value>0&&Number.isSafeInteger(total+value))
   check(c.unit!=='répétitions'||value%1000===0,'Saisis un nombre entier de répétitions.')
   advance(at)
   check(!ended&&!won&&at>=unlock&&goal(c,n),'Séance impossible pour cette période.')
   total+=value;previous=at
   amount=c.mode==='sum'?amount+value:Math.max(amount,value)
   won=amount>=goal(c,n)
   history.push({at,value,n,won})
   if(!won&&c.once)ended=dayAt(at,c.zone)
   if(c.period==='session'){
     unlock=at+c.rest*3600000
     if(won){n++;amount=0;won=false}
   }
 }
 const pending=dayAt(now,c.zone)<c.start
 if(!pending)advance(now)
 const target=goal(c,n)
 return {n,target,amount,total,ended,pending,won,unlock,history,completed:n-c.first+Number(won),
   deadline:boundary(c,n-c.first+1),open:!!target&&!ended&&!pending&&!won&&unlock<=now}
}
export function record(run,value,now=Date.now()){
 const s=state(run,now)
 check(s.open,'Ce niveau n’est pas disponible.')
 const next={id:run.id,config:run.config,logs:[...run.logs,{at:now,value}]}
 state(next,now)
 return next
}
export function restore(data,now=Date.now()){
 check(data?.version===1&&Array.isArray(data.runs)&&data.runs.length<=1000)
 const ids=new Set()
 for(const r of data.runs){
   check(typeof r.id==='string'&&/^[a-zA-Z0-9-]{1,60}$/.test(r.id)&&!ids.has(r.id)&&Array.isArray(r.logs)&&r.logs.length<=50000)
   ids.add(r.id)
   for(const key of ['period','kind','unit','mode'])check(typeof r.config[key]==='string')
   validate(r.config);state(r,now)
 }
 return data.runs
}
