// Orthographic low-poly illustrations. Project each face and paint back to front.
export function illustrate(canvas){
 const ctx=canvas.getContext('2d'),id=canvas.dataset.art,pi=Math.PI,S=Math.sin,C=Math.cos
 const hue={portfolio:198,'cubic-root':158,primality:20}[id]
 let hover=0,live=false,raf,angle=0
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 function frame(t){
 if(!canvas.isConnected)return
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 const dpr=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=w*dpr;canvas.height=h*dpr}
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height)
 const scale=dpr*Math.min(w/315,h/230)
 ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height*.52)
 const tone=(l,a=1)=>'hsla('+hue+',95%,'+l+'%,'+a+')'
 for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,67,86+i*19,18+i*5,0,0,pi*2);ctx.strokeStyle=tone(63,.31-i*.085);ctx.lineWidth=.8;ctx.stroke()}
 for(let i=0;i<24;i++){ctx.fillStyle=tone(75,.16+.23*C(i)**2);ctx.fillRect(S(i*9)*67+Math.sign(S(i*9))*78,C(i*17)*70,1.8,1.8)}
 ctx.translate(0,-8+3*S(t/730));angle+=(hover-angle)*.1
 let yaw=(id==='portfolio'?-.48:.69)+angle+.1*S(t/1800),pitch=id==='portfolio'?.29:.5
 function project([x,y,z]){let u=x*S(yaw)+z*C(yaw);return [x*C(yaw)-z*S(yaw),u*S(pitch)-y*C(pitch),u*C(pitch)+y*S(pitch)]}
 const faces=[]
 function face(points,fill,line=tone(84,.5),weight=.8){
 let p=points.map(project);faces.push({p,fill,line,weight,depth:p.reduce((a,v)=>a+v[2],0)/p.length})}
 function box(x,y,z,a,b,c,palette){
 const v=Array.from({length:8},(_,i)=>[x+(i&1?a:-a),y+(i&2?b:-b),z+(i&4?c:-c)])
 ;[[0,1,3,2],[0,2,6,4],[1,5,7,3],[0,4,5,1],[2,3,7,6],[4,6,7,5]].forEach((indices,i)=>face(indices.map(k=>v[k]),palette[[0,0,0,0,1,2][i]]))}
 if(id==='cubic-root'){
 const step=32+angle*7
 for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
 let l=3*y+S(x+z*2)*4
 box(x*step,y*step,z*step,14.4,14.4,14.4,[tone(30+l),tone(77+l),tone(49+l)])}
 }else if(id==='portfolio'){
 const shell=['#135586','#9ce9ff','#389dd6'],deep=['#102341','#2372ad','#102b4c']
 box(0,-53,0,39,4,22,shell);box(0,-37,-3,10,14,7,deep)
 box(0,11,0,73,47,10,shell);box(0,12,11,67,40,1.5,deep)
 for(let i=0;i<6;i++){let x=i%3*8-48,len=[26,35,16,36,24,16][i]
 box(x+len/2,34-i*9,13.8,len/2,1.7,.3,Array(3).fill(i%3?'#5ad6ff':'#ac96ff'))}
 box(0,-32,11,2,1,.6,deep)
 }else{
 let ring=(y,off)=>Array.from({length:5},(_,i)=>[65*C(i*2*pi/5+off),y,65*S(i*2*pi/5+off)])
 let a=ring(32,0),b=ring(-32,pi/5)
 for(let i=0;i<5;i++){let j=(i+1)%5;[[a[i],a[j],[0,74,0]],[a[i],b[i],a[j]],[b[i],a[j],b[j]],[b[i],b[j],[0,-74,0]]].forEach((f,k)=>face(f,tone(34+((i*3+k*7)%27),.78),'#ffbd83',1.45))}
 }
 faces.sort((a,b)=>a.depth-b.depth)
 for(let {p,fill,line,weight} of faces){ctx.beginPath();for(let [x,y] of p)ctx.lineTo(x,y);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=weight;ctx.stroke()}
 if(live&&!still)raf=requestAnimationFrame(frame)
 }
 canvas.onpointermove=e=>hover=(e.offsetX/canvas.clientWidth-.5)*.8
 canvas.onpointerleave=()=>hover=0
 new IntersectionObserver(([e])=>{live=e.isIntersecting;cancelAnimationFrame(raf);if(live)frame(0)}).observe(canvas)
 new ResizeObserver(()=>{if(still)frame(0)}).observe(canvas)
}
