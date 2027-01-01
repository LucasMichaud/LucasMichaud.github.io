export function renderer(){let visible=true;const el=id=>document.getElementById(id),canvas=el('view'),gl=canvas.getContext('webgl',{antialias:true})
if(!gl){el('label').textContent='WebGL indisponible sur cet appareil';throw Error('WebGL')}
const names=['Quiche','Riz et légumes au sésame','Salade et soja','Soupe verte','Croquettes et pommes de terre','Raviolis','Tempeh, riz et légumes','Salade et tofu','Soupe rouge','Gnocchis et légumes']
let program=gl.createProgram()
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
shader(gl.VERTEX_SHADER,`attribute vec3 p,n,col;attribute vec2 offset;uniform vec4 rot;uniform vec3 scale;uniform float center;varying vec3 color;
vec3 turn(vec3 v){float z=v.z*rot.x+v.x*rot.y;return vec3(v.x*rot.x-v.z*rot.y,v.y*rot.z-z*rot.w,v.y*rot.w+z*rot.z);}
void main(){vec3 v=turn(p+vec3(offset.x*scale.z,-center,offset.y*scale.z));gl_Position=vec4(v.xy*scale.xy,-v.z*.28,1.);
vec3 N=turn(n);float light=.65+.41*max(0.,dot(N,normalize(vec3(-.5,.85,.55))))+.09*N.y; color=col*light;}`)
shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}`)
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);gl.enable(gl.DEPTH_TEST)
let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
;['p','n','col','offset'].forEach((a,i)=>{let l=gl.getAttribLocation(program,a);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,i===3?2:3,gl.FLOAT,false,44,i*12)})
let U=k=>gl.getUniformLocation(program,k),idx=0,yaw=0,pitch=.73,count=0,spin=false,gap=0,target=0,drag,last=0,frame
function draw(t){
 frame=0;let dt=Math.min(.05,(t-last)/1000);last=t;if(spin)yaw+=dt*.42;gap+=(target-gap)*Math.min(1,dt*10)
 let r=Math.min(devicePixelRatio,2),w=Math.round(canvas.clientWidth*r),h=Math.round(canvas.clientHeight*r)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
 let s=Math.min(w,h)*el('zoom').value*.0087
 gl.uniform4f(U('rot'),Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch));gl.uniform3f(U('scale'),s/w,s/h,gap);gl.uniform1f(U('center'),[1,2,3,6,7,8].includes(idx)?.52:.225)
 gl.drawArrays(gl.TRIANGLES,0,count)
 if(spin||Math.abs(gap-target)>.0001)update()
}
function update(){if(visible&&!frame)frame=requestAnimationFrame(draw)}
function reset(){yaw=0;pitch=.73;el('zoom').value=100;gap=target=0;el('split').textContent='Écarter les parts';update()}
el('play').onclick=()=>{spin=!spin;el('play').textContent=spin?'Pause':'Rotation';update()}
el('split').onclick=()=>{target=target?0:.22;el('split').textContent=target?'Rassembler':'Écarter les parts';update()}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];if(spin)el('play').click()}
canvas.onpointermove=e=>{if(drag){yaw+=(drag[0]-e.clientX)*.012;pitch=Math.max(-1.5,Math.min(1.57,pitch+(e.clientY-drag[1])*.01));drag=[e.clientX,e.clientY];update()}}
canvas.onlostpointercapture=()=>drag=null;canvas.onwheel=e=>{e.preventDefault();el('zoom').value=Number(el('zoom').value)-e.deltaY*.09;update()};el('zoom').oninput=update;window.onresize=update
el('reset').onclick=reset
canvas.onkeydown=e=>{
 let k=e.key;if(!k.startsWith('Arrow'))return
 e.preventDefault();yaw+=k==='ArrowLeft'?-.13:k==='ArrowRight'?.13:0
 pitch=Math.max(-1.5,Math.min(1.57,pitch+(k==='ArrowUp'?.12:k==='ArrowDown'?-.12:0)));update()
}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)update()}).observe(canvas)
return function show(index,bytes){
 const v=new DataView(bytes),size=v.getUint32(12,true)
 if(v.getUint32(0,true)!==0x46546c67||v.getUint32(8,true)!==bytes.byteLength)throw Error('GLB incomplet')
 const g=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,size)))
 const read=i=>{const a=g.accessors[i];return new Float32Array(bytes,28+size+g.bufferViews[a.bufferView].byteOffset,a.count*3)}
 // Format non indexé généré par le kit Cubic Root
 let arr=[]
 for(const mesh of g.meshes){
 const a=(Number(mesh.name.slice(4))-1)*Math.PI/3
 const shift=mesh.name.startsWith('Part')?[Math.cos(a),Math.sin(a)]:[0,0]
 for(const p of mesh.primitives){
 const rgb=g.materials[p.material].pbrMetallicRoughness.baseColorFactor.slice(0,3).map(x=>x**(1/2.2))
 const pos=read(p.attributes.POSITION),normal=read(p.attributes.NORMAL)
 for(let j=0;j<pos.length;j+=3)arr.push(pos[j],pos[j+1],pos[j+2],normal[j],normal[j+1],normal[j+2],...rgb,...shift)
 }}
 idx=index;gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);count=arr.length/11
 el('split').hidden=idx!==0;reset()
}
}
