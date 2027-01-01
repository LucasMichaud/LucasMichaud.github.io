const {ids,dish}=require('./models.js');const fs=require('fs')
fs.mkdirSync('glb',{recursive:true})
for(const id of ids){
 let g={asset:{version:'2.0'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[]},bin=[],size=0,groups={}
 for(let [key,data] of Object.entries(dish(id))){
 let [name,c]=key.split('_')
 if(!groups[name]){groups[name]={name,primitives:[]};g.scenes[0].nodes.push(g.nodes.length);g.nodes.push({name,mesh:g.meshes.length});g.meshes.push(groups[name])}
 let rgb=c.match(/../g).map(h=>Math.pow(parseInt(h,16)/255,2.2))
 let material=g.materials.push({doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...rgb,1],metallicFactor:0,roughnessFactor:.84}})-1
 let a=g.accessors.length
 groups[name].primitives.push({material,attributes:{POSITION:a,NORMAL:a+1}})
 for(let j of [0,3]){
 let v=new Float32Array(data.length/2),min=[Infinity,Infinity,Infinity],max=min.map(x=>-x)
 for(let i=0;i<v.length;i++){let k=i%3;v[i]=data[6*Math.floor(i/3)+k+j];if(!isFinite(v[i]))throw Error(key);min[k]=Math.min(min[k],v[i]);max[k]=Math.max(max[k],v[i])}
 if(j)for(let i=0;i<v.length;i+=3)if(Math.abs(Math.hypot(...v.subarray(i,i+3))-1)>.001)throw Error(key)
 g.accessors.push({bufferView:bin.length,componentType:5126,count:v.length/3,type:'VEC3',min,max})
 g.bufferViews.push({buffer:0,byteOffset:size,byteLength:v.byteLength,target:34962});bin.push(Buffer.from(v.buffer));size+=v.byteLength
 }}
 g.buffers.push({byteLength:size});let s=JSON.stringify(g);s+=' '.repeat((4-s.length%4)%4)
 let hdr=(...nums)=>Buffer.from(new Uint32Array(nums).buffer)
 fs.writeFileSync('glb/'+id+'.glb',Buffer.concat([hdr(0x46546c67,2,28+s.length+size,s.length,0x4e4f534a),Buffer.from(s),hdr(size,0x004e4942),...bin]))
 console.log(id,size/72,'triangles')
}
fs.writeFileSync('CubicRoot.html',fs.readFileSync('viewer.html','utf8').replace('/*MODELS*/',fs.readFileSync('models.js','utf8')))

