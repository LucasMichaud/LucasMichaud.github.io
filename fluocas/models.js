const ids=['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5']
function dish(id){
 const PI=Math.PI,T=2*PI,C=Math.cos,S=Math.sin,sub=(a,b)=>a.map((v,i)=>v-b[i]),unit=a=>a.map(v=>v/(Math.hypot(...a)||1)),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
 let seed=873,rand=()=> (seed=seed*16807%2147483647)/2147483647, pick=a=>a[Math.floor(rand()*a.length)],out={},part='Ceramique'
 function tri(c,a,b,d,n,m,l){
 let v=cross(sub(b,a),sub(d,a));if(Math.hypot(...v)<1e-8)return
 v=unit(v);let k=part+'_'+c;(out[k]??=[]).push(...a,...(n||v),...b,...(m||v),...d,...(l||v))
 }
 function rings(c,rows,smooth=false){
 let ns=rows.map((r,j)=>r.map((v,i)=>v[0]===0&&v[2]===0?[0,j?1:-1,0]:unit(cross(sub((rows[j+1]||r)[i],(rows[j-1]||r)[i]),sub(r[(i+1)%r.length],r[(i+r.length-1)%r.length])))))
 for(let j=1;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
 let k=(i+1)%rows[j].length,a=rows[j-1],b=rows[j],u=ns[j-1],v=ns[j]
 tri(c,a[i],b[i],a[k],...(smooth?[u[i],v[i],u[k]]:[]));tri(c,b[i],b[k],a[k],...(smooth?[v[i],v[k],u[k]]:[]))
 }}
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i*T/n,i))
 function shape(c,x,y,z,w,h,d,p,n=10,a=0,mod=(r,t)=>r,smooth=false,tilt=0){
 rings(c,p.map(([r,b],j)=>seq(n,t=>{let f=mod(r,t,j),X=w*f*C(t),Z=d*f*S(t),Y=h*b,L=X*C(tilt)-Y*S(tilt);return[x+L*C(a)-Z*S(a),y+Y*C(tilt)+X*S(tilt),z+Z*C(a)+L*S(a)]})),smooth)}
 const orb=[[0,-1],[.72,-.7],[1,0],[.8,.65],[.42,.92],[0,1]],box=[[0,-1],[.9,-1],[1,-.8],[1,.8],[.9,1],[0,1]]
 function ball(c,x,y,z,w,h=w,d=w,a=0,tilt=0,n=8){shape(c,x,y,z,w,h,d,orb,n,a,undefined,false,tilt)}
 function cube(c,x,y,z,w,h,d,a=0,t=0){shape(c,x,y,z,w,h,d,box,8,a,(r,b)=>r/Math.max(Math.abs(C(b)),Math.abs(S(b))),false,t)}
 let bowl=['2','3','4'].includes(id[1])
 shape('f9e6d1',0,0,0,1,1,1,bowl?[[0,0],[.43,0],[.51,.018],[.65,.09],[.78,.2],[.89,.36],[.96,.54],[1,.72],[1,.755],[.989,.774],[.959,.775],[.94,.75],[.91,.56],[.83,.4],[.72,.27],[.56,.17],[.4,.13],[0,.13]]:[[0,0],[.54,0],[.64,.015],[.8,.05],[.98,.125],[1,.15],[.995,.175],[.975,.185],[.91,.17],[.76,.115],[.65,.09],[0,.09]],72,0,undefined,true)
 part='Garniture'
 function leaf(x,y,z,a,w,c){
 let row=[];for(let i=0;i<=5;i++){let f=i/5,u=(f-.5)*w*2;row.push([-1,0,1].map(s=>{let v=s*w*(.03+.68*S(f*PI));return [x+u*C(a)-v*S(a),y+w*(f*.52+Math.abs(s)*(.16+.27*rand())+.12*S(f*8)),z+u*S(a)+v*C(a)]}))}
 for(let i=1;i<6;i++)for(let k=0;k<2;k++){let a=row[i-1],b=row[i];tri(c,a[k],a[k+1],b[k]);tri(c,b[k],a[k+1],b[k+1])}}
 function veg(x,y,z,i){
 let a=rand()*3
 if(i%3===0){ball('68952e',x,y,z,.075,.16,.07);seq(6,t=>ball(pick(['397e24','589b23','266c21']),x+.09*C(t),y+.1+rand()*.05,z+.09*S(t),.11,.105,.1,t))}
 if(i%3===1)cube(i%2?'ff8722':'db3917',x,y,z,.116,.113,.126,a,.32)
 if(i%3===2){ball('357427',x,y,z,.177,.085,.17,a,.5);ball('e6df75',x-.034*C(a),y+.062,z-.034*S(a),.143,.047,.142,a,.5)}
 }
 if(id==='A1')for(let j=0;j<6;j++){
 part='Part'+(j+1);let a=j*T/6
 function wedge(c,r,R,y,h){let pt=(r,t,y)=>[r*C(a+t)+.034*C(a),y,r*S(a+t)+.034*S(a)]
 for(let i=0;i<7;i++){let t=(i/7-.5)*1.025,u=t+1.025/7
 let p=[pt(r,t,y),pt(R,t,y),pt(R,u,y),pt(r,u,y)],q=p.map(([x,b,z])=>[x,b+h,z])
 tri(c,q[0],q[2],q[1]);tri(c,q[0],q[3],q[2]);tri(c,p[0],p[1],p[2]);tri(c,p[0],p[2],p[3])
 for(let k of [1,3,...(i===0?[0]:[]),...(i===6?[2]:[])]){let l=(k+1)%4;tri(c,p[k],q[k],p[l]);tri(c,q[k],q[l],p[l])}}}
 wedge('be6722',0,.82,.127,.05);wedge('ffcb45',0,.765,.177,.151);wedge('e08b31',.765,.82,.177,.18)
 for(let i=0;i<10;i++){let r=.22+.48*rand(),t=a+.73*(rand()-.5);cube(pick(['73942e','f4a521','ffe286']),r*C(t),.33,r*S(t),.023,.009,.018,t)}
 }
 if(id.endsWith('2')){
 shape('fff1d3',0,0,0,1,1,1,[[0,.44],[.77,.44],[.884,.68],[.83,.749],[.62,.778],[0,.8]],36)
 for(let i=0;i<470;i++){let a=rand()*T,r=.81*Math.sqrt(rand());ball(pick(['fff4d8','fffbec','f5dfbd']),r*C(a),.79-.09*r*r+rand()*.049,r*S(a),.072,.043,.045,rand()*3,0,5)}
 for(let i=0;i<8;i++){let a=3.12+i*.434;veg(.69*C(a),.82,.67*S(a),i)}
 if(id==='A2')for(let [x,z] of [[-.27,0],[.1,-.14],[.48,.04],[.06,.22],[.42,.37],[.02,.52]]){
 shape('c67123',x,.90,z,.225,.151,.16,orb,8,-.52,r=>r*(.87+.22*rand()))
 for(let k=0;k<8;k++){let a=rand()*T,r=rand()*.088;ball('fff1af',x+r*C(a),1.05-r*.21,z+r*S(a),.029,.011,.014,rand()*3,0,6)}
 }else for(let i=-1;i<=1;i++){let x=i*.28,z=.12+i*.15;cube('a94d19',x,.924,z,.445,.11,.13,-1.08)
 for(let k=0;k<24;k++){let u=rand()*.8-.4,v=rand()*.19-.095;ball(pick(['e18f3b','ffbc61','bc6323']),x+.47*u+.88*v,1.034,z-.88*u+.47*v,.043,.009,.032,k)}}
 }
 if(id.endsWith('3')){
 ball('55891a',0,.566,0,.875,.24,.875,0,0,20)
 for(let i=0;i<52;i++){let t=i*2.4,r=.67*Math.sqrt(1-i/52);leaf(r*C(t),.67+.19*i/52,r*S(t),t+rand()-.5,.24+rand()*.07,pick(['85bf1e','559b18','aed734','387b13']))}
 seq(6,(a,i)=>{let x=i?.48*C(a):0,z=i?.48*S(a):0,y=i?1.018:1.088
 if(id==='B3')cube('ffe8ac',x,y,z,.133,.132,.134,a,.15)
 else for(let j=0;j<7;j++)ball(pick(['9b4e17','d78329','ba661d']),x+.24*(rand()-.5),y+rand()*.077,z+.19*(rand()-.5),.107,.11,.099,a,.3,6)})
 }
 if(id.endsWith('4')){
 shape(id==='A4'?'85b51c':'d63116',0,0,0,1,1,1,[[0,.49],[.82,.49],[.915,.674],[.91,.683],[0,.683]],64)
 seq(5,t=>leaf(.097*C(t),.684,.097*S(t),t,.103,'398421'))
 }
 if(id==='A5'){
 for(let [x,z] of [[-.42,-.3],[-.52,.25],[-.045,.39]]){
 shape('d47717',x,.377,z,.247,.249,.246,orb,14,0,r=>r*(.96+.09*rand()))
 for(let i=0;i<139;i++){let a=i*2.4,v=rand()*1.7-.7,r=.235*Math.sqrt(1-v*v);ball(pick(['bb5914','eda52e','db801d']),x+r*C(a),.377+.233*v,z+r*S(a),.049,.045,.045,a,0,5)}}
 for(let i=0;i<8;i++){let a=i*.347-1.6,r=i<6?.55:.31;shape('ffcf4a',r*C(a),i<6?.241:.395,r*S(a),.266,.124,.144,[[0,-1],[1,-.66],[.82,.47],[0,1]],5,a+.25,undefined,false,.24)}
 }
 if(id==='B1')seq(5,(a,i)=>{
 let x=.506*C(a),z=.506*S(a)
 shape('ffda62',x,.181,z,.23,.043,.23,box,64,a*.32,(r,t)=>r*(1+.051*C(32*t))/Math.max(Math.abs(C(t)),Math.abs(S(t))))
 shape('f6bd32',x,.214,z,.166,.119,.166,orb,12,a*.32,(r,t)=>r/Math.pow(C(t)**4+S(t)**4,.25))})
 if(id==='B5'){
 seq(12,(a,i)=>veg(.624*C(a),.24,.624*S(a),i%3===0?1:i))
 for(let [x,z,a] of [[-.33,-.43,-.7],[.18,-.34,.4],[-.48,.08,.2],[.47,.05,.6],[0,.07,-.32],[-.13,.492,-.3]])
 shape('ffe196',x,.362,z,.237,.139,.174,[[0,-1],[.77,-.7],[1,.1],[.89,.73],[.65,1],[.43,.88],[.29,.34],[0,.22]],14,a,undefined,false,.21)
 }
 return out
}

if(typeof module!=='undefined')module.exports={dish,ids}

